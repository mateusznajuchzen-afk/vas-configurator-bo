import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  FormGroup,
  Alert,
  Chip,
  Divider,
  Switch,
  InputAdornment,
  Paper,
  IconButton,
  Drawer,
  Autocomplete,
  Tooltip,
  Fab,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { ArrowLeft, Check, ChevronRight, ChevronLeft, X, ShoppingBag, Plane, Gift, DollarSign, Gem, Shield, Sparkles } from 'lucide-react';
import { tenants, filterTenantsByQuery } from '../data/tenants';

interface NotificationConfig {
  mccValues: string[];
  merchantNames: string[];
  minTransactionAmount: string;
  logicOperator: 'OR' | 'AND';
}

interface VASFormData {
  // Product
  productId: string;
  productName: string;
  productCategory: string;
  productDescription: string;
  pricingType: 'Internal' | 'External';
  tenant: string;

  // Presentation
  overrideName: string;
  overrideDescription: string;

  // Lifecycle
  startType: 'immediate' | 'scheduled';
  startDate: string;
  hasEndDate: boolean;
  endDate: string;

  // Pricing & Plan Availability (combined)
  externalMarkupType: 'percentage' | 'fixed';
  externalMarkupValue: string;
  basePrice: string;
  planAvailability: Record<string, {
    enabled: boolean;
    discountType: 'no-discount' | 'percentage' | 'fixed';
    discountValue: string;
  }>;

  // Notification triggers
  planUpsellNotification: boolean;
  singlePurchaseNotification: boolean;
  planUpsellConfig: NotificationConfig;
  singlePurchaseConfig: NotificationConfig;
}

const mockProducts = [
  { id: '1', name: 'Travel Insurance Premium', category: 'Travel', description: 'Comprehensive travel coverage', pricingType: 'External', baseCost: 15 },
  { id: '2', name: 'Shopping Cashback', category: 'Shopping', description: 'Get cashback on purchases', pricingType: 'Internal', baseCost: 0 },
  { id: '3', name: 'Airport Lounge Access', category: 'Travel', description: 'Access to airport lounges worldwide', pricingType: 'External', baseCost: 25 },
];

const getProductIcon = (productName: string) => {
  const name = productName.toLowerCase();
  if (name.includes('insurance')) {
    return { icon: Shield, color: '#22c55e', bgColor: '#dcfce7' };
  } else if (name.includes('cashback')) {
    return { icon: DollarSign, color: '#3b82f6', bgColor: '#dbeafe' };
  } else if (name.includes('lounge') || name.includes('airport')) {
    return { icon: Plane, color: '#a855f7', bgColor: '#f3e8ff' };
  } else if (name.includes('shopping') || name.includes('package')) {
    return { icon: ShoppingBag, color: '#f97316', bgColor: '#ffedd5' };
  } else if (name.includes('rewards') || name.includes('reward')) {
    return { icon: Gift, color: '#ec4899', bgColor: '#fce7f3' };
  } else if (name.includes('travel')) {
    return { icon: Plane, color: '#8b5cf6', bgColor: '#ede9fe' };
  }
  return { icon: ShoppingBag, color: '#6b7280', bgColor: '#f3f4f6' };
};

const individualPlans = ['Free', 'Gold', 'Pro', 'Platinum', 'Individual Custom'];
const businessPlans = ['Smart', 'Enterprise', 'Business Custom'];

const mccDescriptions: Record<string, string> = {
  '4511': 'Airlines, Air Carriers',
  '3000': 'Airlines',
  '4722': 'Travel Agencies and Tour Operators',
  '5411': 'Grocery Stores, Supermarkets',
  '5812': 'Eating Places, Restaurants',
  '5999': 'Miscellaneous and Specialty Retail Stores',
  '5732': 'Electronics Stores',
  '5541': 'Service Stations (with or without ancillary services)',
  '5311': 'Department Stores',
  '5912': 'Drug Stores, Pharmacies',
  '5200': 'Home Supply Warehouse Stores',
  '5691': 'Men\'s and Women\'s Clothing Stores',
  '7011': 'Hotels, Motels, Resorts',
  '4814': 'Telecommunication Services',
  '5968': 'Direct Marketing - Continuity/Subscription Merchants',
};

const merchantSuggestions = [
  'Amazon',
  'Walmart',
  'Target',
  'eBay',
  'Best Buy',
  'Home Depot',
  'Costco',
  'Uber',
  'Uber Eats',
  'DoorDash',
  'Airbnb',
  'Booking.com',
  'Expedia',
  'Hotels.com',
  'McDonald\'s',
  'Starbucks',
  'Subway',
  'Apple Store',
  'Google Play',
  'Netflix',
  'Spotify',
  'Delta Airlines',
  'American Airlines',
  'United Airlines',
];


const customSwitchStyles = {
  width: 34,
  height: 22,
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: '4px',
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(12px)',
      '& + .MuiSwitch-track': {
        backgroundColor: 'white',
        border: '2px solid #222',
        opacity: 1,
      },
      '& .MuiSwitch-thumb': {
        backgroundColor: '#222',
        border: '2px solid #222',
      },
    },
    '&.Mui-focusVisible': {
      '& + .MuiSwitch-track': {
        boxShadow: '0px 0px 0px 1px #4285f4',
      },
    },
    '&:hover': {
      backgroundColor: 'transparent',
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 14,
    height: 14,
    backgroundColor: 'white',
    border: '2px solid #222',
    boxShadow: 'none',
  },
  '& .MuiSwitch-track': {
    borderRadius: 100,
    backgroundColor: 'white',
    border: '2px solid #222',
    opacity: 1,
    boxSizing: 'border-box',
  },
};

const customCheckboxStyles = {
  padding: '4px',
  color: '#222',
  '&:hover': {
    bgcolor: 'transparent',
  },
  '&.Mui-focusVisible': {
    outline: '1px solid #4285f4',
    outlineOffset: '1px',
  },
  '& .MuiSvgIcon-root': {
    width: 20,
    height: 20,
  },
};

const customRadioStyles = {
  padding: '4px',
  color: '#222',
  '&:hover': {
    bgcolor: 'transparent',
  },
  '&.Mui-focusVisible': {
    outline: '1px solid #4285f4',
    outlineOffset: '1px',
  },
  '& .MuiSvgIcon-root': {
    width: 20,
    height: 20,
  },
};

const CheckboxUncheckedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="1" y="1" width="18" height="18" rx="3" fill="white" stroke="#222" strokeWidth="2"/>
  </svg>
);

const CheckboxCheckedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="1" y="1" width="18" height="18" rx="3" fill="#222" stroke="#222" strokeWidth="2"/>
    <path d="M5 10L8.5 13.5L15 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const RadioUncheckedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="10" fill="#222"/>
    <circle cx="10" cy="10" r="8" fill="white"/>
  </svg>
);

const RadioCheckedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="10" fill="#222"/>
    <circle cx="10" cy="10" r="8" fill="white"/>
    <circle cx="10" cy="10" r="4" fill="#222"/>
  </svg>
);

const EXAMPLE_VAS_DATA: VASFormData = {
  productId: '1',
  productName: 'Travel Insurance Premium',
  productCategory: 'Travel',
  productDescription: 'Comprehensive travel coverage',
  pricingType: 'External',
  tenant: 'Lithuania',
  overrideName: 'Premium Travel Protection',
  overrideDescription: 'Comprehensive travel insurance with worldwide coverage including medical emergencies, trip cancellations, and lost baggage protection',
  startType: 'scheduled',
  startDate: '2026-06-01',
  hasEndDate: true,
  endDate: '2026-12-31',
  externalMarkupType: 'percentage',
  externalMarkupValue: '12',
  basePrice: '10.00',
  planAvailability: {
    Free: { enabled: false, discountType: 'no-discount', discountValue: '' },
    Gold: { enabled: true, discountType: 'percentage', discountValue: '5' },
    Pro: { enabled: true, discountType: 'no-discount', discountValue: '' },
    Platinum: { enabled: true, discountType: 'no-discount', discountValue: '' },
    'Individual Custom': { enabled: false, discountType: 'no-discount', discountValue: '' },
    Smart: { enabled: false, discountType: 'no-discount', discountValue: '' },
    Enterprise: { enabled: false, discountType: 'no-discount', discountValue: '' },
    'Business Custom': { enabled: false, discountType: 'no-discount', discountValue: '' },
  },
  planUpsellNotification: true,
  singlePurchaseNotification: true,
  planUpsellConfig: {
    mccValues: ['4511', '3000', '4722'],
    merchantNames: ['Airline Services', 'Hotel Booking'],
    minTransactionAmount: '100',
    logicOperator: 'OR',
  },
  singlePurchaseConfig: {
    mccValues: ['5411', '5812'],
    merchantNames: ['Supermarket', 'Restaurant'],
    minTransactionAmount: '50',
    logicOperator: 'AND',
  },
};

export default function VASCreatorPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [viewMode, setViewMode] = useState<'form' | 'schedule-summary' | 'activate-summary' | 'confirm-summary'>('form');
  const [pricingPreviewOpen, setPricingPreviewOpen] = useState(false);
  const [previewBasePrice, setPreviewBasePrice] = useState('100');
  const [formData, setFormData] = useState<VASFormData>({
    productId: '',
    productName: '',
    productCategory: '',
    productDescription: '',
    pricingType: 'External',
    tenant: '',
    overrideName: '',
    overrideDescription: '',
    startType: 'scheduled',
    startDate: '',
    hasEndDate: false,
    endDate: '',
    externalMarkupType: 'percentage',
    externalMarkupValue: '',
    basePrice: '',
    planAvailability: {
      Free: { enabled: false, discountType: 'no-discount', discountValue: '' },
      Gold: { enabled: false, discountType: 'no-discount', discountValue: '' },
      Pro: { enabled: false, discountType: 'no-discount', discountValue: '' },
      Platinum: { enabled: false, discountType: 'no-discount', discountValue: '' },
      'Individual Custom': { enabled: false, discountType: 'no-discount', discountValue: '' },
      Smart: { enabled: false, discountType: 'no-discount', discountValue: '' },
      Enterprise: { enabled: false, discountType: 'no-discount', discountValue: '' },
      'Business Custom': { enabled: false, discountType: 'no-discount', discountValue: '' },
    },
    planUpsellNotification: false,
    singlePurchaseNotification: false,
    planUpsellConfig: {
      mccValues: [],
      merchantNames: [],
      minTransactionAmount: '',
      logicOperator: 'OR',
    },
    singlePurchaseConfig: {
      mccValues: [],
      merchantNames: [],
      minTransactionAmount: '',
      logicOperator: 'OR',
    },
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPlanForPreview, setSelectedPlanForPreview] = useState<string | null>(null);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState(false);
  const [selectedNotificationType, setSelectedNotificationType] = useState<'planUpsell' | 'singlePurchase' | null>(null);
  const [notificationMode, setNotificationMode] = useState<'drawer' | 'accordion'>('accordion');
  const [scheduledStartDate, setScheduledStartDate] = useState('');
  const [endDateEnabled, setEndDateEnabled] = useState(false);
  const [scheduledEndDate, setScheduledEndDate] = useState('');
  const [planUpsellExpanded, setPlanUpsellExpanded] = useState(true);
  const [singlePurchaseExpanded, setSinglePurchaseExpanded] = useState(true);
  const [pricingDetailsExpanded, setPricingDetailsExpanded] = useState(true);
  const [mccInputPlanUpsell, setMccInputPlanUpsell] = useState('');
  const [mccInputSinglePurchase, setMccInputSinglePurchase] = useState('');
  const [mccInputDrawer, setMccInputDrawer] = useState('');
  const [prototypeVersion, setPrototypeVersion] = useState<'A' | 'B'>('B');
  const [startMode, setStartMode] = useState<'now' | 'scheduled'>('now');

  // Load existing VAS data when in edit mode
  useEffect(() => {
    if (isEditMode && id) {
      // In a real application, this would fetch data from an API
      // For now, we'll use mock data similar to the detail page
      const mockVASData = {
        id: 'VAS-2026-001',
        productId: '1',
        productName: 'Premium Shopping Package',
        productCategory: 'Shopping',
        productDescription: 'Comprehensive shopping benefits with cashback and exclusive deals',
        pricingType: 'Internal' as 'Internal' | 'External',
        tenant: 'Lithuania',
        overrideName: 'BO Premium Shop PKG',
        overrideDescription: 'Internal offer description for back office management',
        startType: 'scheduled' as 'immediate' | 'scheduled',
        startDate: '2026-04-15',
        hasEndDate: true,
        endDate: '2026-12-31',
        externalMarkupType: 'percentage' as 'percentage' | 'fixed',
        externalMarkupValue: '12',
        basePrice: '10.00',
        planAvailability: {
          Free: { enabled: false, discountType: 'no-discount' as const, discountValue: '' },
          Gold: { enabled: true, discountType: 'percentage' as const, discountValue: '5' },
          Pro: { enabled: true, discountType: 'no-discount' as const, discountValue: '' },
          Platinum: { enabled: true, discountType: 'percentage' as const, discountValue: '10' },
          'Individual Custom': { enabled: false, discountType: 'no-discount' as const, discountValue: '' },
          Smart: { enabled: false, discountType: 'no-discount' as const, discountValue: '' },
          Enterprise: { enabled: false, discountType: 'no-discount' as const, discountValue: '' },
          'Business Custom': { enabled: false, discountType: 'no-discount' as const, discountValue: '' },
        },
        planUpsellNotification: true,
        singlePurchaseNotification: true,
        planUpsellConfig: {
          mccValues: ['4511', '3000', '4722'],
          merchantNames: ['Airline Services', 'Hotel Booking'],
          minTransactionAmount: '100',
          logicOperator: 'OR' as 'OR' | 'AND',
        },
        singlePurchaseConfig: {
          mccValues: ['5411', '5812'],
          merchantNames: ['Supermarket', 'Restaurant'],
          minTransactionAmount: '50',
          logicOperator: 'AND' as 'OR' | 'AND',
        },
      };

      setFormData(mockVASData);
    }
  }, [isEditMode, id]);

  const handleProductSelect = (productId: string) => {
    const product = mockProducts.find(p => p.id === productId);
    if (product) {
      setFormData({
        ...formData,
        productId: product.id,
        productName: product.name,
        productCategory: product.category,
        productDescription: product.description,
        pricingType: product.pricingType as 'Internal' | 'External',
        overrideName: product.name,
        overrideDescription: product.description,
      });
    }
  };

  const calculateFinalPrice = (basePrice: string, discountType: string, discountValue: string): string => {
    const base = parseFloat(basePrice) || 0;
    const discount = parseFloat(discountValue) || 0;

    if (discountType === 'percentage') {
      return (base - (base * discount / 100)).toFixed(2);
    } else if (discountType === 'fixed') {
      return Math.max(0, base - discount).toFixed(2);
    }
    return base.toFixed(2);
  };

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    if (!formData.tenant) newErrors.push('Tenant is required');
    if (!formData.productId) newErrors.push('Product is required');
    if (!formData.overrideName) newErrors.push('Name is required');

    const enabledPlans = Object.entries(formData.planAvailability).filter(([_, plan]) => plan.enabled);
    if (enabledPlans.length === 0) {
      newErrors.push('At least one plan must be enabled');
    }

    if (formData.pricingType === 'External' && !formData.externalMarkupValue) {
      newErrors.push('Markup value is required');
    }

    if (formData.pricingType === 'Internal' && !formData.basePrice) {
      newErrors.push('Base price is required');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Submitting VAS:', formData);
      navigate('/');
    }
  };

  const handleScheduleStart = () => {
    if (validateForm()) {
      setViewMode('schedule-summary');
      window.scrollTo(0, 0);
    }
  };

  const handleActivateNow = () => {
    if (validateForm()) {
      setViewMode('activate-summary');
      window.scrollTo(0, 0);
    }
  };

  const handleSaveDraft = () => {
    console.log('Saving as draft:', formData);
    navigate('/');
  };

  const handleConfirm = () => {
    if (!validateForm()) return;
    if (startMode === 'scheduled' && !scheduledStartDate) {
      setErrors(['Start date is required']);
      window.scrollTo(0, 0);
      return;
    }
    if (endDateEnabled) {
      if (!scheduledEndDate) {
        setErrors(['End date is required']);
        window.scrollTo(0, 0);
        return;
      }
      if (startMode === 'scheduled' && scheduledEndDate < scheduledStartDate) {
        setErrors(['End date must be on or after the start date']);
        window.scrollTo(0, 0);
        return;
      }
      if (startMode === 'now' && scheduledEndDate < new Date().toISOString().split('T')[0]) {
        setErrors(['End date cannot be in the past']);
        window.scrollTo(0, 0);
        return;
      }
    }
    setViewMode('confirm-summary');
    window.scrollTo(0, 0);
  };

  const handleConfirmFinal = () => {
    console.log('Confirming offer (variant B):', {
      ...formData,
      startMode,
      scheduledStartDate: startMode === 'scheduled' ? scheduledStartDate : null,
      scheduledEndDate: endDateEnabled ? scheduledEndDate : null,
    });
    navigate('/');
  };

  const handleConfirmSchedule = () => {
    console.log('Confirming scheduled start:', { ...formData, scheduledStartDate });
    navigate('/');
  };

  const handleConfirmActivate = () => {
    console.log('Confirming immediate activation:', formData);
    navigate('/');
  };

  const handleBackToEditing = () => {
    setViewMode('form');
    window.scrollTo(0, 0);
  };

  // Render summary views
  if (viewMode === 'schedule-summary' || viewMode === 'activate-summary' || viewMode === 'confirm-summary') {
    const enabledPlans = Object.entries(formData.planAvailability).filter(([_, plan]) => plan.enabled);
    const enabledNotifications = [];
    if (formData.planUpsellNotification) enabledNotifications.push('Plan Upsell Notification');
    if (formData.singlePurchaseNotification) enabledNotifications.push('Single Purchase Notification');

    const validationItems = [
      { label: 'Tenant selected', valid: !!formData.tenant },
      { label: 'VAS Product selected', valid: !!formData.productId },
      { label: 'BO Offer name set', valid: !!formData.overrideName },
      { label: 'Plan availability set', valid: enabledPlans.length > 0 },
      { label: 'Pricing configured', valid: !!formData.externalMarkupValue },
    ];

    return (
      <Box sx={{ bgcolor: 'white', minHeight: '100vh', maxWidth: 1920, margin: '0 auto' }}>
        <Box sx={{ p: 8, maxWidth: 800, margin: '0 auto' }}>
          {/* Header */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 4,
              bgcolor: '#222',
              color: 'white',
              borderRadius: '4px',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: '2px solid white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={18} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ opacity: 0.9, display: 'block' }}>
                  {viewMode === 'confirm-summary' ? 'REVIEW AND CONFIRM' : 'LIFECYCLE ACTION'}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {viewMode === 'confirm-summary'
                    ? (startMode === 'scheduled' ? 'Schedule start' : 'Start now')
                    : viewMode === 'schedule-summary' ? 'Schedule start' : 'Activate now'}
                </Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.9, ml: 5 }}>
              {viewMode === 'confirm-summary'
                ? (startMode === 'scheduled' ? 'Draft → Scheduled' : 'Draft → Active')
                : viewMode === 'schedule-summary' ? 'Draft → Scheduled' : 'Draft → Active'}
            </Typography>
          </Paper>

          {/* Offer Summary */}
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
            <Typography className="text-[20px] text-[#000000]" variant="subtitle2" sx={{ fontWeight: 700, mb: 3, color: '#999', textTransform: 'uppercase' }}>
              Offer Summary
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 2, rowGap: 2 }}>
              <Typography className="text-[12px]" variant="body2" sx={{ color: '#666' }}>Offer ID</Typography>
              <Typography className="text-[16px]" variant="body2" sx={{ fontWeight: 600 }}>[will be assigned]</Typography>

              <Typography className="text-[12px]" variant="body2" sx={{ color: '#666' }}>BO Offer name</Typography>
              <Typography className="text-[16px]" variant="body2" sx={{ fontWeight: 600 }}>{formData.overrideName}</Typography>

              <Typography className="text-[12px]" variant="body2" sx={{ color: '#666' }}>VAS Product</Typography>
              <Typography className="text-[16px]" variant="body2" sx={{ fontWeight: 600 }}>{formData.productName}</Typography>

              <Typography className="text-[15px] text-[12px]" variant="body2" sx={{ color: '#666' }}>Tenant(s)</Typography>
              <Typography className="text-[16px]" variant="body2" sx={{ fontWeight: 600 }}>
                {tenants.find(t => t.value === formData.tenant)?.label || formData.tenant}
              </Typography>

              <Typography className="text-[12px]" variant="body2" sx={{ color: '#666' }}>Pricing type</Typography>
              <Chip
                label={formData.pricingType}
                size="small"
                sx={{
                  bgcolor: '#e3f2fd',
                  color: '#1976d2',
                  fontWeight: 600,
                  width: 'fit-content',
                  height: '24px',
                }}
              />

              <Typography className="text-[12px]" variant="body2" sx={{ color: '#666' }}>Pricing & plans availability</Typography>
              <Box>
                <Typography className="text-[16px]" variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  {formData.pricingType === 'External'
                    ? `Markup ${formData.externalMarkupValue}${formData.externalMarkupType === 'percentage' ? '%' : '€'}`
                    : `Base price: €${formData.basePrice}`
                  }
                </Typography>
                {formData.pricingType === 'External' && enabledPlans.length > 0 && (
                  <Box>
                    {pricingDetailsExpanded && (
                      <Box sx={{ pl: 2, bgcolor: '#f7f7f7', p: 1.5, borderRadius: '4px' }}>
                        {enabledPlans.map(([planName, plan]) => {
                          const displayName = planName.includes('Custom') ? 'Custom' : planName;
                          return (
                            <Typography key={planName} variant="body2" sx={{ fontSize: '13px', color: '#666', mb: 0.5 }}>
                              <strong>{displayName}:</strong>{' '}
                              {plan.discountType === 'percentage'
                                ? `${plan.discountValue}% discount`
                                : plan.discountType === 'fixed'
                                ? `€${plan.discountValue} discount`
                                : 'No discount'
                              }
                            </Typography>
                          );
                        })}
                      </Box>
                    )}
                  </Box>
                )}
                {formData.pricingType === 'Internal' && enabledPlans.length > 0 && (
                  <Box>
                    {pricingDetailsExpanded && (
                      <Box sx={{ pl: 2, bgcolor: '#f7f7f7', p: 1.5, borderRadius: '4px' }}>
                        {enabledPlans.map(([planName, plan]) => {
                          const displayName = planName.includes('Custom') ? 'Custom' : planName;
                          const finalPrice = calculateFinalPrice(formData.basePrice, plan.discountType, plan.discountValue);
                          return (
                            <Typography key={planName} variant="body2" sx={{ fontSize: '13px', color: '#666', mb: 0.5 }}>
                              <strong>{displayName}:</strong> €{finalPrice}
                              {plan.discountType !== 'no-discount' && (
                                <span style={{ color: '#999', marginLeft: '4px' }}>
                                  ({plan.discountType === 'percentage'
                                    ? `${plan.discountValue}% discount`
                                    : `€${plan.discountValue} discount`
                                  })
                                </span>
                              )}
                            </Typography>
                          );
                        })}
                      </Box>
                    )}
                  </Box>
                )}
              </Box>

              <Typography className="text-[12px]" variant="body2" sx={{ color: '#666' }}>Notifications</Typography>
              <Box>
                {enabledNotifications.length > 0 ? (
                  <>
                    {formData.planUpsellNotification && (
                      <Box sx={{ mb: 1.5, display: 'none' }}>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            p: 0.5,
                            mb: 1,
                          }}
                        >
                          <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 600 }}>
                            Plan Upsell Notification
                          </Typography>
                        </Box>
                        {planUpsellExpanded && (formData.planUpsellConfig.mccValues.length > 0 || formData.planUpsellConfig.merchantNames.length > 0) && (
                          <Box sx={{ pl: 2, bgcolor: '#f7f7f7', p: 1.5, borderRadius: '4px' }}>
                            {formData.planUpsellConfig.mccValues.length > 0 && (
                              <Typography variant="body2" sx={{ fontSize: '13px', color: '#666', mb: 0.5 }}>
                                <strong>MCC codes:</strong> {formData.planUpsellConfig.mccValues.join(', ')}
                              </Typography>
                            )}
                            {formData.planUpsellConfig.merchantNames.length > 0 && (
                              <Typography variant="body2" sx={{ fontSize: '13px', color: '#666', mb: 0.5 }}>
                                <strong>Merchants:</strong> {formData.planUpsellConfig.merchantNames.join(', ')}
                              </Typography>
                            )}
                            <Typography variant="body2" sx={{ fontSize: '13px', color: '#666' }}>
                              <strong>Min amount:</strong> €{formData.planUpsellConfig.minTransactionAmount}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    )}
                    {formData.singlePurchaseNotification && (
                      <Box>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            p: 0.5,
                            mb: 1,
                          }}
                        >
                          <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 600 }}>
                            Single Purchase Notification
                          </Typography>
                        </Box>
                        {singlePurchaseExpanded && (formData.singlePurchaseConfig.mccValues.length > 0 || formData.singlePurchaseConfig.merchantNames.length > 0) && (
                          <Box sx={{ pl: 2, bgcolor: '#f7f7f7', p: 1.5, borderRadius: '4px' }}>
                            {formData.singlePurchaseConfig.mccValues.length > 0 && (
                              <Typography variant="body2" sx={{ fontSize: '13px', color: '#666', mb: 0.5 }}>
                                <strong>MCC codes:</strong> {formData.singlePurchaseConfig.mccValues.join(', ')}
                              </Typography>
                            )}
                            {formData.singlePurchaseConfig.merchantNames.length > 0 && (
                              <Typography variant="body2" sx={{ fontSize: '13px', color: '#666', mb: 0.5 }}>
                                <strong>Merchants:</strong> {formData.singlePurchaseConfig.merchantNames.join(', ')}
                              </Typography>
                            )}
                            <Typography variant="body2" sx={{ fontSize: '13px', color: '#666' }}>
                              <strong>Min amount:</strong> €{formData.singlePurchaseConfig.minTransactionAmount}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    )}
                  </>
                ) : (
                  <Typography className="text-[16px]" variant="body2" sx={{ fontWeight: 600 }}>
                    None
                  </Typography>
                )}
              </Box>
            </Box>
          </Paper>

          {/* Schedule Details (shown for both schedule and activate-now flows) */}
          {viewMode === 'confirm-summary' && (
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
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 3, color: '#999', textTransform: 'uppercase' }}>
                Schedule Details
              </Typography>

              <Box sx={{ display: 'grid', gridTemplateColumns: '180px 1fr', rowGap: 1.5, columnGap: 2 }}>
                <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                  Start
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#222' }}>
                  {startMode === 'scheduled' ? scheduledStartDate || '—' : 'Immediately on confirm'}
                </Typography>

                <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                  End
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#222' }}>
                  {endDateEnabled ? scheduledEndDate || '—' : 'No end date'}
                </Typography>
              </Box>
            </Paper>
          )}

          {(viewMode === 'schedule-summary' || viewMode === 'activate-summary') && (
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
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 3, color: '#999', textTransform: 'uppercase' }}>
                Schedule Details
              </Typography>

              {viewMode === 'schedule-summary' && (
                <>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      Start date *
                    </Typography>
                    <TextField
                      type="date"
                      value={scheduledStartDate}
                      onChange={(e) => setScheduledStartDate(e.target.value)}
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                    />
                  </Box>

                  {!scheduledStartDate && (
                    <Typography variant="caption" sx={{ color: '#d32f2f', display: 'block', mt: 1 }}>
                      Start date is required
                    </Typography>
                  )}
                </>
              )}

              <Box sx={{ mt: viewMode === 'schedule-summary' ? 3 : 0 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={endDateEnabled}
                      onChange={(e) => {
                        setEndDateEnabled(e.target.checked);
                        if (!e.target.checked) setScheduledEndDate('');
                      }}
                      sx={customSwitchStyles}
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Set end date
                    </Typography>
                  }
                  sx={{ ml: 0, gap: 1 }}
                />

                {endDateEnabled && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      End date *
                    </Typography>
                    <TextField
                      type="date"
                      value={scheduledEndDate}
                      onChange={(e) => setScheduledEndDate(e.target.value)}
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: scheduledStartDate || new Date().toISOString().split('T')[0] }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                    />
                    {!scheduledEndDate && (
                      <Typography variant="caption" sx={{ color: '#d32f2f', display: 'block', mt: 1 }}>
                        End date is required
                      </Typography>
                    )}
                    {scheduledEndDate && scheduledStartDate && scheduledEndDate < scheduledStartDate && (
                      <Typography variant="caption" sx={{ color: '#d32f2f', display: 'block', mt: 1 }}>
                        End date must be on or after the start date
                      </Typography>
                    )}
                    {scheduledEndDate && !scheduledStartDate && scheduledEndDate < new Date().toISOString().split('T')[0] && (
                      <Typography variant="caption" sx={{ color: '#d32f2f', display: 'block', mt: 1 }}>
                        End date cannot be in the past
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>
            </Paper>
          )}

          {/* Business Impact */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 4,
              border: '1px solid #ccc',
              borderRadius: '4px',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 3, color: '#999', textTransform: 'uppercase' }}>
              Business Impact
            </Typography>

            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              What will happen:
            </Typography>

            <Box component="ul" sx={{ pl: 3, m: 0, '& li': { mb: 1 } }}>
              {viewMode === 'schedule-summary' ? (
                <>
                  <li key="scheduled-status">
                    <Typography variant="body2">
                      Offer will become <strong>Scheduled</strong>
                    </Typography>
                  </li>
                  <li key="active-on-date">
                    <Typography variant="body2">
                      Offer will become Active on the selected start date if guardails pass
                    </Typography>
                  </li>
                  <li key="not-visible">
                    <Typography variant="body2">
                      Offer will not be visible to customers before the start date
                    </Typography>
                  </li>
                  <li key="audited">
                    <Typography variant="body2">
                      Action will be audited
                    </Typography>
                  </li>
                </>
              ) : (
                <>
                  <li key="active-status">
                    <Typography variant="body2">
                      Offer will become <strong>Active</strong> immediately
                    </Typography>
                  </li>
                  <li key="visible-to-users">
                    <Typography variant="body2">
                      Offer will be visible to all users in enabled plans ({enabledPlans.map(([name]) => name).join(', ')})
                    </Typography>
                  </li>
                  <li key="notifications-trigger">
                    <Typography variant="body2">
                      Configured notifications will start triggering based on transaction conditions
                    </Typography>
                  </li>
                  <li key="audited">
                    <Typography variant="body2">
                      Action will be audited
                    </Typography>
                  </li>
                </>
              )}
            </Box>
          </Paper>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              variant="outlined"
              onClick={handleBackToEditing}
              sx={{
                textTransform: 'none',
                px: 4,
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
              Back to editing
            </Button>
            <Button
              variant="contained"
              onClick={
                viewMode === 'confirm-summary'
                  ? handleConfirmFinal
                  : viewMode === 'schedule-summary'
                    ? handleConfirmSchedule
                    : handleConfirmActivate
              }
              disabled={
                viewMode !== 'confirm-summary' && (
                  (viewMode === 'schedule-summary' && !scheduledStartDate) ||
                  (endDateEnabled && (
                    !scheduledEndDate ||
                    (!!scheduledStartDate && scheduledEndDate < scheduledStartDate) ||
                    (!scheduledStartDate && scheduledEndDate < new Date().toISOString().split('T')[0])
                  ))
                )
              }
              sx={{
                bgcolor: '#4285f4',
                textTransform: 'none',
                px: 4,
                borderRadius: '4px',
                fontWeight: 700,
                height: '40px',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
                '&.Mui-disabled': {
                  bgcolor: '#e0e0e0',
                  color: '#999',
                },
              }}
            >
              {viewMode === 'confirm-summary'
                ? 'Confirm'
                : viewMode === 'schedule-summary'
                  ? 'Confirm scheduled start'
                  : 'Confirm activation'}
            </Button>
          </Box>
        </Box>
      </Box>
    );
  }

  // Render form view
  return (
    <Box sx={{ bgcolor: 'white', minHeight: '100vh', maxWidth: 1920, margin: '0 auto' }}>
      {!isEditMode && (
        <>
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
          <Tooltip title="Fill with example data" placement="left">
            <Fab
              size="small"
              onClick={() => setFormData(EXAMPLE_VAS_DATA)}
              sx={{
                position: 'fixed',
                top: 64,
                right: 16,
                zIndex: 1300,
                bgcolor: '#222',
                color: 'white',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                '&:hover': { bgcolor: '#000' },
              }}
            >
              <Sparkles size={18} />
            </Fab>
          </Tooltip>
        </>
      )}
      <Box sx={{ p: 8 }}>
        <Box sx={{ mb: 4 }}>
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
          <Typography sx={{ fontWeight: 700, fontSize: '34px', lineHeight: '40px', color: '#222', mb: 1 }}>
            {isEditMode ? 'Edit VAS Offer' : 'Create New VAS Offer'}
          </Typography>
          <Typography sx={{ fontSize: '16px', lineHeight: '24px', color: '#222' }}>
            {isEditMode
              ? 'Update the Value Added Service offer configuration'
              : 'Configure a new Value Added Service offer with complete control over pricing, availability, and triggers'
            }
          </Typography>
        </Box>

        {errors.length > 0 && (
          <Alert severity="error" sx={{ mb: 4 }}>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </Alert>
        )}

        <Box sx={{ position: 'relative' }}>
          <Box component="form" onSubmit={handleSubmit}>
          {/* Section 1: Select Product */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 5,
              border: '1px solid #ccc',
              borderRadius: '4px',
              bgcolor: 'white',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              position: 'relative',
            }}
          >
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
              1. Select Product
            </Typography>

            <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
              <Autocomplete
                options={tenants}
                getOptionLabel={(option) => option.id}
                isOptionEqualToValue={(option, val) => option.value === val.value}
                filterOptions={(opts, state) => filterTenantsByQuery(opts, state.inputValue)}
                value={tenants.find((t) => t.value === formData.tenant) || null}
                onChange={(_, newValue) => {
                  setFormData({ ...formData, tenant: newValue?.value || '', productId: '', productName: '', productCategory: '', productDescription: '' });
                }}
                renderInput={(params) => {
                  const selected = tenants.find((t) => t.value === formData.tenant);
                  return (
                    <TextField
                      {...params}
                      label="Tenant ID"
                      required
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: selected ? (
                          <InputAdornment position="start" sx={{ ml: 0.5, mr: 0 }}>
                            <span style={{ fontSize: 20, lineHeight: 1 }}>{selected.flag}</span>
                          </InputAdornment>
                        ) : null,
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '4px',
                          fontWeight: 600,
                          fontSize: '16px',
                          color: '#222',
                        },
                      }}
                    />
                  );
                }}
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
                ListboxProps={{
                  style: {
                    maxHeight: 300,
                    padding: 0,
                  },
                }}
                sx={{ flex: 1 }}
              />

              <FormControl fullWidth sx={{ flex: 1 }} disabled={!formData.tenant}>
                <InputLabel>Product</InputLabel>
                <Select
                  value={formData.productId}
                  label="Product"
                  onChange={(e) => handleProductSelect(e.target.value)}
                  sx={{ borderRadius: '4px' }}
                  renderValue={(selected) => {
                    const product = mockProducts.find(p => p.id === selected);
                    if (!product) return '';
                    const { icon: Icon } = getProductIcon(product.name);
                    return (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Icon size={18} style={{ color: '#666' }} />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {product.name}
                        </Typography>
                      </Box>
                    );
                  }}
                >
                  {mockProducts.map((product) => {
                    const { icon: Icon } = getProductIcon(product.name);
                    return (
                      <MenuItem key={product.id} value={product.id}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%' }}>
                          <Icon size={18} style={{ color: '#666', flexShrink: 0 }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.4 }}>
                              {product.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#666', fontSize: '12px', lineHeight: 1.2 }}>
                              {product.pricingType} · {product.category}
                            </Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
            </Box>

            {!formData.tenant && (
              <Alert severity="info" sx={{ mt: 3 }}>
                Please select a tenant first to enable product selection
              </Alert>
            )}

            {formData.productId && (
              <Box sx={{ mt: 3, p: 3, bgcolor: '#f7f7f7', borderRadius: '4px' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Product Details
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Name:</strong> {formData.productName}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Category:</strong> {formData.productCategory}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Description:</strong> {formData.productDescription}
                </Typography>
                <Chip
                  label={formData.pricingType === 'Internal' ? 'Internal Pricing' : 'External Pricing'}
                  size="small"
                  sx={{ mt: 1, bgcolor: '#4285f4', color: 'white', fontWeight: 600 }}
                />
              </Box>
            )}
          </Paper>

          {/* Section 2: Override Presentation */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 5,
              border: '1px solid #ccc',
              borderRadius: '4px',
              bgcolor: 'white',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              position: 'relative',
            }}
          >
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
              2. Override Offer Presentation
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                label="Name"
                value={formData.overrideName}
                onChange={(e) => setFormData({ ...formData, overrideName: e.target.value })}
                fullWidth
                required
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
              />

              <TextField
                label="Description (internal BO content)"
                value={formData.overrideDescription}
                onChange={(e) => setFormData({ ...formData, overrideDescription: e.target.value })}
                fullWidth
                multiline
                rows={3}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
              />
            </Box>
          </Paper>

          {/* Section 3: Pricing & Plan Availability */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 5,
              border: '1px solid #ccc',
              borderRadius: '4px',
              bgcolor: 'white',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              position: 'relative',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                3. Pricing & Plan Availability
              </Typography>
              {formData.pricingType === 'External' && (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => setPricingPreviewOpen(true)}
                  startIcon={
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8C2 8 4 4 8 4C12 4 14 8 14 8C14 8 12 12 8 12C4 12 2 8 2 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  }
                  sx={{
                    textTransform: 'none',
                    borderRadius: '4px',
                    fontWeight: 600,
                    height: '32px',
                    borderWidth: '1px',
                    borderColor: '#ccc',
                    color: '#666',
                    bgcolor: 'white',
                    '&:hover': {
                      borderWidth: '1px',
                      borderColor: '#666',
                      bgcolor: '#f7f7f7',
                    },
                  }}
                >
                  Preview pricing
                </Button>
              )}
            </Box>

            {/* Pricing Configuration */}
            {formData.pricingType === 'External' ? (
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, mb: 4 }}>
                <FormControl fullWidth>
                  <InputLabel>Markup type</InputLabel>
                  <Select
                    value={formData.externalMarkupType}
                    label="Markup type"
                    onChange={(e) => setFormData({
                      ...formData,
                      externalMarkupType: e.target.value as 'percentage' | 'fixed',
                    })}
                    sx={{ borderRadius: '4px' }}
                  >
                    <MenuItem key="percentage" value="percentage">Percentage (%)</MenuItem>
                    <MenuItem key="fixed" value="fixed">Fixed Amount (€)</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  label="Markup value"
                  type="number"
                  value={formData.externalMarkupValue}
                  onChange={(e) => setFormData({ ...formData, externalMarkupValue: e.target.value })}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {formData.externalMarkupType === 'percentage' ? '%' : '€'}
                      </InputAdornment>
                    ),
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                />
              </Box>
            ) : (
              <Box sx={{ mb: 4 }}>
                <TextField
                  label="Base price"
                  type="number"
                  value={formData.basePrice}
                  onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        €
                      </InputAdornment>
                    ),
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                />
              </Box>
            )}

            {/* Plan Availability & Discounts */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" sx={{ mb: 2, color: '#666' }}>
                <strong>Plan availability & discounts *</strong> Enable plans - optionally set per-plan discount after markup
              </Typography>

              {/* Table Header */}
              <Box sx={{ display: 'grid', gridTemplateColumns: formData.pricingType === 'Internal' ? '135px 80px 1fr 1fr 120px' : '135px 80px 1fr 1fr', gap: 4, mb: 3, alignItems: 'center' }}>
                <Typography sx={{ fontWeight: 600, fontSize: '16px', lineHeight: '24px', color: '#222' }}>
                  Plan
                </Typography>
                <Typography sx={{ fontWeight: 600, fontSize: '16px', lineHeight: '24px', color: '#222' }}>
                  Enable
                </Typography>
                <Typography sx={{ fontWeight: 600, fontSize: '16px', lineHeight: '24px', color: '#222' }}>
                  Discount
                </Typography>
                <Typography sx={{ fontWeight: 600, fontSize: '16px', lineHeight: '24px', color: '#222' }}>
                  Value
                </Typography>
                {formData.pricingType === 'Internal' && (
                  <Typography sx={{ fontWeight: 600, fontSize: '16px', lineHeight: '24px', color: '#222' }}>
                    Final price
                  </Typography>
                )}
              </Box>

              {/* Individual Plans */}
              <Typography sx={{ fontWeight: 700, fontSize: '16px', lineHeight: '18px', color: '#888', display: 'block', mb: 2 }}>
                Individual
              </Typography>

              {individualPlans.map((plan) => {
                const planData = formData.planAvailability[plan] || { enabled: false, discountType: 'no-discount', discountValue: '' };
                return (
                  <Box
                    key={plan}
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: formData.pricingType === 'Internal' ? '135px 80px 1fr 1fr 120px' : '135px 80px 1fr 1fr',
                      gap: 4,
                      alignItems: 'center',
                      pb: 2,
                      pt: '2px',
                      borderBottom: '1px solid #e6e6e6',
                    }}
                  >
                    <Typography sx={{ fontFamily: '"Nunito", sans-serif', fontWeight: 600, fontSize: '16px', lineHeight: '18px', color: planData.enabled ? '#222' : '#888' }}>
                      {plan === 'Individual Custom' || plan === 'Business Custom' ? 'Custom' : plan}
                    </Typography>

                    <Switch
                      checked={planData.enabled}
                      onChange={(e) => setFormData({
                        ...formData,
                        planAvailability: {
                          ...formData.planAvailability,
                          [plan]: {
                            ...planData,
                            enabled: e.target.checked,
                          },
                        },
                      })}
                      sx={customSwitchStyles}
                    />

                    <FormControl fullWidth size="small" disabled={!planData.enabled}>
                      <Select
                        value={planData.discountType}
                        onChange={(e) => setFormData({
                          ...formData,
                          planAvailability: {
                            ...formData.planAvailability,
                            [plan]: {
                              ...planData,
                              discountType: e.target.value as 'no-discount' | 'percentage' | 'fixed',
                              discountValue: e.target.value === 'no-discount' ? '' : planData.discountValue,
                            },
                          },
                        })}
                        sx={{
                          borderRadius: '4px',
                          bgcolor: planData.enabled ? 'white' : '#f7f7f7',
                        }}
                      >
                        <MenuItem key="no-discount" value="no-discount">No discount</MenuItem>
                        <MenuItem key="percentage" value="percentage">% off</MenuItem>
                        <MenuItem key="fixed" value="fixed">Fixed off (€)</MenuItem>
                      </Select>
                    </FormControl>

                    {planData.enabled && planData.discountType !== 'no-discount' ? (
                      <TextField
                        size="small"
                        type="number"
                        value={planData.discountValue}
                        onChange={(e) => setFormData({
                          ...formData,
                          planAvailability: {
                            ...formData.planAvailability,
                            [plan]: {
                              ...planData,
                              discountValue: e.target.value,
                            },
                          },
                        })}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              {planData.discountType === 'percentage' ? '%' : '€'}
                            </InputAdornment>
                          ),
                        }}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                      />
                    ) : (
                      <Typography variant="body2" sx={{ color: '#ccc', textAlign: 'center' }}>
                        —
                      </Typography>
                    )}

                    {formData.pricingType === 'Internal' && planData.enabled && (
                      <Typography variant="body2" sx={{ fontWeight: 600, textAlign: 'center' }}>
                        €{calculateFinalPrice(formData.basePrice, planData.discountType, planData.discountValue)}
                      </Typography>
                    )}
                    {formData.pricingType === 'Internal' && !planData.enabled && (
                      <Box />
                    )}
                  </Box>
                );
              })}

              {/* Business Plans */}
              <Typography sx={{ fontWeight: 700, fontSize: '16px', lineHeight: '18px', color: '#888', display: 'block', mt: 4, mb: 2 }}>
                Business
              </Typography>

              {businessPlans.map((plan) => {
                const planData = formData.planAvailability[plan] || { enabled: false, discountType: 'no-discount', discountValue: '' };
                return (
                  <Box
                    key={plan}
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: formData.pricingType === 'Internal' ? '135px 80px 1fr 1fr 120px' : '135px 80px 1fr 1fr',
                      gap: 4,
                      alignItems: 'center',
                      pb: 2,
                      pt: '2px',
                      borderBottom: '1px solid #e6e6e6',
                    }}
                  >
                    <Typography sx={{ fontFamily: '"Nunito", sans-serif', fontWeight: 600, fontSize: '16px', lineHeight: '18px', color: planData.enabled ? '#222' : '#888' }}>
                      {plan === 'Individual Custom' || plan === 'Business Custom' ? 'Custom' : plan}
                    </Typography>

                    <Switch
                      checked={planData.enabled}
                      onChange={(e) => setFormData({
                        ...formData,
                        planAvailability: {
                          ...formData.planAvailability,
                          [plan]: {
                            ...planData,
                            enabled: e.target.checked,
                          },
                        },
                      })}
                      sx={customSwitchStyles}
                    />

                    <FormControl fullWidth size="small" disabled={!planData.enabled}>
                      <Select
                        value={planData.discountType}
                        onChange={(e) => setFormData({
                          ...formData,
                          planAvailability: {
                            ...formData.planAvailability,
                            [plan]: {
                              ...planData,
                              discountType: e.target.value as 'no-discount' | 'percentage' | 'fixed',
                              discountValue: e.target.value === 'no-discount' ? '' : planData.discountValue,
                            },
                          },
                        })}
                        sx={{
                          borderRadius: '4px',
                          bgcolor: planData.enabled ? 'white' : '#f7f7f7',
                        }}
                      >
                        <MenuItem key="no-discount" value="no-discount">No discount</MenuItem>
                        <MenuItem key="percentage" value="percentage">% off</MenuItem>
                        <MenuItem key="fixed" value="fixed">Fixed off (€)</MenuItem>
                      </Select>
                    </FormControl>

                    {planData.enabled && planData.discountType !== 'no-discount' ? (
                      <TextField
                        size="small"
                        type="number"
                        value={planData.discountValue}
                        onChange={(e) => setFormData({
                          ...formData,
                          planAvailability: {
                            ...formData.planAvailability,
                            [plan]: {
                              ...planData,
                              discountValue: e.target.value,
                            },
                          },
                        })}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              {planData.discountType === 'percentage' ? '%' : '€'}
                            </InputAdornment>
                          ),
                        }}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                      />
                    ) : (
                      <Typography variant="body2" sx={{ color: '#ccc', textAlign: 'center' }}>
                        —
                      </Typography>
                    )}

                    {formData.pricingType === 'Internal' && planData.enabled && (
                      <Typography variant="body2" sx={{ fontWeight: 600, textAlign: 'center' }}>
                        €{calculateFinalPrice(formData.basePrice, planData.discountType, planData.discountValue)}
                      </Typography>
                    )}
                    {formData.pricingType === 'Internal' && !planData.enabled && (
                      <Box />
                    )}
                  </Box>
                );
              })}
            </Box>
          </Paper>

          {/* Section 4: Notification Triggers */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 5,
              border: '1px solid #ccc',
              borderRadius: '4px',
              bgcolor: 'white',
              boxShadow: '0px 2px 0.5px rgba(34, 34, 34, 0.3)',
              position: 'relative',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
              4. Notification Triggers
            </Typography>

            {notificationMode === 'accordion' ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* Plan Upsell Notification - Accordion */}
                <Box sx={{ border: '1px solid #e0e0e0', borderRadius: '4px', overflow: 'hidden', display: 'none' }}>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: '#f7f7f7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Plan Upsell Notification
                        </Typography>
                        {formData.planUpsellConfig.mccValues.length > 0 || formData.planUpsellConfig.merchantNames.length > 0 ? (
                          <Chip
                            label="Configured"
                            size="small"
                            sx={{
                              bgcolor: 'transparent',
                              color: '#1f7635',
                              fontWeight: 700,
                              fontSize: '12px',
                              height: '20px',
                              border: '1px solid #1f7635',
                              borderRadius: '2px',
                              '& .MuiChip-label': { px: 1 },
                            }}
                          />
                        ) : formData.planUpsellNotification ? (
                          <Chip
                            label="Not configured"
                            size="small"
                            sx={{
                              bgcolor: 'transparent',
                              color: '#e78700',
                              fontWeight: 700,
                              fontSize: '12px',
                              height: '20px',
                              border: '1px solid #e78700',
                              borderRadius: '2px',
                              '& .MuiChip-label': { px: 1 },
                            }}
                          />
                        ) : null}
                      </Box>
                      <Typography variant="body2" sx={{ color: '#666', fontSize: '13px' }}>
                        Trigger notifications when users can upgrade their plan to access this VAS
                      </Typography>
                    </Box>
                    <Switch
                      checked={formData.planUpsellNotification}
                      onChange={(e) => {
                        setFormData({ ...formData, planUpsellNotification: e.target.checked });
                      }}
                      sx={customSwitchStyles}
                    />
                  </Box>
                  {formData.planUpsellNotification && (
                    <Box sx={{ p: 3, bgcolor: 'white', borderTop: '1px solid #e0e0e0' }}>
                      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 2, mb: 3 }}>
                        <Box>
                          <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, fontSize: '13px' }}>
                            MCC codes <Typography component="span" sx={{ color: '#666', fontWeight: 400 }}>(code or range 4800-4999)</Typography>
                          </Typography>
                          <Autocomplete
                            multiple
                            freeSolo
                            size="small"
                            options={[]}
                            value={formData.planUpsellConfig.mccValues}
                            inputValue={mccInputPlanUpsell}
                            onInputChange={(_, newInputValue) => {
                              setMccInputPlanUpsell(newInputValue);
                            }}
                            onChange={(_, newValue) => {
                              setFormData({
                                ...formData,
                                planUpsellConfig: { ...formData.planUpsellConfig, mccValues: newValue },
                              });
                              setMccInputPlanUpsell('');
                            }}
                            renderInput={(params) => {
                              const currentDescription = mccInputPlanUpsell.length === 4 ? mccDescriptions[mccInputPlanUpsell] : null;
                              return (
                                <TextField
                                  {...params}
                                  placeholder="5411 or 4800-4999"
                                  helperText={currentDescription || ' '}
                                  sx={{
                                    '& .MuiOutlinedInput-root': { borderRadius: '4px' },
                                    '& .MuiFormHelperText-root': {
                                      color: currentDescription ? '#1f7635' : 'transparent',
                                      fontWeight: currentDescription ? 600 : 400,
                                      minHeight: '20px',
                                    }
                                  }}
                                />
                              );
                            }}
                            renderTags={(value, getTagProps) =>
                              value.map((option, index) => {
                                const description = mccDescriptions[option];
                                const chip = (
                                  <Chip
                                    {...getTagProps({ index })}
                                    label={option}
                                    sx={{
                                      bgcolor: '#222',
                                      color: 'white',
                                      fontWeight: 600,
                                      borderRadius: '4px',
                                      height: '24px',
                                      '& .MuiChip-deleteIcon': {
                                        color: 'white',
                                        '&:hover': { color: 'white', opacity: 0.7 },
                                      },
                                    }}
                                  />
                                );
                                return description ? (
                                  <Tooltip key={option} title={description} arrow>
                                    {chip}
                                  </Tooltip>
                                ) : (
                                  <span key={option}>{chip}</span>
                                );
                              })
                            }
                          />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', pt: 3 }}>
                          <ToggleButtonGroup
                            exclusive
                            size="small"
                            value={formData.planUpsellConfig.logicOperator}
                            onChange={(_, newValue) => {
                              if (!newValue) return;
                              setFormData({
                                ...formData,
                                planUpsellConfig: {
                                  ...formData.planUpsellConfig,
                                  logicOperator: newValue,
                                },
                              });
                            }}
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
                            Merchant names <Typography component="span" sx={{ color: '#666', fontWeight: 400 }}>(Enter)</Typography>
                          </Typography>
                          <Autocomplete
                            multiple
                            freeSolo
                            size="small"
                            options={merchantSuggestions}
                            value={formData.planUpsellConfig.merchantNames}
                            onChange={(_, newValue) => {
                              setFormData({
                                ...formData,
                                planUpsellConfig: { ...formData.planUpsellConfig, merchantNames: newValue },
                              });
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                placeholder="e.g. Amazon"
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                              />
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
                                    '& .MuiChip-deleteIcon': {
                                      color: 'white',
                                      '&:hover': { color: 'white', opacity: 0.7 },
                                    },
                                  }}
                                />
                              ))
                            }
                          />
                        </Box>
                      </Box>
                      <Box sx={{ maxWidth: 300 }}>
                        <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, fontSize: '13px' }}>
                          Min. transaction amount
                        </Typography>
                        <TextField
                          size="small"
                          type="number"
                          value={formData.planUpsellConfig.minTransactionAmount}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              planUpsellConfig: { ...formData.planUpsellConfig, minTransactionAmount: e.target.value },
                            });
                          }}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">€</InputAdornment>,
                          }}
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                        />
                      </Box>
                    </Box>
                  )}
                </Box>

                {/* Single Purchase Notification - Accordion */}
                <Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <Switch
                      checked={formData.singlePurchaseNotification}
                      onChange={(e) => {
                        setFormData({ ...formData, singlePurchaseNotification: e.target.checked });
                      }}
                      sx={customSwitchStyles}
                    />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Single Purchase Notification
                    </Typography>
                  </Box>
                  {formData.singlePurchaseNotification && (
                    <Box sx={{ pt: 2 }}>
                      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 2, mb: 3 }}>
                        <Box>
                          <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, fontSize: '13px' }}>
                            MCC codes <Typography component="span" sx={{ color: '#666', fontWeight: 400 }}>(code or range 4800-4999)</Typography>
                          </Typography>
                          <Autocomplete
                            multiple
                            freeSolo
                            size="small"
                            options={[]}
                            value={formData.singlePurchaseConfig.mccValues}
                            inputValue={mccInputSinglePurchase}
                            onInputChange={(_, newInputValue) => {
                              setMccInputSinglePurchase(newInputValue);
                            }}
                            onChange={(_, newValue) => {
                              setFormData({
                                ...formData,
                                singlePurchaseConfig: { ...formData.singlePurchaseConfig, mccValues: newValue },
                              });
                              setMccInputSinglePurchase('');
                            }}
                            renderInput={(params) => {
                              const currentDescription = mccInputSinglePurchase.length === 4 ? mccDescriptions[mccInputSinglePurchase] : null;
                              return (
                                <TextField
                                  {...params}
                                  placeholder="5411 or 4800-4999"
                                  helperText={currentDescription || ' '}
                                  sx={{
                                    '& .MuiOutlinedInput-root': { borderRadius: '4px' },
                                    '& .MuiFormHelperText-root': {
                                      color: currentDescription ? '#1f7635' : 'transparent',
                                      fontWeight: currentDescription ? 600 : 400,
                                      minHeight: '20px',
                                    }
                                  }}
                                />
                              );
                            }}
                            renderTags={(value, getTagProps) =>
                              value.map((option, index) => {
                                const description = mccDescriptions[option];
                                const chip = (
                                  <Chip
                                    {...getTagProps({ index })}
                                    label={option}
                                    sx={{
                                      bgcolor: '#222',
                                      color: 'white',
                                      fontWeight: 600,
                                      borderRadius: '4px',
                                      height: '24px',
                                      '& .MuiChip-deleteIcon': {
                                        color: 'white',
                                        '&:hover': { color: 'white', opacity: 0.7 },
                                      },
                                    }}
                                  />
                                );
                                return description ? (
                                  <Tooltip key={option} title={description} arrow>
                                    {chip}
                                  </Tooltip>
                                ) : (
                                  <span key={option}>{chip}</span>
                                );
                              })
                            }
                          />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', pt: 3 }}>
                          <ToggleButtonGroup
                            exclusive
                            size="small"
                            value={formData.singlePurchaseConfig.logicOperator}
                            onChange={(_, newValue) => {
                              if (!newValue) return;
                              setFormData({
                                ...formData,
                                singlePurchaseConfig: {
                                  ...formData.singlePurchaseConfig,
                                  logicOperator: newValue,
                                },
                              });
                            }}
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
                            Merchant names <Typography component="span" sx={{ color: '#666', fontWeight: 400 }}>(Enter)</Typography>
                          </Typography>
                          <Autocomplete
                            multiple
                            freeSolo
                            size="small"
                            options={merchantSuggestions}
                            value={formData.singlePurchaseConfig.merchantNames}
                            onChange={(_, newValue) => {
                              setFormData({
                                ...formData,
                                singlePurchaseConfig: { ...formData.singlePurchaseConfig, merchantNames: newValue },
                              });
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                placeholder="e.g. Amazon"
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                              />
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
                                    '& .MuiChip-deleteIcon': {
                                      color: 'white',
                                      '&:hover': { color: 'white', opacity: 0.7 },
                                    },
                                  }}
                                />
                              ))
                            }
                          />
                        </Box>
                      </Box>
                      <Box sx={{ maxWidth: 300 }}>
                        <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, fontSize: '13px' }}>
                          Min. transaction amount
                        </Typography>
                        <TextField
                          size="small"
                          type="number"
                          value={formData.singlePurchaseConfig.minTransactionAmount}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              singlePurchaseConfig: { ...formData.singlePurchaseConfig, minTransactionAmount: e.target.value },
                            });
                          }}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">€</InputAdornment>,
                          }}
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                        />
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* Plan Upsell Notification - Drawer Mode */}
                <Box sx={{ p: 2, bgcolor: '#f7f7f7', borderRadius: '4px', display: 'none' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: formData.planUpsellNotification ? 2 : 0 }}>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Plan Upsell Notification
                        </Typography>
                        {formData.planUpsellConfig.mccValues.length > 0 || formData.planUpsellConfig.merchantNames.length > 0 ? (
                          <Chip
                            label="Configured"
                            size="small"
                            sx={{
                              bgcolor: 'transparent',
                              color: '#1f7635',
                              fontWeight: 700,
                              fontSize: '12px',
                              height: '20px',
                              border: '1px solid #1f7635',
                              borderRadius: '2px',
                              '& .MuiChip-label': { px: 1 },
                            }}
                          />
                        ) : (
                          <Chip
                            label="Not configured"
                            size="small"
                            sx={{
                              bgcolor: 'transparent',
                              color: '#e78700',
                              fontWeight: 700,
                              fontSize: '12px',
                              height: '20px',
                              border: '1px solid #e78700',
                              borderRadius: '2px',
                              '& .MuiChip-label': { px: 1 },
                            }}
                          />
                        )}
                      </Box>
                      <Typography variant="body2" sx={{ color: '#666', fontSize: '13px' }}>
                        Trigger notifications when users can upgrade their plan to access this VAS
                      </Typography>
                    </Box>
                    <Switch
                      checked={formData.planUpsellNotification}
                      onChange={(e) => setFormData({ ...formData, planUpsellNotification: e.target.checked })}
                      sx={customSwitchStyles}
                    />
                  </Box>
                  {formData.planUpsellNotification && (
                    <Box>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => {
                          setSelectedNotificationType('planUpsell');
                          setNotificationDrawerOpen(true);
                        }}
                        sx={{
                          textTransform: 'none',
                          borderRadius: '4px',
                          fontWeight: 700,
                          height: '32px',
                          borderWidth: '2px',
                          borderColor: '#4285f4',
                          color: '#4285f4',
                          bgcolor: 'white',
                          '&:hover': {
                            borderWidth: '2px',
                            borderColor: '#4285f4',
                            bgcolor: 'white',
                          },
                        }}
                      >
                        Setup Trigger Conditions
                      </Button>
                    </Box>
                  )}
                </Box>

                {/* Single Purchase Notification - Drawer Mode */}
                <Box sx={{ p: 2, bgcolor: '#f7f7f7', borderRadius: '4px' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: formData.singlePurchaseNotification ? 2 : 0 }}>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Single Purchase Notification
                        </Typography>
                        {formData.singlePurchaseConfig.mccValues.length > 0 || formData.singlePurchaseConfig.merchantNames.length > 0 ? (
                          <Chip
                            label="Configured"
                            size="small"
                            sx={{
                              bgcolor: 'transparent',
                              color: '#1f7635',
                              fontWeight: 700,
                              fontSize: '12px',
                              height: '20px',
                              border: '1px solid #1f7635',
                              borderRadius: '2px',
                              '& .MuiChip-label': { px: 1 },
                            }}
                          />
                        ) : (
                          <Chip
                            label="Not configured"
                            size="small"
                            sx={{
                              bgcolor: 'transparent',
                              color: '#e78700',
                              fontWeight: 700,
                              fontSize: '12px',
                              height: '20px',
                              border: '1px solid #e78700',
                              borderRadius: '2px',
                              '& .MuiChip-label': { px: 1 },
                            }}
                          />
                        )}
                      </Box>
                    </Box>
                    <Switch
                      checked={formData.singlePurchaseNotification}
                      onChange={(e) => setFormData({ ...formData, singlePurchaseNotification: e.target.checked })}
                      sx={customSwitchStyles}
                    />
                  </Box>
                  {formData.singlePurchaseNotification && (
                    <Box>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => {
                          setSelectedNotificationType('singlePurchase');
                          setNotificationDrawerOpen(true);
                        }}
                        sx={{
                          textTransform: 'none',
                          borderRadius: '4px',
                          fontWeight: 700,
                          height: '32px',
                          borderWidth: '2px',
                          borderColor: '#4285f4',
                          color: '#4285f4',
                          bgcolor: 'white',
                          '&:hover': {
                            borderWidth: '2px',
                            borderColor: '#4285f4',
                            bgcolor: 'white',
                          },
                        }}
                      >
                        Setup Trigger Conditions
                      </Button>
                    </Box>
                  )}
                </Box>
              </Box>
            )}
          </Paper>

          {/* Section 5: Schedule (prototype version B) */}
          {prototypeVersion === 'B' && (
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

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  Start
                </Typography>
                <ToggleButtonGroup
                  exclusive
                  size="small"
                  value={startMode}
                  onChange={(_, newValue) => {
                    if (!newValue) return;
                    setStartMode(newValue);
                    if (newValue === 'now') setScheduledStartDate('');
                  }}
                  sx={{
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    '& .MuiToggleButton-root': {
                      border: 'none',
                      px: 2.5,
                      py: 0.75,
                      fontWeight: 700,
                      fontSize: '13px',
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
                  <ToggleButton value="now">Start now</ToggleButton>
                  <ToggleButton value="scheduled">Schedule start</ToggleButton>
                </ToggleButtonGroup>

                {startMode === 'scheduled' && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      Start date *
                    </Typography>
                    <TextField
                      type="date"
                      value={scheduledStartDate}
                      onChange={(e) => setScheduledStartDate(e.target.value)}
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: new Date().toISOString().split('T')[0] }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                    />
                    {!scheduledStartDate && (
                      <Typography variant="caption" sx={{ color: '#d32f2f', display: 'block', mt: 1 }}>
                        Start date is required
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>

              <Box sx={{ mt: 3 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={endDateEnabled}
                      onChange={(e) => {
                        setEndDateEnabled(e.target.checked);
                        if (!e.target.checked) setScheduledEndDate('');
                      }}
                      sx={customSwitchStyles}
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Set end date
                    </Typography>
                  }
                  sx={{ ml: 0, gap: 1 }}
                />

                {endDateEnabled && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      End date *
                    </Typography>
                    <TextField
                      type="date"
                      value={scheduledEndDate}
                      onChange={(e) => setScheduledEndDate(e.target.value)}
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: (startMode === 'scheduled' && scheduledStartDate) || new Date().toISOString().split('T')[0] }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
                    />
                    {!scheduledEndDate && (
                      <Typography variant="caption" sx={{ color: '#d32f2f', display: 'block', mt: 1 }}>
                        End date is required
                      </Typography>
                    )}
                    {scheduledEndDate && startMode === 'scheduled' && scheduledStartDate && scheduledEndDate < scheduledStartDate && (
                      <Typography variant="caption" sx={{ color: '#d32f2f', display: 'block', mt: 1 }}>
                        End date must be on or after the start date
                      </Typography>
                    )}
                    {scheduledEndDate && startMode === 'now' && scheduledEndDate < new Date().toISOString().split('T')[0] && (
                      <Typography variant="caption" sx={{ color: '#d32f2f', display: 'block', mt: 1 }}>
                        End date cannot be in the past
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>
            </Paper>
          )}

          {/* Submit Buttons */}
          <Box
            sx={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              display: 'flex',
              gap: 2,
              justifyContent: 'space-between',
              bgcolor: '#222',
              px: 8,
              py: 2,
              boxShadow: '0px -2px 20px rgba(0, 0, 0, 0.2)',
              zIndex: 999,
              transition: 'right 0.3s ease-in-out',
            }}
          >
            <Button
              variant="contained"
              onClick={() => navigate('/')}
              sx={{
                textTransform: 'none',
                px: 3,
                borderRadius: '4px',
                fontWeight: 700,
                fontSize: '16px',
                height: '36px',
                minWidth: '184px',
                borderWidth: '0',
                color: 'white',
                bgcolor: '#ff6060',
                boxShadow: 'none',
                '&:hover': {
                  borderWidth: '0',
                  bgcolor: '#ff4040',
                  boxShadow: 'none',
                },
              }}
            >
              Cancel
            </Button>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={handleSaveDraft}
                sx={{
                  textTransform: 'none',
                  px: 3,
                  borderRadius: '4px',
                  fontWeight: 700,
                  fontSize: '16px',
                  height: '36px',
                  minWidth: '184px',
                  borderWidth: '0',
                  color: '#4285f4',
                  bgcolor: 'white',
                  boxShadow: 'none',
                  '&:hover': {
                    borderWidth: '0',
                    bgcolor: 'rgba(255, 255, 255, 0.9)',
                    boxShadow: 'none',
                  },
                }}
              >
                Save as Draft
              </Button>
              {prototypeVersion === 'A' ? (
                <>
                  <Button
                    variant="outlined"
                    onClick={handleScheduleStart}
                    endIcon={<ChevronRight size={18} />}
                    sx={{
                      textTransform: 'none',
                      px: 3,
                      borderRadius: '4px',
                      fontWeight: 700,
                      fontSize: '16px',
                      height: '36px',
                      minWidth: '184px',
                      borderWidth: '0',
                      color: 'white',
                      bgcolor: '#4285f4',
                      boxShadow: 'none',
                      '&:hover': {
                        borderWidth: '0',
                        bgcolor: '#3367d6',
                        boxShadow: 'none',
                      },
                    }}
                  >
                    Schedule start
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleActivateNow}
                    endIcon={<ChevronRight size={18} />}
                    sx={{
                      bgcolor: '#4285f4',
                      textTransform: 'none',
                      px: 3,
                      borderRadius: '4px',
                      fontWeight: 700,
                      fontSize: '16px',
                      height: '36px',
                      minWidth: '184px',
                      boxShadow: 'none',
                      '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
                    }}
                  >
                    Activate now
                  </Button>
                </>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleConfirm}
                  endIcon={<Check size={18} />}
                  sx={{
                    bgcolor: '#4285f4',
                    textTransform: 'none',
                    px: 3,
                    borderRadius: '4px',
                    fontWeight: 700,
                    fontSize: '16px',
                    height: '36px',
                    minWidth: '184px',
                    boxShadow: 'none',
                    '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
                  }}
                >
                  Confirm
                </Button>
              )}
            </Box>
          </Box>
        </Box>

        </Box>

        {/* Pricing Preview Drawer */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          sx={{
            '& .MuiDrawer-paper': {
              width: 500,
              p: 0,
            },
          }}
          ModalProps={{
            BackdropProps: {
              sx: {
                bgcolor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          }}
        >
          {selectedPlanForPreview && (() => {
            const baseCost = mockProducts.find(p => p.id === formData.productId)?.baseCost || 0;
            let finalPrice = 0;
            let markup = 0;
            let discountAmount = 0;
            let isPriceValid = false;

            const markupValue = parseFloat(formData.externalMarkupValue || '0');
            markup = formData.externalMarkupType === 'percentage'
              ? baseCost * (markupValue / 100)
              : markupValue;

            const planData = formData.planAvailability[selectedPlanForPreview];
            if (planData && planData.discountType !== 'no-discount') {
              const discountValue = parseFloat(planData.discountValue || '0');
              discountAmount = planData.discountType === 'percentage'
                ? (baseCost + markup) * (discountValue / 100)
                : discountValue;
            }

            finalPrice = baseCost + markup - discountAmount;
            isPriceValid = finalPrice >= baseCost;

            return (
              <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {/* Header */}
                <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Pricing Preview: {selectedPlanForPreview}
                  </Typography>
                  <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: '#666' }}>
                    <X size={24} />
                  </IconButton>
                </Box>

                {/* Content */}
                <Box sx={{ flex: 1, p: 3, overflow: 'auto' }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {/* Calculation Breakdown */}
                    <Box key="calculation">
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                        Price Calculation
                      </Typography>

                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <Box key="base-cost" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: '#666' }}>Base Cost:</Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>€{baseCost.toFixed(2)}</Typography>
                        </Box>

                        <Box key="markup" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: '#666' }}>
                            Markup ({formData.externalMarkupType === 'percentage' ? `${formData.externalMarkupValue}%` : 'fixed'}):
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600, color: '#4caf50' }}>
                            +€{markup.toFixed(2)}
                          </Typography>
                        </Box>

                        {(() => {
                          const planData = formData.planAvailability[selectedPlanForPreview];
                          return planData && planData.discountType !== 'no-discount' && (
                            <Box key="discount" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Typography variant="body2" sx={{ color: '#666' }}>
                                Discount ({planData.discountType === 'percentage'
                                  ? `${planData.discountValue}%`
                                  : 'fixed'}):
                              </Typography>
                              <Typography variant="body1" sx={{ fontWeight: 600, color: '#ff9800' }}>
                                -€{discountAmount.toFixed(2)}
                              </Typography>
                            </Box>
                          );
                        })()}

                        <Divider key="divider-calc" />

                        <Box key="final-price" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: '#f9f9f9', borderRadius: '4px' }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Final Price:</Typography>
                          <Typography variant="h5" sx={{ fontWeight: 700, color: isPriceValid ? '#4caf50' : '#d32f2f' }}>
                            €{finalPrice.toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                    <Divider key="divider-2" />

                    {/* Profitability Analysis */}
                    <Box key="profitability">
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                        Profitability Analysis
                      </Typography>

                      {!isPriceValid && finalPrice > 0 ? (
                        <Alert severity="error">
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                            ⚠️ Price Too Low
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            Final price (€{finalPrice.toFixed(2)}) is lower than base cost (€{baseCost.toFixed(2)}).
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Loss per transaction: €{(baseCost - finalPrice).toFixed(2)}
                          </Typography>
                        </Alert>
                      ) : finalPrice > 0 ? (
                        <Alert severity="success">
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                            ✓ Profitable Pricing
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            Profit margin: €{(finalPrice - baseCost).toFixed(2)}
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Margin percentage: {(((finalPrice - baseCost) / baseCost) * 100).toFixed(1)}%
                          </Typography>
                        </Alert>
                      ) : (
                        <Alert severity="info">
                          No price has been set for this plan yet.
                        </Alert>
                      )}
                    </Box>
                  </Box>
                </Box>

                {/* Footer */}
                <Box sx={{ p: 3, borderTop: '1px solid #e0e0e0' }}>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => setDrawerOpen(false)}
                    sx={{
                      bgcolor: '#4285f4',
                      textTransform: 'none',
                      fontWeight: 700,
                      height: '36px',
                      boxShadow: 'none',
                      '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
                    }}
                  >
                    Close Preview
                  </Button>
                </Box>
              </Box>
            );
          })()}
        </Drawer>

        {/* Notification Configuration Drawer */}
        <Drawer
          anchor="right"
          open={notificationDrawerOpen}
          onClose={() => setNotificationDrawerOpen(false)}
          sx={{
            '& .MuiDrawer-paper': {
              width: 600,
              p: 0,
            },
          }}
          ModalProps={{
            BackdropProps: {
              sx: {
                bgcolor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          }}
        >
          {selectedNotificationType && (
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              {/* Header */}
              <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {selectedNotificationType === 'planUpsell' ? 'Plan Upsell Notification' : 'Single Purchase Notification'}
                </Typography>
                <IconButton onClick={() => setNotificationDrawerOpen(false)} sx={{ color: '#666' }}>
                  <X size={24} />
                </IconButton>
              </Box>

              {/* Content */}
              <Box sx={{ flex: 1, p: 3, overflow: 'auto' }}>
                <Typography variant="body2" sx={{ mb: 3, color: '#666' }}>
                  Configure trigger conditions for this notification. The trigger logic is: (MCC {selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator} Merchant) AND Minimum Amount
                </Typography>

                {/* Logic Operator */}
                <Box sx={{ mb: 4 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700 }}>
                    Logic Operator (MCC {selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator} Merchant)
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                      variant={((selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator) === 'AND') ? 'contained' : 'outlined'}
                      onClick={() => {
                        if (selectedNotificationType === 'planUpsell') {
                          setFormData({
                            ...formData,
                            planUpsellConfig: { ...formData.planUpsellConfig, logicOperator: 'AND' },
                          });
                        } else {
                          setFormData({
                            ...formData,
                            singlePurchaseConfig: { ...formData.singlePurchaseConfig, logicOperator: 'AND' },
                          });
                        }
                      }}
                      sx={{
                        textTransform: 'none',
                        borderRadius: '4px',
                        fontWeight: 700,
                        height: '36px',
                        px: 3,
                        bgcolor: ((selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator) === 'AND') ? '#4285f4' : 'white',
                        color: ((selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator) === 'AND') ? 'white' : '#4285f4',
                        borderWidth: '2px',
                        borderColor: '#4285f4',
                        '&:hover': {
                          bgcolor: ((selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator) === 'AND') ? '#3367d6' : '#f0f0f0',
                          borderWidth: '2px',
                          borderColor: '#4285f4',
                        },
                      }}
                    >
                      AND
                    </Button>
                    <Button
                      variant={((selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator) === 'OR') ? 'contained' : 'outlined'}
                      onClick={() => {
                        if (selectedNotificationType === 'planUpsell') {
                          setFormData({
                            ...formData,
                            planUpsellConfig: { ...formData.planUpsellConfig, logicOperator: 'OR' },
                          });
                        } else {
                          setFormData({
                            ...formData,
                            singlePurchaseConfig: { ...formData.singlePurchaseConfig, logicOperator: 'OR' },
                          });
                        }
                      }}
                      sx={{
                        textTransform: 'none',
                        borderRadius: '4px',
                        fontWeight: 700,
                        height: '36px',
                        px: 3,
                        bgcolor: ((selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator) === 'OR') ? '#4285f4' : 'white',
                        color: ((selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator) === 'OR') ? 'white' : '#4285f4',
                        borderWidth: '2px',
                        borderColor: '#4285f4',
                        '&:hover': {
                          bgcolor: ((selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.logicOperator : formData.singlePurchaseConfig.logicOperator) === 'OR') ? '#3367d6' : '#f0f0f0',
                          borderWidth: '2px',
                          borderColor: '#4285f4',
                        },
                      }}
                    >
                      OR
                    </Button>
                  </Box>
                  <Typography variant="caption" sx={{ color: '#666', display: 'block', mt: 1 }}>
                    Choose how MCC and Merchant conditions should be combined
                  </Typography>
                </Box>

                {/* MCC Values */}
                <Box sx={{ mb: 4 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700 }}>
                    MCC Values
                  </Typography>
                  <Autocomplete
                    multiple
                    freeSolo
                    options={[]}
                    value={selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.mccValues : formData.singlePurchaseConfig.mccValues}
                    inputValue={mccInputDrawer}
                    onInputChange={(_, newInputValue) => {
                      setMccInputDrawer(newInputValue);
                    }}
                    onChange={(_, newValue) => {
                      if (selectedNotificationType === 'planUpsell') {
                        setFormData({
                          ...formData,
                          planUpsellConfig: {
                            ...formData.planUpsellConfig,
                            mccValues: newValue,
                          },
                        });
                      } else {
                        setFormData({
                          ...formData,
                          singlePurchaseConfig: {
                            ...formData.singlePurchaseConfig,
                            mccValues: newValue,
                          },
                        });
                      }
                      setMccInputDrawer('');
                    }}
                    renderInput={(params) => {
                      const currentDescription = mccInputDrawer.length === 4 ? mccDescriptions[mccInputDrawer] : null;
                      return (
                        <TextField
                          {...params}
                          placeholder="Type MCC code and press Enter"
                          helperText={currentDescription || 'e.g., 4511 (Airlines), 3000 (Hotels), 5411 (Grocery)'}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '4px',
                            },
                            '& .MuiFormHelperText-root': {
                              color: currentDescription ? '#1f7635' : '#666',
                              fontWeight: currentDescription ? 600 : 400,
                            }
                          }}
                        />
                      );
                    }}
                    renderTags={(value, getTagProps) =>
                      value.map((option, index) => {
                        const description = mccDescriptions[option];
                        const chip = (
                          <Chip
                            {...getTagProps({ index })}
                            label={option}
                            sx={{
                              bgcolor: '#222',
                              color: 'white',
                              fontWeight: 600,
                              borderRadius: '4px',
                              height: '26px',
                              '& .MuiChip-deleteIcon': {
                                color: 'white',
                                fontSize: '18px',
                                '&:hover': {
                                  color: 'white',
                                  opacity: 0.7,
                                },
                              },
                            }}
                          />
                        );
                        return description ? (
                          <Tooltip key={option} title={description} arrow>
                            {chip}
                          </Tooltip>
                        ) : (
                          <span key={option}>{chip}</span>
                        );
                      })
                    }
                  />
                </Box>

                {/* Merchant Names */}
                <Box sx={{ mb: 4 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700 }}>
                    Merchant Names
                  </Typography>
                  <Autocomplete
                    multiple
                    freeSolo
                    options={merchantSuggestions}
                    value={selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.merchantNames : formData.singlePurchaseConfig.merchantNames}
                    onChange={(_, newValue) => {
                      if (selectedNotificationType === 'planUpsell') {
                        setFormData({
                          ...formData,
                          planUpsellConfig: {
                            ...formData.planUpsellConfig,
                            merchantNames: newValue,
                          },
                        });
                      } else {
                        setFormData({
                          ...formData,
                          singlePurchaseConfig: {
                            ...formData.singlePurchaseConfig,
                            merchantNames: newValue,
                          },
                        });
                      }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder="Type merchant name and press Enter"
                        helperText="e.g., Airline Services, Hotel Booking, Supermarket"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '4px',
                          },
                        }}
                      />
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
                            height: '26px',
                            '& .MuiChip-deleteIcon': {
                              color: 'white',
                              fontSize: '18px',
                              '&:hover': {
                                color: 'white',
                                opacity: 0.7,
                              },
                            },
                          }}
                        />
                      ))
                    }
                  />
                </Box>

                {/* Minimum Transaction Amount */}
                <Box sx={{ mb: 4 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700 }}>
                    Minimum Transaction Amount
                  </Typography>
                  <TextField
                    type="number"
                    value={selectedNotificationType === 'planUpsell' ? formData.planUpsellConfig.minTransactionAmount : formData.singlePurchaseConfig.minTransactionAmount}
                    onChange={(e) => {
                      if (selectedNotificationType === 'planUpsell') {
                        setFormData({
                          ...formData,
                          planUpsellConfig: {
                            ...formData.planUpsellConfig,
                            minTransactionAmount: e.target.value,
                          },
                        });
                      } else {
                        setFormData({
                          ...formData,
                          singlePurchaseConfig: {
                            ...formData.singlePurchaseConfig,
                            minTransactionAmount: e.target.value,
                          },
                        });
                      }
                    }}
                    fullWidth
                    InputProps={{
                      startAdornment: <InputAdornment position="start">€</InputAdornment>,
                    }}
                    helperText="Trigger will only fire if transaction amount is greater than or equal to this value"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '4px',
                      },
                    }}
                  />
                </Box>

                {/* Summary Box */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    bgcolor: '#f7f7f7',
                    border: '1px solid #e0e0e0',
                    borderRadius: '4px',
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                    Trigger Logic Summary
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '13px', lineHeight: 1.6 }}>
                    Notification will trigger when:
                  </Typography>
                  <Box sx={{ mt: 2, pl: 2, borderLeft: '3px solid #4285f4' }}>
                    <Typography variant="body2" sx={{ fontSize: '13px', mb: 1 }}>
                      {selectedNotificationType === 'planUpsell' ? (
                        <>
                          {formData.planUpsellConfig.mccValues.length > 0 && `MCC in [${formData.planUpsellConfig.mccValues.join(', ')}]`}
                          {formData.planUpsellConfig.mccValues.length > 0 && formData.planUpsellConfig.merchantNames.length > 0 && ', '}
                          {formData.planUpsellConfig.merchantNames.length > 0 && `Merchant in [${formData.planUpsellConfig.merchantNames.join(', ')}]`}
                          {(formData.planUpsellConfig.mccValues.length > 0 || formData.planUpsellConfig.merchantNames.length > 0) && ', '}
                          Amount ≥ €{formData.planUpsellConfig.minTransactionAmount || '0'}
                        </>
                      ) : (
                        <>
                          {formData.singlePurchaseConfig.mccValues.length > 0 && `MCC in [${formData.singlePurchaseConfig.mccValues.join(', ')}]`}
                          {formData.singlePurchaseConfig.mccValues.length > 0 && formData.singlePurchaseConfig.merchantNames.length > 0 && ', '}
                          {formData.singlePurchaseConfig.merchantNames.length > 0 && `Merchant in [${formData.singlePurchaseConfig.merchantNames.join(', ')}]`}
                          {(formData.singlePurchaseConfig.mccValues.length > 0 || formData.singlePurchaseConfig.merchantNames.length > 0) && ', '}
                          Amount ≥ €{formData.singlePurchaseConfig.minTransactionAmount || '0'}
                        </>
                      )}
                    </Typography>
                  </Box>
                </Paper>
              </Box>

              {/* Footer */}
              <Box sx={{ p: 3, borderTop: '1px solid #e0e0e0', display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  onClick={() => setNotificationDrawerOpen(false)}
                  sx={{
                    flex: 1,
                    textTransform: 'none',
                    borderRadius: '4px',
                    fontWeight: 700,
                    height: '36px',
                    borderWidth: '2px',
                    borderColor: '#4285f4',
                    color: '#4285f4',
                    bgcolor: 'white',
                    '&:hover': {
                      borderWidth: '2px',
                      borderColor: '#4285f4',
                      bgcolor: 'white',
                    },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  onClick={() => setNotificationDrawerOpen(false)}
                  sx={{
                    flex: 1,
                    bgcolor: '#4285f4',
                    textTransform: 'none',
                    fontWeight: 700,
                    height: '36px',
                    boxShadow: 'none',
                    '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
                  }}
                >
                  Save Configuration
                </Button>
              </Box>
            </Box>
          )}
        </Drawer>

        {/* Pricing Preview Drawer */}
        <Drawer
          anchor="right"
          open={pricingPreviewOpen}
          onClose={() => setPricingPreviewOpen(false)}
          sx={{
            '& .MuiDrawer-paper': {
              width: '500px',
              boxShadow: '-4px 0 8px rgba(0,0,0,0.1)',
            },
          }}
        >
          {pricingPreviewOpen && (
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
                  Pricing Preview
                </Typography>
                <IconButton
                  onClick={() => setPricingPreviewOpen(false)}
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
                  Simulate final pricing for each plan based on a custom base price. This is a preview only feature.
                </Typography>

                {/* Base Price Input */}
                <TextField
                  label="Base Price (Simulation)"
                  value={previewBasePrice}
                  onChange={(e) => setPreviewBasePrice(e.target.value)}
                  fullWidth
                  type="number"
                  InputProps={{
                    startAdornment: <InputAdornment position="start">€</InputAdornment>,
                  }}
                  sx={{
                    mb: 4,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '4px',
                    },
                  }}
                />

                {/* Individual Plans */}
                {(() => {
                  const individualPlans = ['Free', 'Gold', 'Pro', 'Platinum', 'Individual Custom'];
                  const enabledIndividualPlans = individualPlans.filter(planName => formData.planAvailability[planName]?.enabled);

                  return enabledIndividualPlans.length > 0 && (
                    <Box sx={{ mb: 4 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, fontSize: '14px' }}>
                        Individual Plans
                      </Typography>
                      <Paper elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
                        {enabledIndividualPlans.map((planName, index) => {
                          const plan = formData.planAvailability[planName];
                          const finalPrice = calculateFinalPrice(
                            previewBasePrice,
                            plan.discountType,
                            plan.discountValue
                          );
                          const displayName = planName.includes('Custom') ? 'Custom' : planName;

                          return (
                            <Box
                              key={planName}
                              sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                p: 2,
                                borderBottom: index < enabledIndividualPlans.length - 1 ? '1px solid #e0e0e0' : 'none',
                              }}
                            >
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '13px' }}>
                                  {displayName}
                                </Typography>
                                <Typography variant="caption" sx={{ color: '#666', fontSize: '12px' }}>
                                  {plan.discountType === 'percentage'
                                    ? `${plan.discountValue}% discount`
                                    : plan.discountType === 'fixed'
                                    ? `€${plan.discountValue} discount`
                                    : 'No discount'
                                  }
                                </Typography>
                              </Box>
                              <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '16px', color: '#1f7635' }}>
                                €{finalPrice}
                              </Typography>
                            </Box>
                          );
                        })}
                      </Paper>
                    </Box>
                  );
                })()}

                {/* Business Plans */}
                {(() => {
                  const businessPlans = ['Smart', 'Enterprise', 'Business Custom'];
                  const enabledBusinessPlans = businessPlans.filter(planName => formData.planAvailability[planName]?.enabled);

                  return enabledBusinessPlans.length > 0 && (
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, fontSize: '14px' }}>
                        Business Plans
                      </Typography>
                      <Paper elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
                        {enabledBusinessPlans.map((planName, index) => {
                          const plan = formData.planAvailability[planName];
                          const finalPrice = calculateFinalPrice(
                            previewBasePrice,
                            plan.discountType,
                            plan.discountValue
                          );
                          const displayName = planName.includes('Custom') ? 'Custom' : planName;

                          return (
                            <Box
                              key={planName}
                              sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                p: 2,
                                borderBottom: index < enabledBusinessPlans.length - 1 ? '1px solid #e0e0e0' : 'none',
                              }}
                            >
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '13px' }}>
                                  {displayName}
                                </Typography>
                                <Typography variant="caption" sx={{ color: '#666', fontSize: '12px' }}>
                                  {plan.discountType === 'percentage'
                                    ? `${plan.discountValue}% discount`
                                    : plan.discountType === 'fixed'
                                    ? `€${plan.discountValue} discount`
                                    : 'No discount'
                                  }
                                </Typography>
                              </Box>
                              <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '16px', color: '#1f7635' }}>
                                €{finalPrice}
                              </Typography>
                            </Box>
                          );
                        })}
                      </Paper>
                    </Box>
                  );
                })()}

                {/* No plans enabled message */}
                {(() => {
                  const allPlans = ['Free', 'Gold', 'Pro', 'Platinum', 'Individual Custom', 'Smart', 'Enterprise', 'Business Custom'];
                  const hasAnyEnabled = allPlans.some(planName => formData.planAvailability[planName]?.enabled);

                  return !hasAnyEnabled && (
                    <Alert severity="info" sx={{ borderRadius: '4px' }}>
                      No plans are currently enabled. Enable at least one plan to preview pricing.
                    </Alert>
                  );
                })()}
              </Box>

              {/* Footer */}
              <Box sx={{ p: 3, borderTop: '1px solid #e0e0e0' }}>
                <Button
                  variant="contained"
                  onClick={() => setPricingPreviewOpen(false)}
                  fullWidth
                  sx={{
                    bgcolor: '#4285f4',
                    textTransform: 'none',
                    fontWeight: 700,
                    height: '40px',
                    boxShadow: 'none',
                    borderRadius: '4px',
                    '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
                  }}
                >
                  Close Preview
                </Button>
              </Box>
            </Box>
          )}
        </Drawer>
      </Box>
    </Box>
  );
}
