import ReactMarkdown from 'react-markdown'
import { Fieldset } from '@freesewing/react/components/Input'
import { Tabs, Tab } from '@freesewing/react/components/Tab'

// This is just a re-export since this is a dependency anyway
export const Markdown = ReactMarkdown

/**
 * A component to handle input of markdown content
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = 'This field supports markdown'] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {function} props.update - The onChange handler
 * @param {string} [props.placeholder = ''] - The placeholder text
 * @returns {JSX.Element}
 */
export const MarkdownInput = ({
  box = false,
  current,
  previewCurrent = false,
  help = false,
  id = '',
  label = false,
  labelBL = 'This field supports markdown',
  labelBR = false,
  labelTR = false,
  legend = false,
  update,
  placeholder = '',
  markdownOptions = {},
}) => (
  <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
    <Tabs tabs={['edit', 'preview']}>
      <Tab key="edit">
        <div className="flex flex-row items-center mt-2">
          <textarea
            id={id}
            rows="5"
            className="textarea textarea-bordered textarea-lg w-full"
            value={current}
            placeholder={placeholder}
            onChange={(evt) => update(evt.target.value)}
          />
        </div>
      </Tab>
      <Tab key="preview">
        <div className="mdx markdown">
          <Markdown {...markdownOptions}>{previewCurrent || current}</Markdown>
        </div>
      </Tab>
    </Tabs>
  </Fieldset>
)
