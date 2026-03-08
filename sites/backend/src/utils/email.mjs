import axios from 'axios'
import { templates } from '../templates/email/index.mjs'
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2'
import mustache from 'mustache'
import { log } from './log.mjs'

/*
 * Exporting this closure that makes sure we have access to the
 * instantiated config
 */
export const mailer = (config) => ({
  email: {
    send: (params) => {
      // Testing with freesewing.eu before migrating to scaleway
      if (config.use.scaleway?.tes && params.to.toLowerCase().split('@')[1] === 'freesewing.eu')
        return sendEmailViaScaleway(config, params)
      else return sendEmailViaAwsSes(config, params)
    },
  },
})

/*
 * The code below handles delivery via AWS SES
 *
 * If you want to use another way to send email, change the mailer
 * assignment above to point to another method to deliver email
 */
async function sendEmailViaAwsSes(
  config,
  { template, to, cc = false, replacements = {}, subject = false }
) {
  // Make sure we have what it takes
  if (!template || !to || typeof templates[template] === 'undefined') {
    if (!to) log.warn(`A To: address is mandatory when sending email`)
    else log.warn(`Tried to email invalid template: ${template}`)
    return false
  }

  if (!cc) cc = []
  if (typeof cc === 'string') cc = [cc]
  if (Array.isArray(config.aws.ses.cc) && config.aws.ses.cc.length > 0)
    cc = [...new Set([...cc, ...config.aws.ses.cc])]

  log.info(`Emailing template ${template} to ${to}`)

  // Load template
  const { html, text } = templates[template]
  const replace = {
    website: `FreeSewing.eu`,
    email: to,
    ...templates[template].replacements,
    ...replacements,
  }

  // IMHO the AWS apis are a complete clusterfuck
  const client = new SESv2Client({ region: config.aws.ses.region })
  const command = new SendEmailCommand({
    ConfigurationSetName: 'backend',
    Content: {
      Simple: {
        Body: {
          Text: {
            Charset: 'utf-8',
            Data: mustache.render(text, replace),
          },
          Html: {
            Charset: 'utf-8',
            Data: mustache.render(html, replace),
          },
        },
        Subject: {
          Charset: 'utf-8',
          Data: subject || replace.subject,
        },
      },
    },
    Destination: {
      ToAddresses: [to],
      CcAddresses: cc,
      BccAddresses: config.aws.ses.bcc || [],
    },
    FeedbackForwardingEmailAddress: config.aws.ses.feedback,
    FromEmailAddress: config.aws.ses.from,
    ReplyToAddresses: config.aws.ses.replyTo || [],
  })
  let result
  try {
    result = await client.send(command)
  } catch (err) {
    console.log(err)
    return false
  }

  return result['$metadata']?.httpStatusCode === 200
}

/*
 * The code below handles delivery via Scaleway's Transactional Email service
 *
 * If you want to use another way to send email, change the mailer
 * assignment above to point to another method to deliver email
 */
async function sendEmailViaScaleway(
  config,
  { template, to, cc = false, replacements = {}, subject = false }
) {
  // Make sure we have what it takes
  if (!template || !to || typeof templates[template] === 'undefined') {
    if (!to) log.warn(`A To: address is mandatory when sending email`)
    else log.warn(`Tried to email invalid template: ${template}`)
    return false
  }

  if (!cc) cc = []
  if (typeof cc === 'string') cc = [cc]
  log.info(`Emailing template ${template} to ${to}`)

  // Load template
  const { html, text } = templates[template]
  const replace = {
    website: `FreeSewing.eu`,
    email: to,
    ...templates[template].replacements,
    ...replacements,
  }

  // The scaleway API is a breath of fresh air compared to AWS SES
  let result
  try {
    result = await axios.post(
      `https://api.scaleway.com/transactional-email/v1alpha1/regions/${config.scaleway.tes.region}/emails`,
      {
        from: {
          name: 'FreeSewing',
          email: 'transactions@tx.freesewing.eu',
        },
        to: [{ name: to, email: to }],
        subject: subject || replace.subject,
        text: mustache.render(text, replace),
        html: mustache.render(html, replace),
        project_id: config.scaleway.tes.project_id,
      },
      {
        headers: {
          'X-Auth-Token': config.scaleway.tes.token,
        },
      }
    )
  } catch (err) {
    console.log(err)
  }
  if (result.status === 200) log.info(`Email sent to ${to} via Scaleway`)
  else log.warn(`Failed to send email sent to ${to} via Scaleway`)

  return true
}
