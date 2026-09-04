import React from 'react'

/**
 * A component set CSS classes to make your tables look better
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} props.children - The table children, same as for a table HTML tag
 * @returns {JSX.Element}
 */
export const Table = ({ children }) => (
  <TableWrapper>
    <table className="table table-auto">{children}</table>
  </TableWrapper>
)

/**
 * A component to help embed tables into a page
 *
 * Tables on mobile will almost always break the layout
 * unless we set the overflow behaviour explicitly.
 * This component takes care of that.
 *
 * @component
 * @param {object} props - All component props
 * @param {object} [props.js = undefined] - An optional Javascript Object to highlight
 * @param {JSX.Element} props.children - The component children, will be rendered if props.js is not set
 * @returns {JSX.Element}
 */
export const TableWrapper = ({ children }) => (
  <div className="max-w-full overflow-x-auto">{children}</div>
)

/**
 * A table component for simple key/value pairs
 * @component
 * @param {object} props - All component props
 * @param {array} [th = ['Property', 'Value'] - The table headings
 * @param {JSX.Element} props.children - The tbody children
 * @returns {JSX.Element}
 */
export const KvTable = ({ th = ['Property', 'Value'], children }) => (
  <div className="max-w-full overflow-x-auto mt-4">
    <table className="w-full table-auto table-striped table-kv">
      <thead>
        <tr>
          {(Array.isArray(th) ? th : th.split(',')).map((t) => (
            <td key={t}>{t.trim()}</td>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
)
