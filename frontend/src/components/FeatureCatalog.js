import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Link } from 'react-router-dom';
import { INSTIKIT } from '../theme/instikit';

const FeatureCatalog = ({ groups, title = "All Features", subtitle = "Every school function, listed by module." }) => {
  return (
    <Box sx={{ mt: 1 }}>
      {title ? (
        <Typography sx={{ fontWeight: 800, fontSize: { xs: 22, md: 28 }, mb: 0.5, color: '#1A1A1A' }}>
          {title}
        </Typography>
      ) : null}
      {subtitle ? (
        <Typography sx={{ color: INSTIKIT.muted, mb: 2.5 }}>{subtitle}</Typography>
      ) : null}
      <Grid container spacing={2}>
        {groups.map((group) => (
          <Grid item xs={12} md={6} key={group.title}>
            <Card sx={{ borderRadius: '16px', height: '100%', boxShadow: '0 6px 18px rgba(0,0,0,0.06)' }}>
              <CardContent sx={{ p: 0 }}>
                <Box sx={{ px: 2.5, py: 1.6, bgcolor: INSTIKIT.maroon, color: '#fff' }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 16 }}>{group.title}</Typography>
                  {group.subtitle ? (
                    <Typography sx={{ fontSize: 13, opacity: 0.9 }}>{group.subtitle}</Typography>
                  ) : null}
                </Box>
                {group.items.map((item) => {
                  const content = (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1,
                        px: 2.5,
                        py: 1.3,
                        borderBottom: '1px solid #F1F1F1',
                        textDecoration: 'none',
                        color: 'inherit',
                        '&:hover': item.to ? { bgcolor: 'rgba(155, 27, 75, 0.05)' } : undefined,
                      }}
                    >
                      <ChevronRightIcon sx={{ fontSize: 18, color: INSTIKIT.maroon, mt: 0.3 }} />
                      <Box>
                        <Typography sx={{ fontWeight: 600, color: INSTIKIT.maroon, fontSize: 15 }}>
                          {item.name}
                        </Typography>
                        {item.detail ? (
                          <Typography sx={{ color: '#666', fontSize: 13, mt: 0.2 }}>{item.detail}</Typography>
                        ) : null}
                      </Box>
                    </Box>
                  );
                  return item.to ? (
                    <Box key={item.name} component={Link} to={item.to} sx={{ display: 'block', textDecoration: 'none' }}>
                      {content}
                    </Box>
                  ) : (
                    <Box key={item.name}>{content}</Box>
                  );
                })}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default FeatureCatalog;
