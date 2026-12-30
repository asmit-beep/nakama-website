import './industry-table.css';

type IndustryTableProps = {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
  widths?: readonly string[];
  /** stack: tables 1 to 3 become blocks below 860px. pair: table 4 stays a table at every width. */
  layout: 'stack' | 'pair';
  sentenceHeaders?: boolean;
  codesInFirstColumn?: boolean;
  className?: string;
};

function Codes({text}: {text: string}) {
  const at = text.indexOf(' (');
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)} <span className="ind-tbl-codes">{text.slice(at + 1)}</span>
    </>
  );
}

/** Server-rendered industry table. CSS changes display only; the table stays semantic. */
export function IndustryTable({headers, rows, widths, layout, sentenceHeaders = false, codesInFirstColumn = false, className}: IndustryTableProps) {
  const cls = ['ind-tbl', layout === 'stack' ? 'ind-tbl--stack' : 'ind-tbl--pair', sentenceHeaders ? 'ind-tbl--sentence' : '', className ?? ''].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      <table role="table">
        {widths ? (
          <colgroup>
            {widths.map((w, i) => <col key={headers[i] ?? i} style={{width: w}} />)}
          </colgroup>
        ) : null}
        <thead role="rowgroup">
          <tr role="row">
            {headers.map(h => <th key={h} scope="col" role="columnheader">{h}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(row => (
            <tr key={row[0]} role="row">
              <th scope="row" role="rowheader" data-l={headers[0]}>{codesInFirstColumn ? <Codes text={row[0]} /> : row[0]}</th>
              {row.slice(1).map((cell, i) => (
                <td key={headers[i + 1]} role="cell" data-l={headers[i + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
