import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  IconButton,
  Box,
  Typography,
  Autocomplete,
  Menu,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Tooltip,
} from '@mui/material';
import { Edit, Copy, Plus, Search, Trash2, ShoppingBag, Plane, Gift, DollarSign, Gem, MoreVertical, Eye, Play, Clock, X, Power, Calendar, Info, History } from 'lucide-react';
import { tenants, filterTenantsByQuery } from '../data/tenants';

interface VASListProps {
  activeTab?: string;
  onTabChange?: (tab: 'preview' | 'audit') => void;
  onShowAuditLog?: (offerName: string) => void;
  children?: React.ReactNode;
}

export default function VASList({ activeTab, onTabChange, onShowAuditLog, children }: VASListProps = {}) {
  const navigate = useNavigate();

interface VAS {
  id: string;
  name: string;
  boOfferName: string;
  boDescription?: string;
  category: 'Shopping' | 'Travel';
  pricingType: 'Internal' | 'External';
  availability: string;
  status: 'Active' | 'Inactive' | 'Draft' | 'Scheduled';
  tenant: string;
  createdAt: string;
  createdBy: string;
}

const mockVASData: VAS[] = [
  {
    id: '1',
    name: 'Premium Shopping Package',
    boOfferName: 'BO Premium Shop PKG',
    boDescription: 'Internal offer description for back office management - comprehensive shopping benefits package',
    category: 'Shopping',
    pricingType: 'Internal',
    availability: '5/7 plans',
    status: 'Active',
    tenant: 'Lithuania',
    createdAt: '2026-04-15',
    createdBy: 'Anna Kowalska',
  },
  {
    id: '2',
    name: 'Travel Insurance Plus',
    boOfferName: 'BO Travel Insurance+',
    boDescription: 'Comprehensive travel insurance with medical coverage for international trips',
    category: 'Travel',
    pricingType: 'External',
    availability: '3/7 plans',
    status: 'Active',
    tenant: 'UK',
    createdAt: '2026-04-20',
    createdBy: 'John Smith',
  },
  {
    id: '3',
    name: 'Shopping Rewards',
    boOfferName: 'BO Shopping Rewards Program',
    boDescription: '',
    category: 'Shopping',
    pricingType: 'Internal',
    availability: '7/7 plans',
    status: 'Active',
    tenant: 'Singapore',
    createdAt: '2026-03-10',
    createdBy: 'Maria Garcia',
  },
  {
    id: '4',
    name: 'Airport Lounge Access',
    boOfferName: 'BO Airport VIP Lounge',
    boDescription: 'Premium airport lounge access for business travelers across major international airports',
    category: 'Travel',
    pricingType: 'External',
    availability: '2/7 plans',
    status: 'Inactive',
    tenant: 'UK',
    createdAt: '2026-02-28',
    createdBy: 'David Lee',
  },
  {
    id: '5',
    name: 'Cashback Program',
    boOfferName: 'BO Cashback Rewards',
    boDescription: '',
    category: 'Shopping',
    pricingType: 'Internal',
    availability: '4/7 plans',
    status: 'Draft',
    tenant: 'Lithuania',
    createdAt: '2026-05-01',
    createdBy: 'Sarah Johnson',
  },
  {
    id: '6',
    name: 'Concierge Service',
    boOfferName: 'BO Premium Concierge',
    boDescription: '24/7 personal concierge service for premium subscribers — bookings, errands, lifestyle requests',
    category: 'Travel',
    pricingType: 'External',
    availability: '2/7 plans',
    status: 'Scheduled',
    tenant: 'Singapore',
    createdAt: '2026-05-10',
    createdBy: 'Mateusz Najuch',
  },
];

  const [vasList, setVasList] = useState<VAS[]>(mockVASData);
  const [selectedTenants, setSelectedTenants] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [selectedVAS, setSelectedVAS] = useState<VAS | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ open: boolean; action: string; title: string; message: string }>({
    open: false,
    action: '',
    title: '',
    message: '',
  });
  const [scheduleEndDialog, setScheduleEndDialog] = useState<{ open: boolean; mode: 'schedule-end' | 'change-scheduled-end' }>({
    open: false,
    mode: 'schedule-end',
  });
  const [scheduleEndDate, setScheduleEndDate] = useState('');

  const toggleTenant = (tenantValue: string) => {
    setSelectedTenants((prev) =>
      prev.includes(tenantValue)
        ? prev.filter((t) => t !== tenantValue)
        : [...prev, tenantValue]
    );
  };

  const filteredData = vasList.filter((vas) => {
    const matchesSearch = vas.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || vas.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || vas.status === statusFilter;
    const matchesTenant = selectedTenants.length === 0 || selectedTenants.includes(vas.tenant);
    return matchesSearch && matchesCategory && matchesStatus && matchesTenant;
  });

  const getStatusColor = (status: VAS['status']) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Inactive':
        return 'default';
      case 'Draft':
        return 'warning';
      case 'Scheduled':
        return 'info';
      default:
        return 'default';
    }
  };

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

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, vas: VAS) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
    setSelectedVAS(vas);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const handleAction = (action: string) => {
    if (!selectedVAS) return;

    if (action === 'schedule-end' || action === 'change-scheduled-end') {
      setScheduleEndDate('');
      setScheduleEndDialog({ open: true, mode: action });
      handleMenuClose();
      return;
    }

    const criticalActions = ['delete', 'activate-now', 'deactivate-now', 'cancel-schedule', 'remove-scheduled-end'];

    if (criticalActions.includes(action)) {
      const dialogConfig = {
        'delete': {
          title: 'Delete VAS Offer',
          message: `Are you sure you want to delete "${selectedVAS.name}"? This action cannot be undone.`,
        },
        'activate-now': {
          title: 'Activate VAS Offer',
          message: `Are you sure you want to activate "${selectedVAS.name}" immediately?`,
        },
        'deactivate-now': {
          title: 'Deactivate VAS Offer',
          message: `Are you sure you want to deactivate "${selectedVAS.name}" immediately?`,
        },
        'cancel-schedule': {
          title: 'Cancel Schedule',
          message: `Are you sure you want to cancel the scheduled start for "${selectedVAS.name}"?`,
        },
        'remove-scheduled-end': {
          title: 'Remove Scheduled End',
          message: `Are you sure you want to remove the scheduled end date for "${selectedVAS.name}"?`,
        },
      };

      const config = dialogConfig[action as keyof typeof dialogConfig];
      setConfirmDialog({
        open: true,
        action,
        title: config.title,
        message: config.message,
      });
    } else {
      executeAction(action);
    }
    handleMenuClose();
  };

  const executeAction = (action: string) => {
    if (!selectedVAS) return;

    switch (action) {
      case 'view':
        navigate(`/vas/${selectedVAS.id}`);
        break;
      case 'edit':
        navigate(`/vas/${selectedVAS.id}/edit`);
        break;
      case 'edit-metadata':
        navigate(`/vas/${selectedVAS.id}/edit?tab=metadata`);
        break;
      case 'show-audit-log':
        onShowAuditLog?.(selectedVAS.boOfferName);
        break;
      case 'clone': {
        const cloned: VAS = {
          ...selectedVAS,
          id: String(Math.max(0, ...vasList.map((v) => Number(v.id) || 0)) + 1),
          boOfferName: `${selectedVAS.boOfferName} Clone`,
          status: 'Draft',
        };
        setVasList((prev) => [cloned, ...prev]);
        break;
      }
      case 'activate-now':
        console.log('Activate now:', selectedVAS.id);
        break;
      case 'schedule-start':
        console.log('Schedule start:', selectedVAS.id);
        break;
      case 'change-schedule':
        console.log('Change schedule:', selectedVAS.id);
        break;
      case 'cancel-schedule':
        console.log('Cancel schedule:', selectedVAS.id);
        break;
      case 'schedule-end':
        console.log('Schedule end:', selectedVAS.id);
        break;
      case 'change-scheduled-end':
        console.log('Change scheduled end:', selectedVAS.id);
        break;
      case 'remove-scheduled-end':
        console.log('Remove scheduled end:', selectedVAS.id);
        break;
      case 'deactivate-now':
        console.log('Deactivate now:', selectedVAS.id);
        break;
      case 'delete':
        console.log('Delete VAS:', selectedVAS.id);
        break;
      default:
        break;
    }
  };

  const handleConfirmAction = () => {
    executeAction(confirmDialog.action);
    setConfirmDialog({ open: false, action: '', title: '', message: '' });
  };

  type MenuItemType = {
    icon?: JSX.Element;
    label?: string;
    action?: string;
    divider?: boolean;
    critical?: boolean;
    color?: string;
  };

  const getMenuItems = (status: VAS['status']): MenuItemType[] => {
    const items: MenuItemType[] = [];

    switch (status) {
      case 'Draft':
        items.push(
          { icon: <Eye size={16} />, label: 'View', action: 'view' },
          { icon: <Edit size={16} />, label: 'Edit', action: 'edit' },
          { divider: true },
          { icon: <Copy size={16} />, label: 'Clone', action: 'clone' },
          { icon: <History size={16} />, label: 'Show audit log', action: 'show-audit-log' },
          { icon: <Trash2 size={16} />, label: 'Delete', action: 'delete', critical: true, color: '#d32f2f' }
        );
        break;

      case 'Scheduled':
        items.push(
          { icon: <Eye size={16} />, label: 'View', action: 'view' },
          { icon: <Edit size={16} />, label: 'Edit', action: 'edit-metadata' },
          { divider: true },
          { icon: <Clock size={16} />, label: 'Change Schedule', action: 'change-schedule' },
          { icon: <X size={16} />, label: 'Cancel Schedule', action: 'cancel-schedule', critical: true },
          { divider: true },
          { icon: <Copy size={16} />, label: 'Clone', action: 'clone' },
          { icon: <History size={16} />, label: 'Show audit log', action: 'show-audit-log' },
          { icon: <Trash2 size={16} />, label: 'Delete', action: 'delete', critical: true, color: '#d32f2f' }
        );
        break;

      case 'Active':
        items.push(
          { icon: <Eye size={16} />, label: 'View', action: 'view' },
          { icon: <Edit size={16} />, label: 'Edit', action: 'edit-metadata' },
          { divider: true },
          { icon: <Calendar size={16} />, label: 'Schedule End', action: 'schedule-end' },
          { icon: <Power size={16} />, label: 'Deactivate Now', action: 'deactivate-now', critical: true },
          { divider: true },
          { icon: <Copy size={16} />, label: 'Clone', action: 'clone' },
          { icon: <History size={16} />, label: 'Show audit log', action: 'show-audit-log' }
        );
        break;

      case 'Inactive':
        items.push(
          { icon: <Eye size={16} />, label: 'View', action: 'view' },
          { icon: <Copy size={16} />, label: 'Clone', action: 'clone' },
          { icon: <History size={16} />, label: 'Show audit log', action: 'show-audit-log' }
        );
        break;

      default:
        items.push({ icon: <Eye size={16} />, label: 'View', action: 'view' });
        break;
    }

    return items;
  };

  return (
    <>
      {/* Header */}
      <Box sx={{ pb: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              VAS Configuration
            </Typography>
            <Typography variant="body2" sx={{ color: '#666', mt: 0.5 }}>
              Manage and configure Value Added Services across all tenants and subscription plans
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Plus size={20} />}
            onClick={() => navigate('/vas/create')}
            sx={{
              bgcolor: '#4285f4',
              textTransform: 'none',
              px: 3,
              borderRadius: '4px',
              fontWeight: 700,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
            }}
          >
            Create New VAS
          </Button>
        </Box>

        {/* Tabs */}
        {onTabChange && (
          <Box sx={{ display: 'flex', gap: 4, borderBottom: '2px solid #f0f0f0' }}>
            <Box
              onClick={() => onTabChange('preview')}
              sx={{
                pb: 1,
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontWeight: activeTab === 'preview' ? 700 : 600,
                  fontSize: '16px',
                  color: activeTab === 'preview' ? '#4285f4' : '#222',
                  whiteSpace: 'nowrap',
                }}
              >
                VAS Preview
              </Typography>
              {activeTab === 'preview' && (
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -2,
                    left: 0,
                    right: 0,
                    height: '2px',
                    bgcolor: '#4285f4',
                  }}
                />
              )}
            </Box>
            <Box
              onClick={() => onTabChange('audit')}
              sx={{
                pb: 1,
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontWeight: activeTab === 'audit' ? 700 : 600,
                  fontSize: '16px',
                  color: activeTab === 'audit' ? '#4285f4' : '#222',
                  whiteSpace: 'nowrap',
                }}
              >
                Audit log
              </Typography>
              {activeTab === 'audit' && (
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -2,
                    left: 0,
                    right: 0,
                    height: '2px',
                    bgcolor: '#4285f4',
                  }}
                />
              )}
            </Box>
          </Box>
        )}
      </Box>

      {activeTab === 'audit' ? (
        children
      ) : (
        <>
          {/* Filters */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
              <TextField
                placeholder="Search VAS..."
                variant="outlined"
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  flex: 1,
                  maxWidth: 400,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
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
                  options={tenants}
                  getOptionLabel={(option) => option.id}
                  isOptionEqualToValue={(option, val) => option.value === val.value}
                  filterOptions={(opts, state) => filterTenantsByQuery(opts, state.inputValue)}
                  value={tenants.filter((t) => selectedTenants.includes(t.value))}
                  onChange={(_, newValue) => {
                    setSelectedTenants(newValue.map((t) => t.value));
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Tenant"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                        },
                      }}
                    />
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
                          '& .MuiChip-deleteIcon': {
                            color: 'white',
                            '&:hover': {
                              color: 'white',
                              opacity: 0.7,
                            },
                          },
                        }}
                      />
                    ))
                  }
                  sx={{
                    minWidth: 300,
                    flex: 1,
                    maxWidth: 600,
                    '& .MuiOutlinedInput-root': {
                      flexWrap: 'wrap',
                      paddingRight: '65px',
                    },
                    '& .MuiAutocomplete-input': {
                      minWidth: '120px !important',
                    },
                  }}
                  ListboxProps={{
                    style: {
                      maxHeight: 300,
                    },
                  }}
                />
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={categoryFilter}
                  label="Category"
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  <MenuItem value="Shopping">Shopping</MenuItem>
                  <MenuItem value="Travel">Travel</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="all">All Statuses</MenuItem>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Scheduled">Scheduled</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                  <MenuItem value="Draft">Draft</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', boxShadow: 'none' }}>
              <Button
                variant="outlined"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('all');
                  setStatusFilter('all');
                  setSelectedTenants(['Lithuania', 'UK', 'Singapore']);
                }}
                sx={{
                  textTransform: 'none',
                  px: 3,
                  borderRadius: '4px',
                  fontWeight: 700,
                  height: '36px',
                  borderWidth: '2px',
                  borderColor: '#4285f4',
                  color: '#4285f4',
                  bgcolor: 'white',
                  boxShadow: 'none',
                  '&:hover': {
                    borderWidth: '2px',
                    borderColor: '#4285f4',
                    bgcolor: 'white',
                    boxShadow: 'none',
                  },
                }}
              >
                Clear all
              </Button>
              <Button
                variant="contained"
                sx={{
                  bgcolor: '#4285f4',
                  textTransform: 'none',
                  px: 3,
                  borderRadius: '4px',
                  fontWeight: 700,
                  height: '36px',
                  boxShadow: 'none',
                  '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
                }}
              >
                Search
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Table */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#fafafa' }}>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Offer ID</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666', width: '40px' }}></TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>BO Offer name</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Product</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Tenant</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Pricing Type</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Availability</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Created at</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }}>Created by</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#666' }} align="right">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredData.map((vas) => (
                <TableRow
                  key={vas.id}
                  onClick={() => navigate(vas.status === 'Draft' ? `/vas/${vas.id}/edit` : `/vas/${vas.id}`)}
                  sx={{
                    cursor: 'pointer',
                    '&:hover': { bgcolor: '#f9f9f9' },
                    borderBottom: '1px solid #f0f0f0',
                  }}
                >
                  <TableCell sx={{ py: 2, color: '#666' }}>{vas.id}</TableCell>
                  <TableCell sx={{ width: '40px', textAlign: 'center' }}>
                    {vas.boDescription && vas.boDescription.trim() !== '' && (
                      <Tooltip title={vas.boDescription} placement="top">
                        <IconButton
                          size="small"
                          onClick={(e) => e.stopPropagation()}
                          sx={{ color: '#666', '&:hover': { color: '#4285f4' } }}
                        >
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                  <TableCell sx={{ color: '#666' }}>{vas.boOfferName}</TableCell>
                  <TableCell sx={{ py: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ color: '#666', display: 'flex', alignItems: 'center' }}>
                        {getVASIcon(vas.name)}
                      </Box>
                      {vas.name}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={vas.category}
                      size="small"
                      sx={{
                        bgcolor: '#f7f7f7',
                        color: '#000',
                        fontWeight: 500,
                        borderRadius: 2,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={tenants.find((t) => t.value === vas.tenant)?.label || vas.tenant}
                      size="small"
                      sx={{
                        bgcolor: '#f7f7f7',
                        color: '#000',
                        fontWeight: 500,
                        borderRadius: 2,
                      }}
                    />
                  </TableCell>
                  <TableCell>{vas.pricingType}</TableCell>
                  <TableCell>{vas.availability}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          bgcolor:
                            vas.status === 'Active'
                              ? '#4caf50'
                              : vas.status === 'Draft'
                              ? '#ff9800'
                              : vas.status === 'Scheduled'
                              ? '#2196f3'
                              : '#9e9e9e',
                        }}
                      />
                      <Typography sx={{ fontSize: '14px', color: '#000' }}>{vas.status}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: '#666' }}>{vas.createdAt}</TableCell>
                  <TableCell sx={{ color: '#666' }}>{vas.createdBy}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, vas)}
                      sx={{ color: '#666', '&:hover': { color: '#000' } }}
                    >
                      <MoreVertical size={18} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {filteredData.length === 0 && (
          <Box sx={{ p: 4, textAlign: 'center', color: '#999' }}>
            <Typography>No VAS found matching your filters</Typography>
          </Box>
        )}

        {/* Context Menu */}
        <Menu
          anchorEl={menuAnchor}
          open={Boolean(menuAnchor)}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          PaperProps={{
            sx: {
              borderRadius: 2,
              minWidth: 200,
              boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
            },
          }}
        >
          {selectedVAS && getMenuItems(selectedVAS.status).map((item, index) => {
            if ('divider' in item && item.divider) {
              return <Box key={`divider-${index}`} sx={{ my: 1, borderBottom: '1px solid #e0e0e0' }} />;
            }
            return (
              <MenuItem
                key={item.action || `menu-item-${index}`}
                onClick={() => handleAction(item.action)}
                sx={{
                  gap: 1.5,
                  py: 1,
                  px: 2,
                  color: item.color || '#000',
                  '&:hover': {
                    bgcolor: item.critical ? '#ffebee' : '#f5f5f5',
                  },
                }}
              >
                {item.icon}
                <Typography variant="body2" sx={{ fontWeight: item.critical ? 700 : 400 }}>
                  {item.label}
                </Typography>
              </MenuItem>
            );
          })}
        </Menu>

        {/* Confirmation Dialog */}
        <Dialog
          open={confirmDialog.open}
          onClose={() => setConfirmDialog({ open: false, action: '', title: '', message: '' })}
          PaperProps={{
            sx: {
              borderRadius: 2,
              minWidth: 400,
            },
          }}
        >
          <DialogTitle sx={{ fontWeight: 700 }}>{confirmDialog.title}</DialogTitle>
          <DialogContent>
            <DialogContentText>{confirmDialog.message}</DialogContentText>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 0 }}>
            <Button
              onClick={() => setConfirmDialog({ open: false, action: '', title: '', message: '' })}
              sx={{
                textTransform: 'none',
                borderRadius: '4px',
                fontWeight: 700,
                height: '36px',
                borderWidth: '2px',
                borderColor: '#4285f4',
                color: '#4285f4',
                '&:hover': {
                  borderWidth: '2px',
                  borderColor: '#4285f4',
                  bgcolor: '#f0f0f0',
                },
              }}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmAction}
              sx={{
                bgcolor: '#d32f2f',
                textTransform: 'none',
                fontWeight: 700,
                height: '36px',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' },
              }}
              variant="contained"
              autoFocus
            >
              Confirm
            </Button>
          </DialogActions>
        </Dialog>

        {/* Schedule End Date Dialog */}
        <Dialog
          open={scheduleEndDialog.open}
          onClose={() => setScheduleEndDialog({ open: false, mode: 'schedule-end' })}
          PaperProps={{ sx: { borderRadius: 2, minWidth: 420 } }}
        >
          <DialogTitle sx={{ fontWeight: 700 }}>
            {scheduleEndDialog.mode === 'schedule-end' ? 'Schedule end' : 'Change scheduled end'}
          </DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ mb: 2 }}>
              {selectedVAS
                ? `Pick the date when "${selectedVAS.name}" should be deactivated.`
                : 'Pick the end date.'}
            </DialogContentText>
            <TextField
              type="date"
              fullWidth
              value={scheduleEndDate}
              onChange={(e) => setScheduleEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              label="End date"
              inputProps={{ min: new Date().toISOString().split('T')[0] }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            />
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 0 }}>
            <Button
              onClick={() => setScheduleEndDialog({ open: false, mode: 'schedule-end' })}
              sx={{
                textTransform: 'none',
                borderRadius: '4px',
                fontWeight: 700,
                height: '36px',
                borderWidth: '2px',
                borderColor: '#4285f4',
                color: '#4285f4',
                '&:hover': {
                  borderWidth: '2px',
                  borderColor: '#4285f4',
                  bgcolor: '#f0f0f0',
                },
              }}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                console.log(`${scheduleEndDialog.mode}:`, selectedVAS?.id, 'endDate:', scheduleEndDate);
                setScheduleEndDialog({ open: false, mode: 'schedule-end' });
              }}
              disabled={!scheduleEndDate}
              sx={{
                bgcolor: '#4285f4',
                textTransform: 'none',
                fontWeight: 700,
                height: '36px',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
              }}
              variant="contained"
            >
              Save end date
            </Button>
          </DialogActions>
        </Dialog>
        </>
      )}
    </>
  );
}
