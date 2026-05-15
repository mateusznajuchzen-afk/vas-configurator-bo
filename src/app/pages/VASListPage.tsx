import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Drawer,
  IconButton,
  Autocomplete,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import { ShoppingBag, Plane, Gift, DollarSign, Gem, X, Search } from 'lucide-react';
import VASList from '../components/VASList';
import { tenants, filterTenantsByQuery, type Tenant } from '../data/tenants';

interface Change {
  field: string;
  previousValue: string;
  newValue: string;
}

interface GlobalAuditLogEntry {
  timestamp: string;
  boOfferName: string;
  vasName: string;
  tenant: string;
  actor: string;
  action: string;
  changes: Change[];
}

const mockGlobalAuditLog: GlobalAuditLogEntry[] = [
  {
    timestamp: '2026-05-08 10:25:15',
    boOfferName: 'BO Premium Shop PKG',
    vasName: 'Premium Shopping Package',
    tenant: 'Lithuania',
    actor: 'John Smith',
    action: 'Updated',
    changes: [
      { field: 'BO Offer Name', previousValue: 'BO Premium Shop', newValue: 'BO Premium Shop PKG' },
      { field: 'BO Internal Description', previousValue: 'Standard shopping package', newValue: 'Premium shopping benefits package' },
    ],
  },
  {
    timestamp: '2026-05-08 09:15:30',
    boOfferName: 'BO Travel Insurance+',
    vasName: 'Travel Insurance Plus',
    tenant: 'UK',
    actor: 'Anna Kowalska',
    action: 'Updated',
    changes: [
      { field: 'Plan Availability - Pro', previousValue: 'Disabled', newValue: 'Enabled with 5% discount' },
    ],
  },
  {
    timestamp: '2026-05-07 16:45:10',
    boOfferName: 'BO Premium Shop PKG',
    vasName: 'Premium Shopping Package',
    tenant: 'Lithuania',
    actor: 'System',
    action: 'Lifecycle Change',
    changes: [
      { field: 'Status', previousValue: 'Scheduled', newValue: 'Active' },
    ],
  },
  {
    timestamp: '2026-05-07 14:20:05',
    boOfferName: 'BO Cashback Rewards',
    vasName: 'Cashback Program',
    tenant: 'Lithuania',
    actor: 'Maria Garcia',
    action: 'Updated',
    changes: [
      { field: 'Pricing - Markup Value', previousValue: '8%', newValue: '10%' },
      { field: 'Pricing - Markup Type', previousValue: 'Percentage', newValue: 'Percentage' },
      { field: 'Plan Availability - Free', previousValue: 'Disabled', newValue: 'Enabled' },
    ],
  },
  {
    timestamp: '2026-05-06 11:30:45',
    boOfferName: 'BO Airport VIP Lounge',
    vasName: 'Airport Lounge Access',
    tenant: 'UK',
    actor: 'David Lee',
    action: 'Lifecycle Change',
    changes: [
      { field: 'Status', previousValue: 'Active', newValue: 'Inactive' },
    ],
  },
  {
    timestamp: '2026-05-06 10:15:22',
    boOfferName: 'BO Shopping Rewards Program',
    vasName: 'Shopping Rewards',
    tenant: 'Singapore',
    actor: 'Anna Kowalska',
    action: 'Updated',
    changes: [
      { field: 'Notification Trigger - Email Recipients', previousValue: 'rewards@example.com', newValue: 'rewards@example.com, team@example.com' },
    ],
  },
  {
    timestamp: '2026-05-05 15:50:30',
    boOfferName: 'BO Travel Insurance+',
    vasName: 'Travel Insurance Plus',
    tenant: 'UK',
    actor: 'John Smith',
    action: 'Updated',
    changes: [
      { field: 'BO Internal Description', previousValue: 'Basic travel insurance', newValue: 'Comprehensive travel insurance with medical coverage' },
    ],
  },
  {
    timestamp: '2026-05-05 09:25:15',
    boOfferName: 'BO Premium Shop PKG',
    vasName: 'Premium Shopping Package',
    tenant: 'Lithuania',
    actor: 'John Smith',
    action: 'Updated',
    changes: [
      { field: 'Plan Availability - Gold Discount', previousValue: '5%', newValue: '10%' },
      { field: 'Plan Availability - Pro Discount', previousValue: '3%', newValue: '8%' },
    ],
  },
  {
    timestamp: '2026-05-04 13:40:20',
    boOfferName: 'BO Cashback Rewards',
    vasName: 'Cashback Program',
    tenant: 'Lithuania',
    actor: 'Maria Garcia',
    action: 'Lifecycle Change',
    changes: [
      { field: 'Status', previousValue: 'Draft', newValue: 'Scheduled' },
    ],
  },
  {
    timestamp: '2026-05-03 16:10:05',
    boOfferName: 'BO Airport VIP Lounge',
    vasName: 'Airport Lounge Access',
    tenant: 'UK',
    actor: 'David Lee',
    action: 'Updated',
    changes: [
      { field: 'Plan Availability - Platinum Discount', previousValue: 'No discount', newValue: '€3.00 fixed discount' },
    ],
  },
  {
    timestamp: '2026-05-02 11:20:30',
    boOfferName: 'BO Shopping Rewards Program',
    vasName: 'Shopping Rewards',
    tenant: 'Singapore',
    actor: 'System',
    action: 'Lifecycle Change',
    changes: [
      { field: 'Status', previousValue: 'Scheduled', newValue: 'Active' },
    ],
  },
  {
    timestamp: '2026-05-01 14:30:00',
    boOfferName: 'BO Travel Insurance+',
    vasName: 'Travel Insurance Plus',
    tenant: 'UK',
    actor: 'Anna Kowalska',
    action: 'Created',
    changes: [
      { field: 'Offer', previousValue: '-', newValue: 'Draft' },
    ],
  },
];

export default function VASListPage() {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'preview' | 'audit'>(
    searchParams.get('tab') === 'audit' ? 'audit' : 'preview'
  );
  const [changesDrawerOpen, setChangesDrawerOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<GlobalAuditLogEntry | null>(null);
  const [auditSearch, setAuditSearch] = useState(searchParams.get('offer') ?? '');
  const [auditTenants, setAuditTenants] = useState<string[]>([]);
  const [auditAuthors, setAuditAuthors] = useState<string[]>([]);
  const [auditAction, setAuditAction] = useState<string>('all');

  const auditTenantOptions = useMemo(() => {
    const present = new Set(mockGlobalAuditLog.map((e) => e.tenant));
    return tenants.filter((t) => present.has(t.value));
  }, []);
  const auditAuthorOptions = useMemo(
    () => Array.from(new Set(mockGlobalAuditLog.map((e) => e.actor))).sort(),
    []
  );

  const filteredAuditLog = mockGlobalAuditLog.filter((entry) => {
    const q = auditSearch.toLowerCase();
    const matchesSearch =
      !q ||
      entry.vasName.toLowerCase().includes(q) ||
      entry.boOfferName.toLowerCase().includes(q);
    const matchesTenant = auditTenants.length === 0 || auditTenants.includes(entry.tenant);
    const matchesAuthor = auditAuthors.length === 0 || auditAuthors.includes(entry.actor);
    const matchesAction = auditAction === 'all' || entry.action === auditAction;
    return matchesSearch && matchesTenant && matchesAuthor && matchesAction;
  });

  const getVASIcon = (vasName: string) => {
    const name = vasName.toLowerCase();
    if (name.includes('shopping') && name.includes('reward')) {
      return <Gem size={18} />;
    } else if (name.includes('shopping') || name.includes('package')) {
      return <ShoppingBag size={18} />;
    } else if (name.includes('travel') || name.includes('insurance')) {
      return <Plane size={18} />;
    } else if (name.includes('rewards') || name.includes('reward')) {
      return <Gift size={18} />;
    } else if (name.includes('lounge') || name.includes('airport')) {
      return <Plane size={18} />;
    } else if (name.includes('cashback') || name.includes('cash')) {
      return <DollarSign size={18} />;
    }
    return <ShoppingBag size={18} />;
  };

  return (
    <Box sx={{ bgcolor: 'white', minHeight: '100vh', maxWidth: 1920, margin: '0 auto' }}>
      <Box sx={{ p: 8 }}>
        <VASList
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onShowAuditLog={(offerName) => {
            setAuditSearch(offerName);
            setActiveTab('audit');
            window.scrollTo(0, 0);
          }}
        >
          {/* Audit Log Filters */}
          <Box sx={{ mb: 4, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
              <TextField
                placeholder="Search VAS / BO Offer..."
                variant="outlined"
                size="small"
                value={auditSearch}
                onChange={(e) => setAuditSearch(e.target.value)}
                sx={{ minWidth: 260, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                InputProps={{
                  startAdornment: (
                    <Box component="span" sx={{ display: 'flex', mr: 1 }}>
                      <Search size={18} style={{ color: '#999' }} />
                    </Box>
                  ),
                }}
              />
              <Autocomplete
                multiple
                size="small"
                options={auditTenantOptions}
                getOptionLabel={(option) => option.id}
                isOptionEqualToValue={(option, val) => option.value === val.value}
                filterOptions={(opts, state) => filterTenantsByQuery(opts, state.inputValue)}
                value={auditTenantOptions.filter((t) => auditTenants.includes(t.value))}
                onChange={(_, newValue: Tenant[]) => setAuditTenants(newValue.map((t) => t.value))}
                renderInput={(params) => (
                  <TextField {...params} label="Tenant" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                )}
                renderOption={(props, option) => (
                  <Box
                    component="li"
                    {...props}
                    sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1 }}
                  >
                    <span style={{ fontSize: 20, lineHeight: 1, flexShrink: 0 }}>{option.flag}</span>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography sx={{ fontWeight: 600, fontSize: '14px', lineHeight: '18px', color: '#222' }}>
                        {option.id}
                      </Typography>
                      <Typography sx={{ fontWeight: 400, fontSize: '11px', lineHeight: '14px', color: '#222' }}>
                        {option.name}
                      </Typography>
                    </Box>
                  </Box>
                )}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      label={`${option.flag} ${option.id}`}
                      {...getTagProps({ index })}
                      sx={{
                        bgcolor: '#222',
                        color: 'white',
                        fontWeight: 600,
                        borderRadius: '4px',
                        height: '24px',
                        '& .MuiChip-deleteIcon': { color: 'white', '&:hover': { color: 'white', opacity: 0.7 } },
                      }}
                    />
                  ))
                }
                sx={{ minWidth: 240 }}
              />
              <Autocomplete
                multiple
                size="small"
                options={auditAuthorOptions}
                value={auditAuthors}
                onChange={(_, newValue) => setAuditAuthors(newValue)}
                renderInput={(params) => (
                  <TextField {...params} label="Author" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                )}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      label={option}
                      {...getTagProps({ index })}
                      sx={{
                        bgcolor: '#222',
                        color: 'white',
                        fontWeight: 600,
                        borderRadius: '4px',
                        height: '24px',
                        '& .MuiChip-deleteIcon': { color: 'white', '&:hover': { color: 'white', opacity: 0.7 } },
                      }}
                    />
                  ))
                }
                sx={{ minWidth: 240 }}
              />
              <FormControl size="small" sx={{ minWidth: 180 }}>
                <InputLabel>Action</InputLabel>
                <Select
                  value={auditAction}
                  label="Action"
                  onChange={(e) => setAuditAction(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="all">All actions</MenuItem>
                  <MenuItem value="Created">Created</MenuItem>
                  <MenuItem value="Updated">Updated</MenuItem>
                  <MenuItem value="Lifecycle Change">Lifecycle Change</MenuItem>
                </Select>
              </FormControl>
            </Box>
            {(auditSearch || auditTenants.length > 0 || auditAuthors.length > 0 || auditAction !== 'all') && (
              <Button
                variant="outlined"
                onClick={() => {
                  setAuditSearch('');
                  setAuditTenants([]);
                  setAuditAuthors([]);
                  setAuditAction('all');
                }}
                sx={{ textTransform: 'none', borderRadius: 2, fontWeight: 600 }}
              >
                Clear filters
              </Button>
            )}
          </Box>

          {/* Audit Log Table */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#fafafa' }}>
                  <TableCell sx={{ fontWeight: 600, color: '#666' }}>Timestamp</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#666' }}>BO Offer Name</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#666' }}>VAS Name</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#666' }}>Tenant</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#666' }}>Author</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#666' }}>Action</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#666' }}>Changes</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAuditLog.map((entry, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      '&:hover': { bgcolor: '#f9f9f9' },
                      borderBottom: '1px solid #f0f0f0',
                    }}
                  >
                    <TableCell sx={{ py: 2, whiteSpace: 'nowrap' }}>{entry.timestamp}</TableCell>
                    <TableCell sx={{ py: 2, color: '#666' }}>{entry.boOfferName}</TableCell>
                    <TableCell sx={{ py: 2, fontWeight: 700 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ color: '#666', display: 'flex', alignItems: 'center' }}>
                          {getVASIcon(entry.vasName)}
                        </Box>
                        {entry.vasName}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Chip
                        label={entry.tenant}
                        size="small"
                        sx={{
                          bgcolor: '#f7f7f7',
                          color: '#000',
                          fontWeight: 500,
                          borderRadius: 2,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ py: 2, fontWeight: 700 }}>{entry.actor}</TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Chip
                        label={entry.action}
                        size="small"
                        variant="outlined"
                        sx={{
                          borderColor: entry.action === 'Created' ? '#1f7635' : entry.action === 'Lifecycle Change' ? '#0060ff' : '#e78700',
                          color: entry.action === 'Created' ? '#1f7635' : entry.action === 'Lifecycle Change' ? '#0060ff' : '#e78700',
                          fontWeight: 700,
                          fontSize: '12px',
                          height: '20px',
                          borderRadius: '2px',
                          bgcolor: 'transparent',
                        }}
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        py: 2,
                        fontWeight: 700,
                        color: '#4285f4',
                        cursor: 'pointer',
                        '&:hover': { textDecoration: 'underline' },
                      }}
                      onClick={() => {
                        setSelectedEntry(entry);
                        setChangesDrawerOpen(true);
                      }}
                    >
                      {entry.changes.length === 1
                        ? entry.changes[0].field
                        : `${entry.changes.length} changes`}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredAuditLog.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 6, color: '#999' }}>
                <Typography>No audit entries match your filters</Typography>
              </Box>
            )}
          </TableContainer>
        </VASList>

        {/* Changes Details Drawer */}
        <Drawer
          anchor="right"
          open={changesDrawerOpen}
          onClose={() => setChangesDrawerOpen(false)}
          PaperProps={{
            sx: {
              width: 600,
              p: 4,
            },
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Change Details
            </Typography>
            <IconButton onClick={() => setChangesDrawerOpen(false)} sx={{ color: '#666' }}>
              <X size={20} />
            </IconButton>
          </Box>

          {selectedEntry && (
            <>
              <Box sx={{ mb: 4, p: 3, bgcolor: '#f9f9f9', borderRadius: 2 }}>
                <Box sx={{ display: 'flex', gap: 4, mb: 2 }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
                      Timestamp
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {selectedEntry.timestamp}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
                      Author
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {selectedEntry.actor}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 4, mb: 2 }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
                      BO Offer Name
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {selectedEntry.boOfferName}
                    </Typography>
                  </Box>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
                    VAS Name
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {selectedEntry.vasName}
                  </Typography>
                </Box>
              </Box>

              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                Changes ({selectedEntry.changes.length})
              </Typography>

              <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #f0f0f0' }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#fafafa' }}>
                      <TableCell sx={{ fontWeight: 600, color: '#666' }}>Field</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#666' }}>Previous Value</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#666' }}>New Value</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {selectedEntry.changes.map((change, index) => (
                      <TableRow
                        key={index}
                        sx={{
                          '&:hover': { bgcolor: '#f9f9f9' },
                          borderBottom: '1px solid #f0f0f0',
                        }}
                      >
                        <TableCell sx={{ py: 2, fontWeight: 700 }}>{change.field}</TableCell>
                        <TableCell sx={{ py: 2, color: '#666' }}>{change.previousValue}</TableCell>
                        <TableCell sx={{ py: 2, fontWeight: 700 }}>{change.newValue}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}
        </Drawer>
      </Box>
    </Box>
  );
}
