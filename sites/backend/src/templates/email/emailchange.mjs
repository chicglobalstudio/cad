import { link, p, h2, check, wrap } from './shared/blocks.mjs'

export const emailchange = {
  subject: '[FreeSewing] Confirm your new E-mail address',
  html: wrap.html(
    [
      h2('Does this new E-mail address work?'),
      p('Your confirmation code is:'),
      check('{{{ check }}}'),
      link({ link: '{{{ actionUrl }}}', text: 'Confirm E-mail change' }),
      p(
        `To confirm your email address change, click the link above, and enter your confirmation code (<b>{{{ check }}}</b>).`
      ),
    ].join('\n')
  ),
  text: wrap.text(`
Hello,

Your confirmation code is: {{{ check }}}

To confirm your new email address, visit the link below, and enter your confirmation code ({{{ check }}}):

{{{ actionUrl }}}

`),
}
