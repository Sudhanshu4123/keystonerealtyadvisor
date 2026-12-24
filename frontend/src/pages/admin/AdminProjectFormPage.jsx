import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  Building2, Save, ArrowLeft, Plus, Trash2, Check,
  MapPin, IndianRupee, ShieldCheck, FileText, Camera,
  Sparkles, Layers, Video, FileCheck, CheckCircle2, Star,
  Lock, Fingerprint, Dumbbell, ArrowUpDown, Droplets,
  Waves, Car, BatteryCharging, Zap, Shield, Home,
  Wifi, Coffee, Sliders, Activity, Sun, Heart, TrendingUp
} from 'lucide-react';
import { projectService } from '../../services/projectService';
import { developerService } from '../../services/developerService';
import { useToast } from '../../hooks/useToast';
import ImageUploader from '../../components/admin/ImageUploader';
import { formatIndianCurrency } from '../../utils/formatters';

const AMENITY_SECTIONS = [
  {
    title: 'Security Amenities',
    items: [
      { label: 'CCTV', icon: Camera },
      { label: 'Gated Community', icon: Lock },
      { label: 'Security', icon: ShieldCheck },
      { label: 'Biometric', icon: Fingerprint },
      { label: 'Intercom', icon: Shield },
    ]
  },
  {
    title: 'Top Amenities',
    items: [
      { label: 'Gym', icon: Dumbbell },
      { label: 'Lift', icon: ArrowUpDown },
      { label: 'Regular Water Supply', icon: Droplets },
      { label: 'Swimming Pool', icon: Waves },
      { label: 'Reserved Parking', icon: Car },
      { label: 'Power Backup', icon: BatteryCharging },
      { label: 'Clubhouse', icon: Building2 },
      { label: 'Park / Garden', icon: Sparkles },
      { label: 'Kids Play Area', icon: Home },
      { label: 'Jogging Track', icon: Activity },
    ]
  },
  {
    title: 'Recreation & Sports',
    items: [
      { label: 'Tennis Court', icon: Sliders },
      { label: 'Badminton Court', icon: Activity },
      { label: 'TT Table', icon: Sliders },
      { label: 'Party Hall', icon: Sparkles },
      { label: 'Spa & Wellness', icon: Heart },
      { label: 'Yoga Deck', icon: Sun },
    ]
  },
  {
    title: 'Services & Infrastructure',
    items: [
      { label: 'EV Charging', icon: BatteryCharging },
      { label: 'Rainwater Harvesting', icon: Droplets },
      { label: 'Solar Lighting', icon: Sun },
      { label: 'Internet/Wi-Fi Connectivity', icon: Wifi },
      { label: 'Cafeteria & Lounge', icon: Coffee },
    ]
  }
];

export default function AdminProjectFormPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const preselectedDeveloperId = searchParams.get('developerId') || '';
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { success, error, info } = useToast();

  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [developersList, setDevelopersList] = useState([]);

  // Core Form Data
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    projectType: '',
    status: '',
    shortDescription: '',
    description: '',
    developerId: '',
    builderName: '',
    reraNumber: '',
    possessionDate: '',
    launchDate: '',
    projectArea: '',
    totalTowers: '',
    totalUnits: '',
    sizeRange: '',
    brochureUrl: '',
    // Location
    address: '',
    locality: '',
    city: '',
    state: 'Haryana',
    country: 'India',
    pincode: '',
    latitude: '',
    longitude: '',
    mapUrl: '',
    // Pricing
    minPrice: '',
    maxPrice: '',
    pricePerSqft: '',
    priceType: 'Base Price',
    maintenanceCharges: '',
    bookingAmount: '',
    // Media & SEO
    coverImageUrl: '',
    seoTitle: '',
    seoDescription: '',
    isFeatured: false,
  });

  const [projectCategory, setProjectCategory] = useState('');

  // Images state
  const [existingImages, setExistingImages] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);

  // Selected Amenities (names)
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [customAmenityInput, setCustomAmenityInput] = useState('');

  // Highlights list
  const [highlightsList, setHighlightsList] = useState([]);
  const [newHighlightTitle, setNewHighlightTitle] = useState('');
  const [newHighlightDesc, setNewHighlightDesc] = useState('');

  // Configurations list
  const [configurationsList, setConfigurationsList] = useState([]);
  const [newConfig, setNewConfig] = useState({
    name: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    areaUnit: 'SQFT',
    price: '',
    availabilityStatus: 'Available',
    description: ''
  });

  // Floor Plans list
  const [floorPlansList, setFloorPlansList] = useState([]);
  const [newFloorPlan, setNewFloorPlan] = useState({
    title: '',
    configurationName: '',
    area: '',
    areaUnit: 'SQFT',
    description: '',
    imageUrl: '',
    file: null
  });

  // Technical Specifications list
  const [specificationsList, setSpecificationsList] = useState([]);
  const [newSpec, setNewSpec] = useState({
    category: 'FLOORING',
    title: '',
    details: ''
  });

  // Construction Phases & RERA
  const [phasesList, setPhasesList] = useState([]);
  const [newPhase, setNewPhase] = useState({
    name: '',
    towers: '',
    rera: '',
    status: 'Ready To Move'
  });

  // Why Consider This Project
  const [whyConsiderList, setWhyConsiderList] = useState([]);
  const [newWhyConsider, setNewWhyConsider] = useState('');

  // Price Insights
  const [priceInsights, setPriceInsights] = useState({
    avgRate: '',
    localityRate: '',
    localityName: '',
    oneYearGrowth: '',
    threeYearGrowth: '',
    localityOneYear: '',
    localityThreeYear: '',
    startingPriceLabel: ''
  });

  // Connectivity & Nearby Landmarks
  const [highwaysList, setHighwaysList] = useState([]);
  const [newHighway, setNewHighway] = useState({ name: '', detail: '' });
  const [nearbyList, setNearbyList] = useState([]);
  const [newNearby, setNewNearby] = useState({ category: 'Schools & Education', itemsText: '' });

  // Videos
  const [videoList, setVideoList] = useState([]);
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newVideoTitle, setNewVideoTitle] = useState('');

  // Brochure
  const [brochureFile, setBrochureFile] = useState(null);
  const [existingDocuments, setExistingDocuments] = useState([]);

  // Pill button styling helper
  const pillSelectStyle = (isActive) => ({
    padding: '0.5rem 1.25rem',
    borderRadius: 'var(--radius-full)',
    border: isActive ? '1.5px solid var(--color-gold-500)' : '1px solid var(--border-color)',
    backgroundColor: isActive ? '#FEF3C7' : '#FFFFFF',
    color: isActive ? 'var(--color-gold-700)' : 'var(--text-primary)',
    fontWeight: isActive ? 600 : 500,
    fontSize: '0.875rem',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  });

  // Load developers list & preselect ?developerId= when creating a project under a company
  useEffect(() => {
    let active = true;
    developerService.getAdminDevelopers()
      .then((list) => {
        if (!active) return;
        const devs = Array.isArray(list) ? list : [];
        setDevelopersList(devs);
        if (!isEditMode && preselectedDeveloperId) {
          const matched = devs.find((d) => String(d.id) === String(preselectedDeveloperId));
          if (matched) {
            setFormData((prev) => ({
              ...prev,
              developerId: String(matched.id),
              builderName: prev.builderName || matched.name || '',
            }));
          }
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, [isEditMode, preselectedDeveloperId]);

  // Load project details if in Edit Mode
  useEffect(() => {
    if (isEditMode) {
      const fetchProjectDetails = async () => {
        setLoading(true);
        try {
          const res = await projectService.getAdminProjectById(id);
          const data = res?.data || res;
          if (data) {
            setFormData({
              name: data.name || '',
              slug: data.slug || '',
              projectType: data.projectType || 'RESIDENTIAL',
              status: data.status || 'UNDER_CONSTRUCTION',
              shortDescription: data.shortDescription || '',
              description: data.description || '',
              developerId: data.developerId != null ? String(data.developerId) : '',
              builderName: data.builderName || '',
              reraNumber: data.reraNumber || '',
              possessionDate: data.possessionDate || '',
              launchDate: data.launchDate || '',
              projectArea: data.projectArea || '',
              totalTowers: data.totalTowers || '',
              totalUnits: data.totalUnits || '',
              sizeRange: data.sizeRange || '',
              brochureUrl: data.brochureUrl || '',
              address: data.address || '',
              locality: data.locality || '',
              city: data.city || '',
              state: data.state || 'Haryana',
              country: data.country || 'India',
              pincode: data.pincode || '',
              latitude: data.latitude != null ? String(data.latitude) : '',
              longitude: data.longitude != null ? String(data.longitude) : '',
              mapUrl: data.mapUrl || '',
              minPrice: data.minPrice != null ? String(data.minPrice) : '',
              maxPrice: data.maxPrice != null ? String(data.maxPrice) : '',
              pricePerSqft: data.pricePerSqft != null ? String(data.pricePerSqft) : '',
              priceType: data.priceType || 'Base Price',
              maintenanceCharges: data.maintenanceCharges || '',
              bookingAmount: data.bookingAmount || '',
              coverImageUrl: data.coverImageUrl || '',
              seoTitle: data.seoTitle || '',
              seoDescription: data.seoDescription || '',
              isFeatured: Boolean(data.isFeatured),
            });

            const currentType = data.projectType || 'RESIDENTIAL';
            if (['COMMERCIAL', 'MIXED_USE', 'INDUSTRIAL'].includes(currentType)) {
              setProjectCategory('Commercial Property');
            } else {
              setProjectCategory('Residential Property');
            }

            setExistingImages(data.images || []);
            setExistingDocuments(data.documents || []);
            setVideoList(data.videos || []);
            setConfigurationsList(data.configurations || []);
            setHighlightsList(data.highlights || []);
            setFloorPlansList(data.floorPlans || []);
            setSpecificationsList(data.specifications || []);

            const parseJsonSafe = (raw) => {
              if (!raw || typeof raw !== 'string') return null;
              try { return JSON.parse(raw); } catch { return null; }
            };
            const loadedPhases = Array.isArray(data.phases) ? data.phases : parseJsonSafe(data.phasesJson);
            if (Array.isArray(loadedPhases)) setPhasesList(loadedPhases);

            const loadedWhy = Array.isArray(data.whyConsider) ? data.whyConsider : parseJsonSafe(data.whyConsiderJson);
            if (Array.isArray(loadedWhy)) setWhyConsiderList(loadedWhy);

            const loadedInsights = data.priceInsights || parseJsonSafe(data.priceInsightsJson);
            if (loadedInsights && typeof loadedInsights === 'object') {
              setPriceInsights({
                avgRate: loadedInsights.avgRate ?? '',
                localityRate: loadedInsights.localityRate ?? '',
                localityName: loadedInsights.localityName || '',
                oneYearGrowth: loadedInsights.oneYearGrowth || '',
                threeYearGrowth: loadedInsights.threeYearGrowth || '',
                localityOneYear: loadedInsights.localityOneYear || '',
                localityThreeYear: loadedInsights.localityThreeYear || '',
                startingPriceLabel: loadedInsights.startingPriceLabel || ''
              });
            }

            const loadedConn = data.connectivity || parseJsonSafe(data.connectivityJson);
            if (loadedConn && typeof loadedConn === 'object') {
              if (Array.isArray(loadedConn.highways)) setHighwaysList(loadedConn.highways);
              if (Array.isArray(loadedConn.nearby)) {
                setNearbyList(loadedConn.nearby.map((n) => ({
                  category: n.category || 'Landmarks',
                  itemsText: Array.isArray(n.items) ? n.items.join(', ') : (n.itemsText || '')
                })));
              }
            }

            // Set amenities
            if (data.amenities && Array.isArray(data.amenities)) {
              setSelectedAmenities(data.amenities.map(a => a.name));
            }
          }
        } catch (err) {
          error('Failed to load project details.');
        } finally {
          setLoading(false);
        }
      };

      fetchProjectDetails();
    }
  }, [id, isEditMode]);

  // Handle image deletions
  const handleDeleteImage = async (imageId) => {
    if (!id) return;
    try {
      await projectService.deleteProjectImage(imageId);
      setExistingImages((prev) => prev.filter((img) => img.id !== imageId));
      success('Image removed.');
    } catch (err) {
      error('Failed to delete image.');
    }
  };

  // Handle set primary/cover image
  const handleSetPrimary = async (imageId) => {
    if (!id) return;
    try {
      await projectService.setProjectCoverImage(id, imageId);
      setExistingImages((prev) =>
        prev.map((img) => ({
          ...img,
          isPrimary: img.id === imageId || img.isCover,
          isCover: img.id === imageId,
        }))
      );
      success('Cover image updated.');
    } catch (err) {
      error('Failed to set cover image.');
    }
  };

  // Amenities toggle
  const toggleAmenity = (name) => {
    setSelectedAmenities((prev) =>
      prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]
    );
  };

  const handleAddCustomAmenity = () => {
    if (!customAmenityInput.trim()) return;
    const name = customAmenityInput.trim();
    if (!selectedAmenities.includes(name)) {
      setSelectedAmenities((prev) => [...prev, name]);
    }
    setCustomAmenityInput('');
  };

  // Highlights handlers
  const handleAddHighlightItem = () => {
    if (!newHighlightTitle.trim()) return;
    setHighlightsList((prev) => [
      ...prev,
      { title: newHighlightTitle.trim(), description: newHighlightDesc.trim() }
    ]);
    setNewHighlightTitle('');
    setNewHighlightDesc('');
  };

  const handleRemoveHighlightItem = async (index, highlightObj) => {
    if (highlightObj?.id && isEditMode) {
      try {
        await projectService.deleteHighlight(highlightObj.id);
      } catch (e) {
        error('Failed to delete highlight.');
        return;
      }
    }
    setHighlightsList((prev) => prev.filter((_, i) => i !== index));
  };

  // Configurations handlers
  const handleAddConfigItem = () => {
    if (!newConfig.name.trim()) {
      error('Configuration name (e.g. 3 BHK Luxury) is required.');
      return;
    }
    setConfigurationsList((prev) => [...prev, { ...newConfig }]);
    setNewConfig({
      name: '',
      bedrooms: '',
      bathrooms: '',
      area: '',
      areaUnit: 'SQFT',
      price: '',
      availabilityStatus: 'Available',
      description: ''
    });
  };

  // Floor Plan handlers
  const handleAddFloorPlanItem = () => {
    if (!newFloorPlan.title.trim()) return;
    setFloorPlansList((prev) => [...prev, { ...newFloorPlan, title: newFloorPlan.title.trim() }]);
    setNewFloorPlan({ title: '', configurationName: '', area: '', areaUnit: 'SQFT', description: '', imageUrl: '', file: null });
  };

  const handleRemoveFloorPlanItem = async (index, fpObj) => {
    if (fpObj?.id && isEditMode) {
      try {
        await projectService.deleteFloorPlan(fpObj.id);
      } catch {
        error('Failed to delete floor plan.');
        return;
      }
    }
    setFloorPlansList((prev) => prev.filter((_, i) => i !== index));
  };

  // Specification handlers
  const handleAddSpecItem = () => {
    if (!newSpec.title.trim() || !newSpec.details.trim()) return;
    setSpecificationsList((prev) => [...prev, { ...newSpec, title: newSpec.title.trim(), details: newSpec.details.trim() }]);
    setNewSpec({ category: 'FLOORING', title: '', details: '' });
  };

  const handleRemoveSpecItem = async (index, specObj) => {
    if (specObj?.id && isEditMode) {
      try {
        await projectService.deleteSpecification(specObj.id);
      } catch {
        error('Failed to delete specification.');
        return;
      }
    }
    setSpecificationsList((prev) => prev.filter((_, i) => i !== index));
  };

  // Phase, Why Consider & Connectivity handlers
  const handleAddPhaseItem = () => {
    if (!newPhase.name.trim()) return;
    setPhasesList((prev) => [...prev, { ...newPhase, name: newPhase.name.trim() }]);
    setNewPhase({ name: '', towers: '', rera: '', status: 'Ready To Move' });
  };

  const handleAddWhyConsiderItem = () => {
    if (!newWhyConsider.trim()) return;
    setWhyConsiderList((prev) => [...prev, newWhyConsider.trim()]);
    setNewWhyConsider('');
  };

  const handleAddHighwayItem = () => {
    if (!newHighway.name.trim()) return;
    setHighwaysList((prev) => [...prev, { name: newHighway.name.trim(), detail: newHighway.detail.trim() }]);
    setNewHighway({ name: '', detail: '' });
  };

  const handleAddNearbyItem = () => {
    if (!newNearby.category.trim() || !newNearby.itemsText.trim()) return;
    setNearbyList((prev) => [...prev, { category: newNearby.category.trim(), itemsText: newNearby.itemsText.trim() }]);
    setNewNearby({ category: 'Schools & Education', itemsText: '' });
  };

  const handleRemoveConfigItem = async (index, configObj) => {
    if (configObj?.id && isEditMode) {
      try {
        await projectService.deleteConfiguration(configObj.id);
      } catch (e) {
        error('Failed to delete configuration.');
        return;
      }
    }
    setConfigurationsList((prev) => prev.filter((_, i) => i !== index));
  };

  // Video handlers
  const handleAddVideoItem = () => {
    if (!newVideoUrl.trim()) return;
    setVideoList((prev) => [
      ...prev,
      { title: newVideoTitle.trim() || 'Project Video Walkthrough', videoUrl: newVideoUrl.trim(), videoType: 'YOUTUBE' }
    ]);
    setNewVideoUrl('');
    setNewVideoTitle('');
  };

  const handleRemoveVideoItem = async (index, videoObj) => {
    if (videoObj?.id && isEditMode) {
      try {
        await projectService.deleteVideo(videoObj.id);
      } catch (e) {
        error('Failed to delete video.');
        return;
      }
    }
    setVideoList((prev) => prev.filter((_, i) => i !== index));
  };

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      error('Please enter the Project Name.');
      return;
    }
    if (!projectCategory) {
      error('Please select Project Category.');
      return;
    }
    if (!formData.projectType) {
      error('Please select Project Sub Category.');
      return;
    }
    if (!formData.status) {
      error('Please select Construction & Launch Status.');
      return;
    }
    if (!formData.locality.trim() || !formData.city.trim()) {
      error('Please enter City and Locality.');
      return;
    }

    const hasPriceInsights = Object.values(priceInsights).some((v) => String(v ?? '').trim() !== '');
    const formattedConnectivity = {
      highways: highwaysList,
      nearby: nearbyList.map((n) => ({
        category: n.category,
        items: String(n.itemsText || '').split(',').map((s) => s.trim()).filter(Boolean)
      })).filter((n) => n.items.length > 0)
    };
    const hasConnectivity = formattedConnectivity.highways.length > 0 || formattedConnectivity.nearby.length > 0;

    const payload = {
      ...formData,
      name: formData.name.trim(),
      slug: formData.slug.trim() || undefined,
      developerId: formData.developerId ? Number(formData.developerId) : null,
      brochureUrl: formData.brochureUrl?.trim() || null,
      minPrice: formData.minPrice ? parseFloat(formData.minPrice) : null,
      maxPrice: formData.maxPrice ? parseFloat(formData.maxPrice) : null,
      pricePerSqft: formData.pricePerSqft ? parseFloat(formData.pricePerSqft) : null,
      latitude: formData.latitude ? parseFloat(formData.latitude) : null,
      longitude: formData.longitude ? parseFloat(formData.longitude) : null,
      whyConsiderJson: whyConsiderList.length > 0 ? JSON.stringify(whyConsiderList) : null,
      phasesJson: phasesList.length > 0 ? JSON.stringify(phasesList) : null,
      priceInsightsJson: hasPriceInsights ? JSON.stringify({
        ...priceInsights,
        avgRate: priceInsights.avgRate ? Number(priceInsights.avgRate) : null,
        localityRate: priceInsights.localityRate ? Number(priceInsights.localityRate) : null,
      }) : null,
      connectivityJson: hasConnectivity ? JSON.stringify(formattedConnectivity) : null,
    };

    setSubmitting(true);
    try {
      let projectId = id;

      if (isEditMode) {
        await projectService.updateProject(id, payload);
        success('Project updated successfully.');
      } else {
        const res = await projectService.createProject(payload);
        const created = res?.data || res;
        projectId = created.id;
        success('Project created successfully.');
      }

      // Upload Images if any selected
      if (selectedFiles.length > 0 && projectId) {
        setUploadingImages(true);
        try {
          await projectService.uploadProjectImages(projectId, selectedFiles, 'GALLERY', true);
          success('Images uploaded successfully.');
        } catch (imgErr) {
          error('Project saved, but some images failed to upload.');
        }
      }

      // Upload Brochure Document if selected
      if (brochureFile && projectId) {
        try {
          const docData = new FormData();
          docData.append('file', brochureFile);
          docData.append('documentName', `${formData.name} Brochure`);
          docData.append('documentType', 'BROCHURE');
          docData.append('isPublic', true);
          await projectService.uploadProjectDocument(projectId, docData);
        } catch (docErr) {
          // non-critical
        }
      }

      // Save Amenities if new project
      if (!isEditMode && projectId && selectedAmenities.length > 0) {
        for (const amenName of selectedAmenities) {
          try {
            await projectService.addAmenity(projectId, { name: amenName, category: 'RECREATION' });
          } catch (e) {
            // ignore item error
          }
        }
      }

      // Save Highlights without id (new or added in edit mode)
      if (projectId && highlightsList.length > 0) {
        for (const hl of highlightsList.filter((item) => !item.id)) {
          try {
            await projectService.addHighlight(projectId, hl);
          } catch (e) {
            // ignore
          }
        }
      }

      // Save Configurations without id
      if (projectId && configurationsList.length > 0) {
        for (const cfg of configurationsList.filter((item) => !item.id)) {
          try {
            await projectService.addConfiguration(projectId, {
              ...cfg,
              bedrooms: cfg.bedrooms ? parseInt(cfg.bedrooms, 10) : null,
              bathrooms: cfg.bathrooms ? parseInt(cfg.bathrooms, 10) : null,
              area: cfg.area ? parseFloat(cfg.area) : null,
              price: cfg.price ? parseFloat(cfg.price) : null,
            });
          } catch (e) {
            // ignore
          }
        }
      }

      // Save Floor Plans without id
      if (projectId && floorPlansList.length > 0) {
        for (const fp of floorPlansList.filter((item) => !item.id)) {
          try {
            const fpData = new FormData();
            fpData.append('title', fp.title);
            if (fp.configurationName) fpData.append('configurationName', fp.configurationName);
            if (fp.area) fpData.append('area', fp.area);
            fpData.append('areaUnit', fp.areaUnit || 'SQFT');
            if (fp.description) fpData.append('description', fp.description);
            if (fp.imageUrl) fpData.append('imageUrl', fp.imageUrl);
            if (fp.file) fpData.append('file', fp.file);
            await projectService.addFloorPlan(projectId, fpData);
          } catch (e) {
            // ignore
          }
        }
      }

      // Save Specifications without id
      if (projectId && specificationsList.length > 0) {
        for (const sp of specificationsList.filter((item) => !item.id)) {
          try {
            await projectService.addSpecification(projectId, sp);
          } catch (e) {
            // ignore
          }
        }
      }

      // Save Videos without id
      if (projectId && videoList.length > 0) {
        for (const v of videoList.filter((item) => !item.id)) {
          try {
            await projectService.addVideo(projectId, v);
          } catch (e) {
            // ignore
          }
        }
      }

      navigate('/admin/projects');
    } catch (err) {
      error(err.response?.data?.message || err.message || 'Failed to save project.');
    } finally {
      setSubmitting(false);
      setUploadingImages(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <div style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
          Loading project data...
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '1.5rem 1rem 4rem' }}>
      
      {/* Top Back Navigation */}
      <div style={{ marginBottom: '1.5rem' }}>
        <Link
          to="/admin/projects"
          className="btn btn-outline btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <ArrowLeft size={16} />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* SINGLE UNIFIED WHITE CARD CONTAINER */}
      <div
        className="card"
        style={{
          padding: '2.5rem',
          backgroundColor: '#FFFFFF',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
          borderRadius: 'var(--radius-lg)'
        }}
      >
        {/* Header Title */}
        <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ color: 'var(--color-gold-600)', fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Project Management
              </span>
              <h1 style={{ fontSize: '1.625rem', fontWeight: 700, margin: '0.25rem 0 0' }}>
                {isEditMode ? `Edit Project: ${formData.name || `#${id}`}` : 'Create Real Estate Project'}
              </h1>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {/* 1. PROJECT CATEGORY & SUB CATEGORY */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label className="form-label" style={{ fontWeight: 600, marginBottom: '0.5rem', display: 'block', color: 'var(--text-primary)' }}>
                Project Category : *
              </label>
              <select
                className="form-control"
                value={projectCategory}
                onChange={(e) => {
                  const cat = e.target.value;
                  setProjectCategory(cat);
                  if (cat === 'Commercial Property') {
                    setFormData({ ...formData, projectType: 'COMMERCIAL' });
                  } else if (cat === 'Residential Property') {
                    setFormData({ ...formData, projectType: 'RESIDENTIAL' });
                  } else {
                    setFormData({ ...formData, projectType: '' });
                  }
                }}
                style={{
                  width: '100%',
                  padding: '0.6875rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: '#FFFFFF',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <option value="">Select Category</option>
                <option value="Residential Property">Residential Property</option>
                <option value="Commercial Property">Commercial Property</option>
              </select>
            </div>

            <div>
              <label className="form-label" style={{ fontWeight: 600, marginBottom: '0.5rem', display: 'block', color: 'var(--text-primary)' }}>
                Project Sub Category : *
              </label>
              <select
                className="form-control"
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                disabled={!projectCategory}
                style={{
                  width: '100%',
                  padding: '0.6875rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: !projectCategory ? 'var(--bg-secondary)' : '#FFFFFF',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: !projectCategory ? 'not-allowed' : 'pointer',
                  outline: 'none',
                }}
              >
                <option value="">Select Sub Category</option>
                {projectCategory === 'Residential Property' && (
                  <>
                    <option value="BUILDER_FLOOR">Builder Floor</option>
                    <option value="FARM_HOUSE">Farm House</option>
                    <option value="FLATS_APARTMENTS">Flats & Apartments</option>
                    <option value="INDEPENDENT_HOUSE">Independent House</option>
                    <option value="PENTHOUSE">Penthouse</option>
                    <option value="RESIDENTIAL_PLOT">Residential Plot</option>
                    <option value="STUDIO_APARTMENT">Studio Apartments</option>
                    <option value="VILLA">Villa</option>
                  </>
                )}
                {projectCategory === 'Commercial Property' && (
                  <>
                    <option value="AGRICULTURAL_LAND">Agricultural/Farm Land</option>
                    <option value="BANQUET_HALL">Banquet Hall & Guest House</option>
                    <option value="BUSINESS_CENTER">Business Center</option>
                    <option value="COMMERCIAL_LAND">Commercial Lands /Inst. Land</option>
                    <option value="COMMERCIAL_SHOPS">Commercial Shops</option>
                    <option value="FACTORY_INDUSTRIAL">Factory / Industrial Building</option>
                    <option value="HOTEL_RESTAURANT">Hotel & Restaurant</option>
                    <option value="INDUSTRIAL_LAND">Industrial Land / Plot</option>
                    <option value="OFFICE_SPACE">Office Space</option>
                    <option value="SHOWROOMS">Showrooms</option>
                    <option value="WAREHOUSE_GODOWN">Warehouse/Godown</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {/* 2. PROJECT STATUS */}
          <div>
            <label className="form-label" style={{ fontWeight: 600, marginBottom: '0.5rem', display: 'block', color: 'var(--text-primary)' }}>
              Construction & Launch Status : *
            </label>
            <select
              className="form-control"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              style={{
                width: '100%',
                maxWidth: '400px',
                padding: '0.6875rem 1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                backgroundColor: '#FFFFFF',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              <option value="">Select Status</option>
              <option value="UNDER_CONSTRUCTION">Under Construction</option>
              <option value="READY_TO_MOVE">Ready to Move</option>
              <option value="PUBLISHED">Published (Active)</option>
              <option value="COMPLETED">Completed</option>
              <option value="SOLD_OUT">Sold Out</option>
              <option value="DRAFT">Draft (Hidden)</option>
            </select>
          </div>

          {/* 3. BASIC & DEVELOPER DETAILS */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Building2 size={18} color="var(--color-gold-600)" />
              <span>Project & Developer Details</span>
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="proj-name">Project Name *</label>
                <input
                  id="proj-name"
                  type="text"
                  required
                  className="form-control"
                  placeholder="e.g. Keystone Skyvillas, Godrej Aristocrat"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <label className="form-label" htmlFor="proj-developer" style={{ marginBottom: 0 }}>Company / Developer</label>
                  <Link to="/admin/developers" style={{ fontSize: '0.75rem', color: 'var(--color-gold-600)', fontWeight: 600 }}>
                    + Manage Companies
                  </Link>
                </div>
                <select
                  id="proj-developer"
                  className="form-control"
                  value={formData.developerId}
                  onChange={(e) => {
                    const selectedId = e.target.value;
                    const matched = developersList.find((d) => String(d.id) === selectedId);
                    setFormData({
                      ...formData,
                      developerId: selectedId,
                      builderName: matched ? matched.name : formData.builderName,
                    });
                  }}
                >
                  <option value="">-- Select Registered Company (optional) --</option>
                  {developersList.map((dev) => (
                    <option key={dev.id} value={String(dev.id)}>
                      {dev.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-builder">Builder / Developer Display Name</label>
                <input
                  id="proj-builder"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Keystone Developers, DLF, Godrej"
                  value={formData.builderName}
                  onChange={(e) => setFormData({ ...formData, builderName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-rera">RERA Registration Number</label>
                <input
                  id="proj-rera"
                  type="text"
                  className="form-control"
                  placeholder="e.g. RC/REP/HARERA/GGM/2024/01"
                  value={formData.reraNumber}
                  onChange={(e) => setFormData({ ...formData, reraNumber: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-launch">Launch Date</label>
                <input
                  id="proj-launch"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Q1 2024 or Jan 2024"
                  value={formData.launchDate}
                  onChange={(e) => setFormData({ ...formData, launchDate: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-possession">Possession Date</label>
                <input
                  id="proj-possession"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Dec 2027 or Ready to Move"
                  value={formData.possessionDate}
                  onChange={(e) => setFormData({ ...formData, possessionDate: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-area">Project Land Area</label>
                <input
                  id="proj-area"
                  type="text"
                  className="form-control"
                  placeholder="e.g. 5.0125 Acres (72 Plots)"
                  value={formData.projectArea}
                  onChange={(e) => setFormData({ ...formData, projectArea: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-towers">Towers &amp; Structure</label>
                <input
                  id="proj-towers"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Stilt + 4 Floors (4 Blocks)"
                  value={formData.totalTowers}
                  onChange={(e) => setFormData({ ...formData, totalTowers: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-units">Total Project Inventory</label>
                <input
                  id="proj-units"
                  type="text"
                  className="form-control"
                  placeholder="e.g. 288 Independent Floors"
                  value={formData.totalUnits}
                  onChange={(e) => setFormData({ ...formData, totalUnits: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-sizes">Floor Size Range</label>
                <input
                  id="proj-sizes"
                  type="text"
                  className="form-control"
                  placeholder="e.g. 1050 - 2114 sq.ft."
                  value={formData.sizeRange}
                  onChange={(e) => setFormData({ ...formData, sizeRange: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* 4. LOCATION DETAILS */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <MapPin size={18} color="var(--color-gold-600)" />
              <span>Location & Connectivity</span>
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="proj-city">City *</label>
                <input
                  id="proj-city"
                  type="text"
                  required
                  className="form-control"
                  placeholder="e.g. Gurgaon, Delhi, Noida, Mumbai"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-locality">Locality / Sector *</label>
                <input
                  id="proj-locality"
                  type="text"
                  required
                  className="form-control"
                  placeholder="e.g. Sector 54, Golf Course Extension Road"
                  value={formData.locality}
                  onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-address">Full Address / Landmark</label>
                <input
                  id="proj-address"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Opp. Horizon Center, Golf Course Road"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-state">State</label>
                <input
                  id="proj-state"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Haryana, Delhi NCR, Maharashtra"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-pincode">Pincode</label>
                <input
                  id="proj-pincode"
                  type="text"
                  className="form-control"
                  placeholder="e.g. 122002"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-mapurl">Google Map Link / Embed URL</label>
                <input
                  id="proj-mapurl"
                  type="url"
                  className="form-control"
                  placeholder="https://maps.google.com/..."
                  value={formData.mapUrl}
                  onChange={(e) => setFormData({ ...formData, mapUrl: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* 5. PRICING & FINANCIALS */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <IndianRupee size={18} color="var(--color-gold-600)" />
              <span>Pricing & Investment Range</span>
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="proj-minprice">Starting / Minimum Price (₹)</label>
                <input
                  id="proj-minprice"
                  type="number"
                  className="form-control"
                  placeholder="e.g. 15000000 (1.5 Cr)"
                  value={formData.minPrice}
                  onChange={(e) => setFormData({ ...formData, minPrice: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-maxprice">Maximum Price (₹)</label>
                <input
                  id="proj-maxprice"
                  type="number"
                  className="form-control"
                  placeholder="e.g. 45000000 (4.5 Cr)"
                  value={formData.maxPrice}
                  onChange={(e) => setFormData({ ...formData, maxPrice: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-sqft">Price Per Sq.ft (₹)</label>
                <input
                  id="proj-sqft"
                  type="number"
                  className="form-control"
                  placeholder="e.g. 14500"
                  value={formData.pricePerSqft}
                  onChange={(e) => setFormData({ ...formData, pricePerSqft: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-booking">Booking Amount</label>
                <input
                  id="proj-booking"
                  type="text"
                  className="form-control"
                  placeholder="e.g. 10 Lakhs or 10%"
                  value={formData.bookingAmount}
                  onChange={(e) => setFormData({ ...formData, bookingAmount: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-maint">Maintenance Charges</label>
                <input
                  id="proj-maint"
                  type="text"
                  className="form-control"
                  placeholder="e.g. ₹4.5 / sqft/month"
                  value={formData.maintenanceCharges}
                  onChange={(e) => setFormData({ ...formData, maintenanceCharges: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* 6. OVERVIEW & DESCRIPTIONS */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <FileText size={18} color="var(--color-gold-600)" />
              <span>Overview & Description</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="proj-shortdesc">Short Tagline / Summary</label>
                <input
                  id="proj-shortdesc"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Ultra luxury 3 & 4 BHK residences with private terrace and panoramic Aravalli views"
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="proj-desc">Detailed Project Description</label>
                <textarea
                  id="proj-desc"
                  rows={4}
                  className="form-control"
                  placeholder="Describe the architectural design, master plan, high-end specifications, neighborhood advantages, and lifestyle offerings..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* 7. PROJECT PHOTOS & VIDEOS UPLOADER */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Camera size={18} color="var(--color-gold-600)" />
              <span>Project Photos & Videos</span>
            </h3>

            <ImageUploader
              existingImages={existingImages}
              onFilesSelected={(files) => setSelectedFiles((prev) => [...prev, ...files])}
              onDeleteExisting={handleDeleteImage}
              onSetPrimary={handleSetPrimary}
              uploading={uploadingImages}
              title="Managed Project Photos & Videos"
            />

            {/* Selected new files preview badge list */}
            {selectedFiles.length > 0 && (
              <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#F8FAFC', borderRadius: 'var(--radius-sm)', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>
                  Ready to upload ({selectedFiles.length} files selected):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedFiles.map((file, idx) => {
                    const isVid = file.type?.startsWith('video/') || /\.(mp4|mov|webm|mkv|avi|m4v)$/i.test(file.name);
                    return (
                      <div
                        key={idx}
                        style={{
                          fontSize: '0.75rem',
                          padding: '4px 8px',
                          backgroundColor: '#FFFFFF',
                          border: '1px solid #CBD5E1',
                          borderRadius: 'var(--radius-sm)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <span>{isVid ? '🎬' : '📷'} {file.name}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedFiles((prev) => prev.filter((_, i) => i !== idx))}
                          style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', fontWeight: 700, padding: 0 }}
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 8. AMENITIES SELECTION */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                <Sparkles size={18} color="var(--color-gold-600)" />
                <span>Amenities & Lifestyle Features</span>
              </h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
                Select all applicable amenities and features for this development project
              </p>
            </div>

            {/* Categorized Icon Cards (Security, Top, Recreation, Infrastructure) */}
            {AMENITY_SECTIONS.map((section) => (
              <div key={section.title}>
                <label className="form-label" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'block' }}>
                  {section.title}
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.75rem' }}>
                  {section.items.map((item) => {
                    const isSelected = selectedAmenities.includes(item.label);
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        style={{
                          padding: '1rem 0.5rem',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.5rem',
                          borderRadius: 'var(--radius-md)',
                          minHeight: '85px',
                          textAlign: 'center',
                          border: isSelected ? '1.5px solid var(--color-gold-500)' : '1px solid var(--border-color)',
                          backgroundColor: isSelected ? '#FEF3C7' : '#FFFFFF',
                          color: isSelected ? 'var(--color-gold-900)' : 'var(--text-primary)',
                          fontWeight: isSelected ? 600 : 500,
                          cursor: 'pointer',
                          transition: 'all var(--transition-fast)'
                        }}
                        onClick={() => toggleAmenity(item.label)}
                      >
                        <IconComponent size={24} color={isSelected ? 'var(--color-gold-700)' : '#64748B'} />
                        <span style={{ fontSize: '0.8125rem' }}>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Other / Custom Selected Amenities */}
            {selectedAmenities.filter(name => !AMENITY_SECTIONS.some(sec => sec.items.some(it => it.label === name))).length > 0 && (
              <div>
                <label className="form-label" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>
                  Other Selected Amenities
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedAmenities
                    .filter(name => !AMENITY_SECTIONS.some(sec => sec.items.some(it => it.label === name)))
                    .map((name) => (
                      <div
                        key={name}
                        style={{
                          fontSize: '0.8125rem',
                          padding: '0.35rem 0.75rem',
                          backgroundColor: '#FEF3C7',
                          border: '1.5px solid var(--color-gold-500)',
                          borderRadius: 'var(--radius-full)',
                          color: 'var(--color-gold-900)',
                          fontWeight: 600,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <span>{name}</span>
                        <button
                          type="button"
                          onClick={() => toggleAmenity(name)}
                          style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', fontWeight: 700, padding: 0 }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Custom Amenity Adder */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.375rem', display: 'block' }}>
                Add Custom Amenity
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', maxWidth: '420px' }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Helipad, Golf Simulator, Infinity Pool..."
                  value={customAmenityInput}
                  onChange={(e) => setCustomAmenityInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCustomAmenity();
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleAddCustomAmenity}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <Plus size={16} />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>

          {/* 9. KEY HIGHLIGHTS */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <ShieldCheck size={18} color="var(--color-gold-600)" />
              <span>Project Key Highlights</span>
            </h3>

            {highlightsList.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                {highlightsList.map((hl, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.625rem 1rem',
                      backgroundColor: '#F8FAFC',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{hl.title}</div>
                      {hl.description && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{hl.description}</div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveHighlightItem(idx, hl)}
                      style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem', alignItems: 'end' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Highlight Title (e.g. 2 min to Rapid Metro)"
                  value={newHighlightTitle}
                  onChange={(e) => setNewHighlightTitle(e.target.value)}
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Short note (optional)"
                  value={newHighlightDesc}
                  onChange={(e) => setNewHighlightDesc(e.target.value)}
                />
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleAddHighlightItem}
                style={{ height: '40px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
              >
                <Plus size={16} />
                <span>Add Highlight</span>
              </button>
            </div>
          </div>

          {/* 10. UNIT CONFIGURATIONS (BHK Types) */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Layers size={18} color="var(--color-gold-600)" />
              <span>Unit Configurations (BHK Variants)</span>
            </h3>

            {configurationsList.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                {configurationsList.map((cfg, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      backgroundColor: '#F8FAFC',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{cfg.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {cfg.bedrooms ? `${cfg.bedrooms} Bed` : ''} {cfg.bathrooms ? `| ${cfg.bathrooms} Bath` : ''} {cfg.area ? `| ${cfg.area} ${cfg.areaUnit || 'SQFT'}` : ''} {cfg.price ? `| ${formatIndianCurrency(cfg.price)}` : ''}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveConfigItem(idx, cfg)}
                      style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.5rem', alignItems: 'end' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Name (e.g. 3 BHK Luxury)"
                value={newConfig.name}
                onChange={(e) => setNewConfig({ ...newConfig, name: e.target.value })}
              />
              <input
                type="number"
                className="form-control"
                placeholder="BHK (Beds)"
                value={newConfig.bedrooms}
                onChange={(e) => setNewConfig({ ...newConfig, bedrooms: e.target.value })}
              />
              <input
                type="number"
                className="form-control"
                placeholder="Area (Sq.ft)"
                value={newConfig.area}
                onChange={(e) => setNewConfig({ ...newConfig, area: e.target.value })}
              />
              <input
                type="number"
                className="form-control"
                placeholder="Price (₹)"
                value={newConfig.price}
                onChange={(e) => setNewConfig({ ...newConfig, price: e.target.value })}
              />
              <input
                type="text"
                className="form-control"
                placeholder="Room / Layout Description (optional)"
                value={newConfig.description}
                onChange={(e) => setNewConfig({ ...newConfig, description: e.target.value })}
              />
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleAddConfigItem}
                style={{ height: '40px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
              >
                <Plus size={16} />
                <span>Add Unit</span>
              </button>
            </div>
          </div>

          {/* 10B. FLOOR PLANS BUILDER */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Layers size={18} color="var(--color-gold-600)" />
              <span>Floor Plans &amp; Architectural Layouts</span>
            </h3>

            {floorPlansList.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                {floorPlansList.map((fp, idx) => (
                  <div key={fp.id ?? `fp-${idx}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', backgroundColor: '#F8FAFC', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{fp.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {fp.configurationName ? `${fp.configurationName} | ` : ''}{fp.area ? `${fp.area} ${fp.areaUnit || 'SQFT'}` : ''} {fp.description ? `— ${fp.description}` : ''}
                      </div>
                    </div>
                    <button type="button" onClick={() => handleRemoveFloorPlanItem(idx, fp)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.5rem', alignItems: 'end' }}>
              <input type="text" className="form-control" placeholder="Plan Title (e.g. Type A - 3 BHK)" value={newFloorPlan.title} onChange={(e) => setNewFloorPlan({ ...newFloorPlan, title: e.target.value })} />
              <input type="text" className="form-control" placeholder="Config Name (e.g. 3 BHK)" value={newFloorPlan.configurationName} onChange={(e) => setNewFloorPlan({ ...newFloorPlan, configurationName: e.target.value })} />
              <input type="number" className="form-control" placeholder="Area (Sq.ft)" value={newFloorPlan.area} onChange={(e) => setNewFloorPlan({ ...newFloorPlan, area: e.target.value })} />
              <input type="text" className="form-control" placeholder="Image URL (optional)" value={newFloorPlan.imageUrl} onChange={(e) => setNewFloorPlan({ ...newFloorPlan, imageUrl: e.target.value })} />
              <input type="file" accept="image/*" className="form-control" onChange={(e) => setNewFloorPlan({ ...newFloorPlan, file: e.target.files?.[0] || null })} />
              <input type="text" className="form-control" placeholder="Room dimensions / layout details" value={newFloorPlan.description} onChange={(e) => setNewFloorPlan({ ...newFloorPlan, description: e.target.value })} />
              <button type="button" className="btn btn-outline btn-sm" onClick={handleAddFloorPlanItem} style={{ height: '40px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Plus size={16} />
                <span>Add Floor Plan</span>
              </button>
            </div>
          </div>

          {/* 10C. TECHNICAL SPECIFICATIONS */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <FileText size={18} color="var(--color-gold-600)" />
              <span>Technical Specifications &amp; Brands</span>
            </h3>

            {specificationsList.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                {specificationsList.map((sp, idx) => (
                  <div key={sp.id ?? `sp-${idx}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', backgroundColor: '#F8FAFC', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>[{sp.category}] {sp.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{sp.details}</div>
                    </div>
                    <button type="button" onClick={() => handleRemoveSpecItem(idx, sp)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.5rem', alignItems: 'end' }}>
              <select className="form-control" value={newSpec.category} onChange={(e) => setNewSpec({ ...newSpec, category: e.target.value })}>
                <option value="FLOORING">Flooring / Interiors</option>
                <option value="KITCHEN">Modular Kitchen</option>
                <option value="BATHROOM">Toilets &amp; Sanitary</option>
                <option value="STRUCTURE">Structure &amp; Balconies</option>
                <option value="ELECTRICAL">Electrical &amp; Doors</option>
                <option value="GENERAL">General</option>
              </select>
              <input type="text" className="form-control" placeholder="Title (e.g. Drawing & Dining)" value={newSpec.title} onChange={(e) => setNewSpec({ ...newSpec, title: e.target.value })} />
              <input type="text" className="form-control" placeholder="Details & Brands (e.g. Marble flooring, Daikin VRV)" value={newSpec.details} onChange={(e) => setNewSpec({ ...newSpec, details: e.target.value })} />
              <button type="button" className="btn btn-outline btn-sm" onClick={handleAddSpecItem} style={{ height: '40px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Plus size={16} />
                <span>Add Spec</span>
              </button>
            </div>
          </div>

          {/* 10D. CONSTRUCTION PHASES & WHY CONSIDER */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <ShieldCheck size={18} color="var(--color-gold-600)" />
              <span>Construction Phases &amp; Why Consider Points</span>
            </h3>

            {phasesList.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                {phasesList.map((ph, idx) => (
                  <div key={`ph-${idx}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 1rem', backgroundColor: '#F8FAFC', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.84rem' }}>
                      <strong>{ph.name}</strong> — {ph.towers} ({ph.status}) {ph.rera ? `| RERA: ${ph.rera}` : ''}
                    </div>
                    <button type="button" onClick={() => setPhasesList((prev) => prev.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <input type="text" className="form-control" placeholder="Phase Name (e.g. Phase 1 — Feb 2023)" value={newPhase.name} onChange={(e) => setNewPhase({ ...newPhase, name: e.target.value })} />
              <input type="text" className="form-control" placeholder="Towers / Units (e.g. 4 Towers | 2, 3 BHK)" value={newPhase.towers} onChange={(e) => setNewPhase({ ...newPhase, towers: e.target.value })} />
              <input type="text" className="form-control" placeholder="Phase RERA Number" value={newPhase.rera} onChange={(e) => setNewPhase({ ...newPhase, rera: e.target.value })} />
              <input type="text" className="form-control" placeholder="Status (e.g. Ready To Move)" value={newPhase.status} onChange={(e) => setNewPhase({ ...newPhase, status: e.target.value })} />
              <button type="button" className="btn btn-outline btn-sm" onClick={handleAddPhaseItem} style={{ height: '40px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Plus size={16} />
                <span>Add Phase</span>
              </button>
            </div>

            {whyConsiderList.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.75rem' }}>
                {whyConsiderList.map((wc, idx) => (
                  <div key={`wc-${idx}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0.85rem', backgroundColor: '#F8FAFC', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '0.84rem' }}>
                    <span>{wc}</span>
                    <button type="button" onClick={() => setWhyConsiderList((prev) => prev.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="text" className="form-control" placeholder="Why Consider Point (e.g. Designed by Hafeez Contractor)" value={newWhyConsider} onChange={(e) => setNewWhyConsider(e.target.value)} />
              <button type="button" className="btn btn-outline btn-sm" onClick={handleAddWhyConsiderItem} style={{ height: '40px', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Plus size={16} />
                <span>Add Reason</span>
              </button>
            </div>
          </div>

          {/* 10E. PRICE INSIGHTS & CONNECTIVITY LANDMARKS */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <TrendingUp size={18} color="var(--color-gold-600)" />
              <span>Price Insights &amp; Nearby Landmarks</span>
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <input type="number" className="form-control" placeholder="Avg Project Rate (₹/sqft)" value={priceInsights.avgRate} onChange={(e) => setPriceInsights({ ...priceInsights, avgRate: e.target.value })} />
              <input type="number" className="form-control" placeholder="Locality Avg Rate (₹/sqft)" value={priceInsights.localityRate} onChange={(e) => setPriceInsights({ ...priceInsights, localityRate: e.target.value })} />
              <input type="text" className="form-control" placeholder="Locality Name (e.g. Sector 63A)" value={priceInsights.localityName} onChange={(e) => setPriceInsights({ ...priceInsights, localityName: e.target.value })} />
              <input type="text" className="form-control" placeholder="1 Yr Growth (e.g. +46.6%)" value={priceInsights.oneYearGrowth} onChange={(e) => setPriceInsights({ ...priceInsights, oneYearGrowth: e.target.value })} />
              <input type="text" className="form-control" placeholder="3 Yr Growth (e.g. +62.8%)" value={priceInsights.threeYearGrowth} onChange={(e) => setPriceInsights({ ...priceInsights, threeYearGrowth: e.target.value })} />
              <input type="text" className="form-control" placeholder="Starting Price Label (e.g. Starts from ₹2.00 Cr)" value={priceInsights.startingPriceLabel} onChange={(e) => setPriceInsights({ ...priceInsights, startingPriceLabel: e.target.value })} />
            </div>

            {highwaysList.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.75rem' }}>
                {highwaysList.map((hw, idx) => (
                  <div key={`hw-${idx}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0.85rem', backgroundColor: '#F8FAFC', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '0.84rem' }}>
                    <span><strong>{hw.name}</strong> — {hw.detail}</span>
                    <button type="button" onClick={() => setHighwaysList((prev) => prev.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.5rem', marginBottom: '1rem' }}>
              <input type="text" className="form-control" placeholder="Highway / Metro (e.g. Proposed Metro)" value={newHighway.name} onChange={(e) => setNewHighway({ ...newHighway, name: e.target.value })} />
              <input type="text" className="form-control" placeholder="Distance / Time (e.g. 1.5 km / 3 mins)" value={newHighway.detail} onChange={(e) => setNewHighway({ ...newHighway, detail: e.target.value })} />
              <button type="button" className="btn btn-outline btn-sm" onClick={handleAddHighwayItem} style={{ height: '40px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Plus size={16} />
                <span>Add Road/Metro</span>
              </button>
            </div>

            {nearbyList.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.75rem' }}>
                {nearbyList.map((nb, idx) => (
                  <div key={`nb-${idx}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0.85rem', backgroundColor: '#F8FAFC', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '0.84rem' }}>
                    <span><strong>{nb.category}:</strong> {nb.itemsText}</span>
                    <button type="button" onClick={() => setNearbyList((prev) => prev.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr auto', gap: '0.5rem' }}>
              <select className="form-control" value={newNearby.category} onChange={(e) => setNewNearby({ ...newNearby, category: e.target.value })}>
                <option value="Schools & Education">Schools &amp; Education</option>
                <option value="Hospitals & Healthcare">Hospitals &amp; Healthcare</option>
                <option value="Retail & Landmarks">Retail &amp; Landmarks</option>
                <option value="Business Corridors">Business Corridors</option>
              </select>
              <input type="text" className="form-control" placeholder="Comma-separated places (e.g. DPS Int'l, Tagore School 800m)" value={newNearby.itemsText} onChange={(e) => setNewNearby({ ...newNearby, itemsText: e.target.value })} />
              <button type="button" className="btn btn-outline btn-sm" onClick={handleAddNearbyItem} style={{ height: '40px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Plus size={16} />
                <span>Add Nearby</span>
              </button>
            </div>
          </div>

          {/* 11. BROCHURE & VIDEO WALKTHROUGH */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Video size={18} color="var(--color-gold-600)" />
              <span>Brochure & Video Walkthrough</span>
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Project Brochure (PDF) or Brochure URL</label>
                <input
                  type="file"
                  accept=".pdf"
                  className="form-control"
                  onChange={(e) => setBrochureFile(e.target.files?.[0] || null)}
                />
                <input
                  type="text"
                  className="form-control"
                  style={{ marginTop: '0.5rem' }}
                  placeholder="Or paste Brochure PDF URL (/uploads/... or https://...)"
                  value={formData.brochureUrl}
                  onChange={(e) => setFormData({ ...formData, brochureUrl: e.target.value })}
                />
                {brochureFile && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-gold-700)', marginTop: '4px' }}>
                    Selected: {brochureFile.name}
                  </div>
                )}
                {existingDocuments.length > 0 && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Uploaded Documents: {existingDocuments.map(d => d.documentName).join(', ')}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">YouTube Video / Virtual Tour Link</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={handleAddVideoItem}
                  >
                    Add
                  </button>
                </div>
                {videoList.length > 0 && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    {videoList.length} video link(s) registered
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SUBMIT BUTTON BAR */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: '1rem',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '1.75rem',
              marginTop: '1rem'
            }}
          >
            <Link to="/admin/projects" className="btn btn-outline" style={{ minWidth: '100px', textAlign: 'center' }}>
              Cancel
            </Link>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting || uploadingImages}
              style={{
                minWidth: '200px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                fontSize: '0.9375rem',
                fontWeight: 600
              }}
            >
              <Save size={18} />
              <span>
                {submitting || uploadingImages
                  ? 'Saving Project...'
                  : isEditMode
                  ? 'Update Project'
                  : 'Publish Project'}
              </span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
