import './industry-table.css';

type IndustryTableProps = {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
  widths?: readonly string[];
  /** stack: tables 1 to 3 become blocks below 860px. cards: rows are segment cards at every width. pair: table 4 stays a table at every width. */
  layout: 'stack' | 'cards' | 'pair';
  labelledBy?: string;
  repeatedHeaders?: boolean;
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
export function IndustryTable({headers, rows, widths, layout, labelledBy, repeatedHeaders = false, sentenceHeaders = false, codesInFirstColumn = false, className}: IndustryTableProps) {
  const cards = layout === 'cards';
  const labels = cards || repeatedHeaders;
  const cls = ['ind-tbl', layout === 'pair' ? 'ind-tbl--pair' : 'ind-tbl--stack', cards ? 'cards' : '', sentenceHeaders ? 'ind-tbl--sentence' : '', className ?? ''].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      <table role="table" aria-labelledby={labelledBy}>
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
            <tr key={row[0]} role="row" className={cards ? 'au-seg' : undefined}>
              <th scope="row" role="rowheader" data-l={headers[0]}>
                {cards ? (
                  <>
                    <span className="au-tag mf-dl" aria-hidden="true">{headers[0]}</span>
                    <span className="mf-segname">{row[0]}</span>
                  </>
                ) : codesInFirstColumn ? <Codes text={row[0]} /> : row[0]}
              </th>
              {row.slice(1).map((cell, i) => (
                <td key={headers[i + 1]} role="cell" data-l={headers[i + 1]}>
                  {labels ? (
                    <>
                      <span className="au-tag mf-dl" aria-hidden="true">{headers[i + 1]}</span>
                      <span className="mf-val">{cell}</span>
                    </>
                  ) : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
