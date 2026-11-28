import { Box } from '@mui/material';

/** On phones a table row becomes a small card: the first column is its title, the rest are label/value pairs,
 *  and the row's actions sit underneath where a thumb can reach them. */
export function RowCards({ columns, rows, ButtonHaver }) {
    const [first, ...rest] = columns;
    const text = (row, col) => {
        const v = row[col.id];
        return col.format && typeof v === 'number' ? col.format(v) : v;
    };
    return (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, borderTop: '1px solid #e4e4e1' }}>
            {rows.map((row, i) => (
                <Box component="li" key={row.id ?? i} sx={{ px: 2.25, py: 2, borderTop: i ? '1px solid #e4e4e1' : 0 }}>
                    <Box sx={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.02em', color: '#111112' }}>{text(row, first)}</Box>
                    {rest.length > 0 && (
                        <Box component="dl" sx={{ m: 0, mt: 1, display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 2, rowGap: 0.5 }}>
                            {rest.map((col) => (
                                <Box key={col.id} sx={{ display: 'contents' }}>
                                    <Box component="dt" className="label" sx={{ alignSelf: 'center' }}>{col.label}</Box>
                                    <Box component="dd" sx={{ m: 0, fontSize: 15, color: '#3d3e43', overflowWrap: 'anywhere' }}>{text(row, col)}</Box>
                                </Box>
                            ))}
                        </Box>
                    )}
                    {ButtonHaver && <Box sx={{ mt: 1.75, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}><ButtonHaver row={row} /></Box>}
                </Box>
            ))}
        </Box>
    );
}
