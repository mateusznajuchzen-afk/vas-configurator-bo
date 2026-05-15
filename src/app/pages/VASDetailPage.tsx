import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import {
  Box,
  Typography,
  Button,
  Paper,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Drawer,
  TextField,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Switch,
} from '@mui/material';
import { ArrowLeft, Edit, Copy, XCircle, Trash2, Calendar, Clock, Power, Play, X, ExternalLink } from 'lucide-react';
import { tenants } from '../data/tenants';

interface VASDetail {
  id: string;
  name: string;
  boOfferName: string;
  boDescription: string;
  status: 'Active' | 'Inactive' | 'Draft' | 'Scheduled';
  tenant: string;
  productName: string;
  productCategory: string;
  productDescription: string;
  pricingType: 'Internal' | 'External';
  markupType: 'percentage' | 'fixed';
  markupValue: string;
  basePrice?: string;
  finalPrice?: string;
  planAvailability: Record<string, {
    enabled: boolean;
    discountType: 'no-discount' | 'percentage' | 'fixed';
    discountValue: string;
  }>;
  startType: 'immediate' | 'scheduled';
  startDate: string;
  endDate: string;
  notificationEligibility: Array<{
    name: string;
    enabled: boolean;
    ruleLogic?: string;
    mccCodes?: string;
    merchants?: string;
    minAmount?: string;
  }>;
  createdAt: string;
  createdBy: string;
  lastModified: string;
  lastModifiedBy: string;
}

const mockVASDetail: VASDetail = {
  id: 'VAS-2026-001',
  name: 'Premium Shopping Package',
  boOfferName: 'BO Premium Shop PKG',
  boDescription: 'Internal offer description for back office management',
  status: 'Active',
  tenant: 'Lithuania',
  productName: 'Premium Shopping Package',
  productCategory: 'Shopping',
  productDescription: 'Comprehensive shopping benefits with cashback and exclusive deals',
  pricingType: 'Internal',
  markupType: 'percentage',
  markupValue: '12',
  basePrice: '10.00',
  finalPrice: '11.20',
  planAvailability: {
    'Gold': { enabled: true, discountType: 'percentage', discountValue: '5' },
    'Pro': { enabled: true, discountType: 'no-discount', discountValue: '' },
    'Platinum': { enabled: true, discountType: 'percentage', discountValue: '10' },
    'Basic': { enabled: false, discountType: 'no-discount', discountValue: '' },
  },
  startType: 'scheduled',
  startDate: '2026-04-15',
  endDate: '2026-12-31',
  notificationEligibility: [
    {
      name: 'Single Purchase Notification',
      enabled: true,
      ruleLogic: 'OR — any rule matches',
      mccCodes: '5411, 5812',
      merchants: 'Supermarket, Restaurant',
      minAmount: '€50',
    },
  ],
  createdAt: '2026-04-15 14:30',
  createdBy: 'Anna Kowalska',
  lastModified: '2026-05-01 09:15',
  lastModifiedBy: 'John Smith',
};

export default function VASDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [vasData, setVasData] = useState<VASDetail>(mockVASDetail);
  const [metadataDrawerOpen, setMetadataDrawerOpen] = useState(false);
  const [editedBoOfferName, setEditedBoOfferName] = useState(mockVASDetail.boOfferName);
  const [editedBoDescription, setEditedBoDescription] = useState(mockVASDetail.boDescription);
  const [prototypeVersion, setPrototypeVersion] = useState<'A' | 'B'>('B');
  const initialNotification = mockVASDetail.notificationEligibility[0];
  const [editedNotificationEnabled, setEditedNotificationEnabled] = useState<boolean>(!!initialNotification?.enabled);
  const [editedNotificationMcc, setEditedNotificationMcc] = useState(initialNotification?.mccCodes || '');
  const [editedNotificationMerchants, setEditedNotificationMerchants] = useState(initialNotification?.merchants || '');
  const [editedNotificationMinAmount, setEditedNotificationMinAmount] = useState(
    (initialNotification?.minAmount || '').replace(/[^0-9.]/g, '')
  );
  const [editedNotificationLogic, setEditedNotificationLogic] = useState<'AND' | 'OR'>(
    initialNotification?.ruleLogic?.toUpperCase().startsWith('AND') ? 'AND' : 'OR'
  );
  const [editedEndDate, setEditedEndDate] = useState(mockVASDetail.endDate || '');

  const getStatusColor = (status: VASDetail['status']) => {
    switch (status) {
      case 'Active':
        return { color: '#1f7635', border: '#1f7635' };
      case 'Inactive':
        return { color: '#666', border: '#666' };
      case 'Draft':
        return { color: '#e78700', border: '#e78700' };
      case 'Scheduled':
        return { color: '#0060ff', border: '#0060ff' };
      default:
        return { color: '#666', border: '#666' };
    }
  };

  const getActionButtons = () => {
    switch (vasData.status) {
      case 'Draft':
        return {
          primary: null,
          secondary: [
            { label: 'Activate now', icon: <Play size={18} />, action: () => console.log('Activate now'), outlined: false, color: '#4285f4' },
            { label: 'Schedule start', icon: <Clock size={18} />, action: () => console.log('Schedule start'), outlined: true },
            { label: 'Edit', icon: <Edit size={18} />, action: () => navigate(`/vas/${id}/edit`), outlined: true },
            { label: 'Delete', icon: <Trash2 size={18} />, action: () => console.log('Delete'), outlined: true, color: '#d32f2f' },
          ],
        };

      case 'Scheduled':
        return {
          primary: { label: 'Cancel Schedule', icon: <XCircle size={20} />, action: () => console.log('Cancel schedule'), color: '#d32f2f' },
          secondary: [
            { label: 'Edit', icon: <Edit size={18} />, action: () => setMetadataDrawerOpen(true), outlined: true },
            { label: 'Change Schedule', icon: <Clock size={18} />, action: () => console.log('Change schedule'), outlined: true },
            { label: 'Clone', icon: <Copy size={18} />, action: () => console.log('Clone'), outlined: true },
            { label: 'Delete', icon: <Trash2 size={18} />, action: () => console.log('Delete'), outlined: true, color: '#d32f2f' },
          ],
        };

      case 'Active':
        return {
          primary: null,
          secondary: [
            { label: 'Clone', icon: <Copy size={18} />, action: () => console.log('Clone'), outlined: true },
            { label: 'Edit', icon: <Edit size={18} />, action: () => setMetadataDrawerOpen(true), outlined: true },
            { label: 'Schedule end', icon: <Calendar size={18} />, action: () => console.log('Schedule end'), outlined: true },
            { label: 'Deactivate now', icon: <Power size={18} />, action: () => console.log('Deactivate now'), outlined: false, color: '#d32f2f' },
          ],
        };

      case 'Inactive':
        return {
          primary: null,
          secondary: [
            { label: 'Clone', icon: <Copy size={18} />, action: () => console.log('Clone'), outlined: true },
          ],
        };

      default:
        return { primary: null, secondary: [] };
    }
  };

  const actionButtons = getActionButtons();

  return (
    <Box sx={{ bgcolor: 'white', minHeight: '100vh', maxWidth: 1920, margin: '0 auto' }}>
      <Box
        sx={{
          position: 'fixed',
          top: 16,
          right: 16,
          zIndex: 1300,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          bgcolor: 'white',
          border: '1px solid #e0e0e0',
          borderRadius: '999px',
          px: 1,
          py: 0.5,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        }}
      >
        <Typography sx={{ fontSize: '11px', color: '#666', fontWeight: 600, px: 1 }}>
          Prototype
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={prototypeVersion}
          onChange={(_, newValue) => {
            if (!newValue) return;
            setPrototypeVersion(newValue);
          }}
          sx={{
            '& .MuiToggleButton-root': {
              border: 'none',
              px: 1.5,
              py: 0.25,
              fontWeight: 700,
              fontSize: '12px',
              color: '#666',
              textTransform: 'none',
              borderRadius: '999px !important',
              '&.Mui-selected': {
                bgcolor: '#4285f4',
                color: 'white',
                '&:hover': { bgcolor: '#3367d6' },
              },
              '&:hover': { bgcolor: '#f0f0f0' },
            },
          }}
        >
          <ToggleButton value="A">A</ToggleButton>
          <ToggleButton value="B">B</ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Box sx={{ p: 8 }}>
        {/* Back Button */}
        <Button
          startIcon={<ArrowLeft size={20} />}
          onClick={() => navigate('/')}
          sx={{
            color: '#222',
            textTransform: 'none',
            fontWeight: 700,
            fontSize: '21px',
            lineHeight: '32px',
            mb: 3,
            gap: '16px',
            '&:hover': { bgcolor: 'transparent' },
          }}
        >
          Back to VAS List
        </Button>

        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {vasData.boOfferName}
                </Typography>
                <Chip
                  label={vasData.status}
                  size="small"
                  sx={{
                    bgcolor: 'transparent',
                    color: getStatusColor(vasData.status).color,
                    fontWeight: 700,
                    fontSize: '12px',
                    height: '20px',
                    border: `1px solid ${getStatusColor(vasData.status).border}`,
                    borderRadius: '2px',
                    '& .MuiChip-label': {
                      px: 1,
                    },
                  }}
                />
              </Box>
              <Typography variant="body2" sx={{ color: '#666' }}>
                ID: {vasData.id}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              {actionButtons.secondary.map((button) => (
                <Button
                  key={button.label}
                  variant={button.outlined ? 'outlined' : 'contained'}
                  startIcon={button.icon}
                  onClick={button.action}
                  sx={{
                    textTransform: 'none',
                    borderRadius: '4px',
                    fontWeight: 700,
                    height: '36px',
                    ...(button.outlined ? {
                      borderWidth: '2px',
                      borderColor: button.color || '#666',
                      color: button.color || '#666',
                      '&:hover': {
                        borderWidth: '2px',
                        borderColor: button.color || '#666',
                        bgcolor: '#f7f7f7',
                      },
                    } : {
                      bgcolor: button.color || '#4285f4',
                      boxShadow: 'none',
                      '&:hover': {
                        bgcolor: button.color === '#d32f2f' ? '#b71c1c' : '#3367d6',
                        boxShadow: 'none'
                      },
                    }),
                  }}
                >
                  {button.label}
                </Button>
              ))}
              {actionButtons.primary && (
                <Button
                  variant="contained"
                  startIcon={actionButtons.primary.icon}
                  onClick={actionButtons.primary.action}
                  sx={{
                    bgcolor: actionButtons.primary.color,
                    textTransform: 'none',
                    fontWeight: 700,
                    height: '36px',
                    boxShadow: 'none',
                    '&:hover': {
                      bgcolor: actionButtons.primary.color === '#d32f2f' ? '#b71c1c' : '#3367d6',
                      boxShadow: 'none'
                    },
                  }}
                >
                  {actionButtons.primary.label}
                </Button>
              )}
            </Box>
          </Box>
        </Box>

        {/* Audit Info */}
        <Box sx={{ mb: 4, display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#666' }}>
              Created:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {vasData.createdAt}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#666' }}>
              Created by:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {vasData.createdBy}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#666' }}>
              Last modified:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {vasData.lastModified}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#666' }}>
              Modified by:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {vasData.lastModifiedBy}
            </Typography>
          </Box>
          {vasData.status === 'Active' && (
            <Button
              startIcon={<ExternalLink size={18} />}
              onClick={() => navigate(`/?tab=audit&offer=${encodeURIComponent(vasData.boOfferName)}`)}
              sx={{
                ml: 'auto',
                color: '#222',
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '15px',
                p: 0,
                gap: 1,
                '&:hover': { bgcolor: 'transparent', color: '#4285f4' },
              }}
            >
              See audit log records
            </Button>
          )}
        </Box>

        {/* VAS Preview Content */}
        {prototypeVersion === 'A' && (
        <>
        {/* General Information */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, mb: 3 }}>
          <Paper
            elevation={0}
            sx={{
              px: 3,
              py: 4,
              border: '1px solid rgba(0, 0, 0, 0.2)',
              borderRadius: '4px',
              bgcolor: 'white',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
            }}
          >
            <Typography variant="h6" sx={{ mb: 4, fontWeight: 700, fontSize: '20px' }}>
              General Information
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  BO Offer Name
                </Typography>
                <Typography variant="body1">
                  {vasData.boOfferName}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Tenant
                </Typography>
                {(() => {
                  const t = tenants.find((x) => x.value === vasData.tenant);
                  if (!t) {
                    return <Typography variant="body1">{vasData.tenant}</Typography>;
                  }
                  return (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: 20, lineHeight: 1, flexShrink: 0 }}>{t.flag}</span>
                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <Typography sx={{ fontWeight: 600, fontSize: '14px', lineHeight: '18px', color: '#222' }}>
                          {t.id}
                        </Typography>
                        <Typography sx={{ fontWeight: 400, fontSize: '11px', lineHeight: '14px', color: '#222' }}>
                          {t.name}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })()}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  BO Internal Description
                </Typography>
                <Typography variant="body1">
                  {vasData.boDescription}
                </Typography>
              </Box>
            </Box>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              px: 3,
              py: 4,
              border: '1px solid rgba(0, 0, 0, 0.2)',
              borderRadius: '4px',
              bgcolor: 'white',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
            }}
          >
            <Typography variant="h6" sx={{ mb: 4, fontWeight: 700, fontSize: '20px' }}>
              Product Information
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Product Name
                </Typography>
                <Typography variant="body1">
                  {vasData.productName}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Category
                </Typography>
                <Chip
                  label={vasData.productCategory}
                  size="small"
                  sx={{
                    bgcolor: 'transparent',
                    border: '1px solid #666',
                    color: '#666',
                    fontWeight: 700,
                    fontSize: '12px',
                    height: '20px',
                    borderRadius: '2px',
                    '& .MuiChip-label': {
                      px: 1,
                    },
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Pricing Type
                </Typography>
                <Chip
                  label={vasData.pricingType}
                  size="small"
                  sx={{
                    bgcolor: 'transparent',
                    border: vasData.pricingType === 'External' ? '1px solid #7c3aed' : '1px solid #1976d2',
                    color: vasData.pricingType === 'External' ? '#7c3aed' : '#1976d2',
                    fontWeight: 700,
                    fontSize: '12px',
                    height: '20px',
                    borderRadius: '2px',
                    '& .MuiChip-label': {
                      px: 1,
                    },
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Description
                </Typography>
                <Typography variant="body1">
                  {vasData.productDescription}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Pricing & Plan Availability */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mb: 3,
            border: '1px solid #ccc',
            borderRadius: '4px',
            bgcolor: 'white',
            boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
          }}
        >
          <Typography variant="h6" sx={{ mb: 4, fontWeight: 700, fontSize: '20px' }}>
            Plan availability & pricing
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {/* Plans */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                Plans
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {Object.entries(vasData.planAvailability)
                  .filter(([, config]) => config.enabled)
                  .map(([planName]) => planName)
                  .join(', ')}
              </Typography>
            </Box>

            {/* Pricing Type */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                Pricing type
              </Typography>
              <Chip
                label={vasData.pricingType}
                size="small"
                sx={{
                  bgcolor: 'transparent',
                  border: vasData.pricingType === 'External' ? '1px solid #7c3aed' : '1px solid #1976d2',
                  color: vasData.pricingType === 'External' ? '#7c3aed' : '#1976d2',
                  fontWeight: 700,
                  fontSize: '12px',
                  height: '20px',
                  borderRadius: '2px',
                  '& .MuiChip-label': {
                    px: 1,
                  },
                }}
              />
            </Box>

            {/* Pricing */}
            {vasData.pricingType === 'External' ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Pricing
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  Markup: {vasData.markupValue}{vasData.markupType === 'percentage' ? '%' : '€'}
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Base price
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  €{vasData.basePrice || '0'}
                </Typography>
              </Box>
            )}

            {/* Plan-specific discounts */}
            {Object.entries(vasData.planAvailability)
              .filter(([, config]) => config.enabled && config.discountValue)
              .map(([planName, config]) => (
                <Box key={planName} sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                    {planName} discount
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {config.discountType === 'percentage' ? `${config.discountValue}%` : `€${config.discountValue}`}
                  </Typography>
                </Box>
              ))}
          </Box>
        </Paper>

        {/* Lifecycle & Notifications */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, mb: 3 }}>
          <Paper
            elevation={0}
            sx={{
              px: 3,
              py: 4,
              border: '1px solid rgba(0, 0, 0, 0.2)',
              borderRadius: '4px',
              bgcolor: 'white',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
            }}
          >
            <Typography variant="h6" sx={{ mb: 4, fontWeight: 700, fontSize: '20px' }}>
              Lifecycle
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Start Configuration
                </Typography>
                <Typography variant="body1">
                  {vasData.startType === 'immediate' ? 'Immediately' : 'Scheduled'}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                  Start Date
                </Typography>
                <Typography variant="body1">
                  {vasData.startDate}
                </Typography>
              </Box>
              {vasData.endDate && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                    End Date
                  </Typography>
                  <Typography variant="body1">
                    {vasData.endDate}
                  </Typography>
                </Box>
              )}
            </Box>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              px: 3,
              py: 4,
              border: '1px solid rgba(0, 0, 0, 0.2)',
              borderRadius: '4px',
              bgcolor: 'white',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
            }}
          >
            <Typography variant="h6" sx={{ mb: 4, fontWeight: 700, fontSize: '20px' }}>
              Notification Eligibility
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {vasData.notificationEligibility ? (
                vasData.notificationEligibility.map((notification, index) => (
                  <Box key={notification.name} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                        {notification.name}
                      </Typography>
                      <Chip
                        label={notification.enabled ? 'Enabled' : 'Disabled'}
                        size="small"
                        sx={{
                          bgcolor: 'transparent',
                          border: notification.enabled ? '1px solid #1f7635' : '1px solid #666',
                          color: notification.enabled ? '#1f7635' : '#666',
                          fontWeight: 700,
                          fontSize: '12px',
                          height: '20px',
                          borderRadius: '2px',
                          '& .MuiChip-label': {
                            px: 1,
                          },
                        }}
                      />
                    </Box>
                    {notification.enabled && (
                      <>
                        {notification.ruleLogic && (
                          <Box key="ruleLogic" sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                              Rule logic
                            </Typography>
                            <Typography variant="body1">
                              {notification.ruleLogic}
                            </Typography>
                          </Box>
                        )}
                        {notification.mccCodes && (
                          <Box key="mccCodes" sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                              MCC codes
                            </Typography>
                            <Typography variant="body1">
                              {notification.mccCodes}
                            </Typography>
                          </Box>
                        )}
                        {notification.merchants && (
                          <Box key="merchants" sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                              Merchants
                            </Typography>
                            <Typography variant="body1">
                              {notification.merchants}
                            </Typography>
                          </Box>
                        )}
                        {notification.minAmount && (
                          <Box key="minAmount" sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Typography variant="body2" sx={{ color: '#666', minWidth: '256px', fontWeight: 600 }}>
                              Min. amount
                            </Typography>
                            <Typography variant="body1">
                              {notification.minAmount}
                            </Typography>
                          </Box>
                        )}
                      </>
                    )}
                    {index < vasData.notificationEligibility.length - 1 && (
                      <Box sx={{ height: '8px' }} />
                    )}
                  </Box>
                ))
              ) : (
                <Typography variant="body2" sx={{ color: '#666', fontStyle: 'italic' }}>
                  No notification eligibility configured
                </Typography>
              )}
            </Box>
          </Paper>
        </Box>
        </>
        )}

        {prototypeVersion === 'B' && (
          <>
            {/* Section 1: Product (locked) */}
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 3,
                border: '1px solid #ccc',
                borderRadius: '4px',
                boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  1. Product
                </Typography>
                <Chip
                  label="Locked"
                  size="small"
                  sx={{ bgcolor: '#f7f7f7', color: '#666', fontWeight: 700, height: '22px', borderRadius: '2px' }}
                />
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                {(() => {
                  const t = tenants.find((x) => x.value === vasData.tenant);
                  return (
                    <TextField
                      label="Tenant"
                      value={t ? `${t.flag} ${t.id} — ${t.name}` : vasData.tenant}
                      disabled
                      fullWidth
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                  );
                })()}
                <TextField
                  label="Product"
                  value={vasData.productName}
                  disabled
                  fullWidth
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                <TextField
                  label="Category"
                  value={vasData.category}
                  disabled
                  fullWidth
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                <TextField
                  label="Pricing Type"
                  value={vasData.pricingType}
                  disabled
                  fullWidth
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Box>
            </Paper>

            {/* Section 2: Override Offer Presentation (editable) */}
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 3,
                border: '1px solid #ccc',
                borderRadius: '4px',
                boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                2. Override Offer Presentation
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                  label="BO Offer Name"
                  value={editedBoOfferName}
                  onChange={(e) => setEditedBoOfferName(e.target.value)}
                  fullWidth
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                <TextField
                  label="BO Internal Description"
                  value={editedBoDescription}
                  onChange={(e) => setEditedBoDescription(e.target.value)}
                  fullWidth
                  multiline
                  rows={3}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Box>
            </Paper>

            {/* Section 3: Pricing & Plan Availability (locked, read-only display) */}
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 3,
                border: '1px solid #ccc',
                borderRadius: '4px',
                boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  3. Pricing & Plan Availability
                </Typography>
                <Chip
                  label="Locked"
                  size="small"
                  sx={{ bgcolor: '#f7f7f7', color: '#666', fontWeight: 700, height: '22px', borderRadius: '2px' }}
                />
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: '180px 1fr', rowGap: 1.5, columnGap: 2, mb: 3 }}>
                <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>Pricing</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#222' }}>
                  {vasData.pricingType === 'External'
                    ? `Markup ${vasData.markupValue}${vasData.markupType === 'percentage' ? '%' : '€'}`
                    : `Base price: €${vasData.basePrice}`}
                </Typography>
              </Box>

              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: '#666', textTransform: 'uppercase', fontSize: '12px' }}>
                Per-plan details
              </Typography>
              <TableContainer sx={{ border: '1px solid #e0e0e0', borderRadius: 1 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#fafafa' }}>
                      <TableCell sx={{ fontWeight: 600, color: '#666' }}>Plan</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#666' }}>Discount</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#666' }} align="right">Final price</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {Object.entries(vasData.planAvailability)
                      .filter(([, p]) => p.enabled)
                      .map(([planName, plan]) => {
                        const base = parseFloat(vasData.basePrice || '0') || 0;
                        const discountVal = parseFloat(plan.discountValue || '0') || 0;
                        let finalPrice = base;
                        if (plan.discountType === 'percentage') {
                          finalPrice = base - (base * discountVal) / 100;
                        } else if (plan.discountType === 'fixed') {
                          finalPrice = base - discountVal;
                        }
                        const discountLabel =
                          plan.discountType === 'percentage'
                            ? `${plan.discountValue}% off`
                            : plan.discountType === 'fixed'
                              ? `€${plan.discountValue} off`
                              : 'No discount';
                        return (
                          <TableRow key={planName} sx={{ borderTop: '1px solid #f0f0f0' }}>
                            <TableCell sx={{ fontWeight: 600 }}>{planName}</TableCell>
                            <TableCell sx={{ color: plan.discountType === 'no-discount' ? '#999' : '#222' }}>
                              {discountLabel}
                            </TableCell>
                            <TableCell align="right" sx={{ fontWeight: 700 }}>
                              €{finalPrice.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>

            {/* Section 4: Notification Triggers (editable) */}
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 3,
                border: '1px solid #ccc',
                borderRadius: '4px',
                boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                4. Notification Triggers
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: editedNotificationEnabled ? 3 : 0 }}>
                <Switch
                  checked={editedNotificationEnabled}
                  onChange={(e) => setEditedNotificationEnabled(e.target.checked)}
                />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Single Purchase Notification
                </Typography>
              </Box>
              {editedNotificationEnabled && (
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 2, mb: 3, alignItems: 'start' }}>
                  <Box>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, fontSize: '13px' }}>
                      MCC codes <Typography component="span" sx={{ color: '#666', fontWeight: 400 }}>(comma-separated)</Typography>
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="5411, 5812"
                      value={editedNotificationMcc}
                      onChange={(e) => setEditedNotificationMcc(e.target.value)}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                  </Box>
                  <Box sx={{ pt: 3.5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ToggleButtonGroup
                      exclusive
                      size="small"
                      value={editedNotificationLogic}
                      onChange={(_, v) => v && setEditedNotificationLogic(v)}
                      sx={{
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                        '& .MuiToggleButton-root': {
                          border: 'none',
                          px: 2,
                          py: 0.5,
                          fontWeight: 700,
                          fontSize: '12px',
                          color: '#666',
                          textTransform: 'none',
                          '&.Mui-selected': {
                            bgcolor: '#4285f4',
                            color: 'white',
                            '&:hover': { bgcolor: '#3367d6' },
                          },
                          '&:hover': { bgcolor: '#f0f0f0' },
                        },
                      }}
                    >
                      <ToggleButton value="AND">AND</ToggleButton>
                      <ToggleButton value="OR">OR</ToggleButton>
                    </ToggleButtonGroup>
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, fontSize: '13px' }}>
                      Merchant names <Typography component="span" sx={{ color: '#666', fontWeight: 400 }}>(comma-separated)</Typography>
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Supermarket, Restaurant"
                      value={editedNotificationMerchants}
                      onChange={(e) => setEditedNotificationMerchants(e.target.value)}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                  </Box>
                  <Box sx={{ gridColumn: '1 / 2' }}>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, fontSize: '13px' }}>
                      Min. transaction amount
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      value={editedNotificationMinAmount}
                      onChange={(e) => setEditedNotificationMinAmount(e.target.value)}
                      InputProps={{ startAdornment: <Typography sx={{ mr: 1, color: '#666' }}>€</Typography> }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                  </Box>
                </Box>
              )}
            </Paper>

            {/* Section 5: Schedule (editable end date) */}
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 3,
                border: '1px solid #ccc',
                borderRadius: '4px',
                boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                5. Schedule
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '180px 1fr', rowGap: 2.5, columnGap: 2, alignItems: 'center' }}>
                <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>Start date</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#222' }}>
                  {vasData.startDate || '—'}
                </Typography>
                <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>End date</Typography>
                <TextField
                  type="date"
                  value={editedEndDate}
                  onChange={(e) => setEditedEndDate(e.target.value)}
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: new Date().toISOString().split('T')[0] }}
                  sx={{ maxWidth: 240, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Box>
            </Paper>

            {/* Save bar */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
              <Button
                variant="outlined"
                onClick={() => {
                  setEditedBoOfferName(vasData.boOfferName);
                  setEditedBoDescription(vasData.boDescription);
                  setEditedEndDate(vasData.endDate || '');
                  const n = vasData.notificationEligibility[0];
                  setEditedNotificationEnabled(!!n?.enabled);
                  setEditedNotificationMcc(n?.mccCodes || '');
                  setEditedNotificationMerchants(n?.merchants || '');
                  setEditedNotificationMinAmount((n?.minAmount || '').replace(/[^0-9.]/g, ''));
                  setEditedNotificationLogic(n?.ruleLogic?.toUpperCase().startsWith('AND') ? 'AND' : 'OR');
                }}
                sx={{
                  textTransform: 'none',
                  px: 3,
                  borderRadius: '4px',
                  fontWeight: 700,
                  height: '40px',
                  borderWidth: '2px',
                  borderColor: '#666',
                  color: '#666',
                  '&:hover': { borderWidth: '2px', borderColor: '#666', bgcolor: '#f7f7f7' },
                }}
              >
                Discard changes
              </Button>
              <Button
                variant="contained"
                onClick={() => {
                  setVasData({
                    ...vasData,
                    boOfferName: editedBoOfferName,
                    boDescription: editedBoDescription,
                    endDate: editedEndDate,
                    notificationEligibility: [
                      {
                        name: 'Single Purchase Notification',
                        enabled: editedNotificationEnabled,
                        ruleLogic: `${editedNotificationLogic} — ${editedNotificationLogic === 'AND' ? 'all rules match' : 'any rule matches'}`,
                        mccCodes: editedNotificationMcc,
                        merchants: editedNotificationMerchants,
                        minAmount: editedNotificationMinAmount ? `€${editedNotificationMinAmount}` : '',
                      },
                    ],
                  });
                }}
                sx={{
                  bgcolor: '#4285f4',
                  textTransform: 'none',
                  px: 4,
                  borderRadius: '4px',
                  fontWeight: 700,
                  height: '40px',
                  boxShadow: 'none',
                  '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
                }}
              >
                Save changes
              </Button>
            </Box>
          </>
        )}
      </Box>

      {/* Edit BO Metadata Drawer */}
      <Drawer
        anchor="right"
        open={metadataDrawerOpen}
        onClose={() => setMetadataDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: '500px',
            boxShadow: '-4px 0 8px rgba(0,0,0,0.1)',
          },
        }}
      >
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <Box
            sx={{
              p: 3,
              borderBottom: '1px solid #e0e0e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '18px' }}>
              Edit BO Metadata
            </Typography>
            <IconButton
              onClick={() => setMetadataDrawerOpen(false)}
              sx={{
                width: '32px',
                height: '32px',
                color: '#666',
                '&:hover': { bgcolor: '#f5f5f5' },
              }}
            >
              <X size={20} />
            </IconButton>
          </Box>

          {/* Content */}
          <Box sx={{ flex: 1, overflowY: 'auto', p: 3 }}>
            <Typography variant="body2" sx={{ mb: 3, color: '#666', fontSize: '13px' }}>
              Edit the back office metadata for this VAS offer. These fields are for internal use only.
            </Typography>

            {/* BO Offer Name */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                BO Offer name *
              </Typography>
              <TextField
                value={editedBoOfferName}
                onChange={(e) => setEditedBoOfferName(e.target.value)}
                fullWidth
                placeholder="Enter BO offer name"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  },
                }}
              />
            </Box>

            {/* BO Internal Description */}
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                BO Internal Description *
              </Typography>
              <TextField
                value={editedBoDescription}
                onChange={(e) => setEditedBoDescription(e.target.value)}
                fullWidth
                multiline
                rows={4}
                placeholder="Enter internal description for back office use"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  },
                }}
              />
            </Box>
          </Box>

          {/* Footer */}
          <Box sx={{ p: 3, borderTop: '1px solid #e0e0e0', display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              onClick={() => {
                setEditedBoOfferName(vasData.boOfferName);
                setEditedBoDescription(vasData.boDescription);
                setMetadataDrawerOpen(false);
              }}
              sx={{
                flex: 1,
                textTransform: 'none',
                borderRadius: '4px',
                fontWeight: 700,
                height: '40px',
                borderWidth: '2px',
                borderColor: '#666',
                color: '#666',
                bgcolor: 'white',
                '&:hover': {
                  borderWidth: '2px',
                  borderColor: '#666',
                  bgcolor: '#f7f7f7',
                },
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                setVasData({
                  ...vasData,
                  boOfferName: editedBoOfferName,
                  boDescription: editedBoDescription,
                });
                setMetadataDrawerOpen(false);
              }}
              sx={{
                flex: 1,
                bgcolor: '#4285f4',
                textTransform: 'none',
                fontWeight: 700,
                height: '40px',
                borderRadius: '4px',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
              }}
            >
              Save Changes
            </Button>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}
