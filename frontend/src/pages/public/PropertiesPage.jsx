import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { propertyService } from '../../services/propertyService';
import PropertyFilter from '../../components/property/PropertyFilter';
import PropertyGrid from '../../components/property/PropertyGrid';
import Pagination from '../../components/common/Pagination';
import SEO from '../../components/common/SEO';
import Breadcrumbs from '../../components/common/Breadcrumbs';

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState(() => ({
    query: searchParams.get('query') || '',
    city: searchParams.get('city') || '',
    location: searchParams.get('location') || '',
    propertyType: searchParams.get('propertyType') || '',
    propertyCategory: searchParams.get('propertyCategory') || '',
    listingType: searchParams.get('listingType') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    bathrooms: searchParams.get('bathrooms') || '',
    furnished: searchParams.get('furnished') || '',
    status: searchParams.get('status') || '',
    constructionStatus: searchParams.get('constructionStatus') || '',
    postedBy: searchParams.get('postedBy') || '',
    sortBy: searchParams.get('sortBy') || 'createdAt',
    sortDirection: searchParams.get('sortDirection') || 'DESC',
    page: Number(searchParams.get('page')) || 0,
    size: 12,
  }));

  const [properties, setProperties] = useState([]);
  const [pageInfo, setPageInfo] = useState({
    totalPages: 0,
    totalElements: 0,
    hasNext: false,
    hasPrevious: false,
  });
  const [loading, setLoading] = useState(true);

  // Sync state from URL search params when URL changes (e.g. from hero chips or back/forward)
  useEffect(() => {
    const nextQuery = searchParams.get('query') || '';
    const nextCity = searchParams.get('city') || '';
    const nextLocation = searchParams.get('location') || '';
    const nextPropertyType = searchParams.get('propertyType') || '';
    const nextPropertyCategory = searchParams.get('propertyCategory') || '';
    const nextListingType = searchParams.get('listingType') || '';
    const nextMinPrice = searchParams.get('minPrice') || '';
    const nextMaxPrice = searchParams.get('maxPrice') || '';
    const nextBedrooms = searchParams.get('bedrooms') || '';
    const nextBathrooms = searchParams.get('bathrooms') || '';
    const nextFurnished = searchParams.get('furnished') || '';
    const nextStatus = searchParams.get('status') || '';
    const nextConstructionStatus = searchParams.get('constructionStatus') || '';
    const nextPostedBy = searchParams.get('postedBy') || '';
    const nextSortBy = searchParams.get('sortBy') || 'createdAt';
    const nextSortDirection = searchParams.get('sortDirection') || 'DESC';
    const nextPage = Number(searchParams.get('page')) || 0;

    setFilters((prev) => {
      if (
        prev.query === nextQuery &&
        prev.city === nextCity &&
        prev.location === nextLocation &&
        prev.propertyType === nextPropertyType &&
        prev.propertyCategory === nextPropertyCategory &&
        prev.listingType === nextListingType &&
        prev.minPrice === nextMinPrice &&
        prev.maxPrice === nextMaxPrice &&
        prev.bedrooms === nextBedrooms &&
        prev.bathrooms === nextBathrooms &&
        prev.furnished === nextFurnished &&
        prev.status === nextStatus &&
        prev.constructionStatus === nextConstructionStatus &&
        prev.postedBy === nextPostedBy &&
        prev.sortBy === nextSortBy &&
        prev.sortDirection === nextSortDirection &&
        prev.page === nextPage
      ) {
        return prev;
      }
      return {
        ...prev,
        query: nextQuery,
        city: nextCity,
        location: nextLocation,
        propertyType: nextPropertyType,
        propertyCategory: nextPropertyCategory,
        listingType: nextListingType,
        minPrice: nextMinPrice,
        maxPrice: nextMaxPrice,
        bedrooms: nextBedrooms,
        bathrooms: nextBathrooms,
        furnished: nextFurnished,
        status: nextStatus,
        constructionStatus: nextConstructionStatus,
        postedBy: nextPostedBy,
        sortBy: nextSortBy,
        sortDirection: nextSortDirection,
        page: nextPage,
      };
    });
  }, [searchParams]);

  useEffect(() => {
    async function fetchProperties() {
      setLoading(true);
      try {
        const res = await propertyService.searchProperties(filters);
        if (res.success && res.data) {
          setProperties(res.data.content || []);
          setPageInfo({
            totalPages: res.data.totalPages,
            totalElements: res.data.totalElements,
            hasNext: res.data.hasNext,
            hasPrevious: res.data.hasPrevious,
          });
        }
      } catch (err) {
        console.error('Failed to search properties:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProperties();
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    const params = new URLSearchParams();
    Object.keys(newFilters).forEach((key) => {
      if (newFilters[key] !== '' && newFilters[key] !== null && newFilters[key] !== undefined && key !== 'size') {
        params.set(key, newFilters[key]);
      }
    });
    setSearchParams(params);
  };

  const handleResetFilters = () => {
    const defaultFilters = {
      query: '',
      city: '',
      location: '',
      propertyType: '',
      listingType: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      furnished: '',
      status: '',
      sortBy: 'createdAt',
      sortDirection: 'DESC',
      page: 0,
      size: 12,
    };
    setFilters(defaultFilters);
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    const updated = { ...filters, page: newPage };
    setFilters(updated);
    const params = new URLSearchParams();
    Object.keys(updated).forEach((key) => {
      if (updated[key] !== '' && updated[key] !== null && updated[key] !== undefined && key !== 'size') {
        params.set(key, updated[key]);
      }
    });
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic heading & SEO depending on search query / filter parameters
  const formatTypeName = (type) => {
    if (!type) return '';
    if (type === 'APARTMENT') return 'Flats & Apartments';
    if (type === 'VILLA') return 'Luxury Villas';
    if (type === 'INDEPENDENT_FLOOR') return 'Builder Floors';
    if (type === 'PENTHOUSE') return 'Luxury Penthouses';
    if (type === 'PLOT') return 'Plots & Land';
    if (type === 'COMMERCIAL') return 'Commercial Spaces';
    if (type === 'PG_CO_LIVING') return 'PG & Co-Living Spaces';
    return type.replace(/_/g, ' ');
  };

  const isFlatForRentGurugram = filters.city?.toLowerCase() === 'gurugram' && filters.listingType === 'RENT' && filters.propertyType === 'APARTMENT';
  const isFlatForSaleGurugram = filters.city?.toLowerCase() === 'gurugram' && filters.listingType === 'SALE' && filters.propertyType === 'APARTMENT';

  let pageTitle = 'Properties for Sale & Rent | Keystone Realty';
  let headingTitle = 'Properties for Sale & Rent';
  let pageDescription = 'Browse verified apartments, luxury villas, builder floors and commercial spaces for sale or rent. Filter by city, budget and configuration.';

  if (isFlatForRentGurugram) {
    pageTitle = 'Flats for Rent in Gurugram | Keystone Realty';
    headingTitle = 'Flats for Rent in Gurugram';
    pageDescription = 'Search 1 to 4 BHK flats for rent in Gurugram by locality, budget and furnishing.';
  } else if (isFlatForSaleGurugram) {
    pageTitle = 'Flats for Sale in Gurugram | Keystone Realty';
    headingTitle = 'Flats for Sale in Gurugram';
    pageDescription = 'Search flats and apartments for sale in Gurugram by locality, budget and BHK.';
  } else if (filters.propertyType && filters.city) {
    const formattedType = formatTypeName(filters.propertyType);
    pageTitle = `${formattedType} in ${filters.city} | Keystone Realty`;
    headingTitle = `${formattedType} in ${filters.city}`;
    pageDescription = `Search ${formattedType.toLowerCase()} in ${filters.city} by locality, budget and BHK.`;
  } else if (filters.propertyType) {
    const formattedType = formatTypeName(filters.propertyType);
    pageTitle = `${formattedType} for Sale & Rent | Keystone`;
    headingTitle = formattedType;
    pageDescription = `Search verified ${formattedType.toLowerCase()} by locality, budget and configuration.`;
  } else if (filters.city) {
    pageTitle = `Properties in ${filters.city} | Keystone Realty`;
    headingTitle = `Properties in ${filters.city}`;
    pageDescription = `Search residential and commercial properties in ${filters.city} by locality, budget and BHK.`;
  } else if (filters.listingType === 'RENT') {
    pageTitle = 'Properties for Rent | Keystone Realty';
    headingTitle = 'Properties for Rent';
    pageDescription = 'Search verified rental flats, luxury residences and commercial spaces by city, budget and configuration.';
  }

  return (
    <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: 'calc(100vh - var(--header-height))', padding: '3rem 0 5rem' }}>
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonicalUrl="/properties"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Properties', path: '/properties' },
        ]}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: headingTitle,
          description: pageDescription,
          url: 'https://keystonerealtyadvisor.com/properties'
        }}
      />
      <div className="container">
        {/* Semantic Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Properties' }]} />

        {/* Semantic SEO Heading */}
        <h1 className="sr-only">{headingTitle}</h1>

        {/* Filter Control Box */}
        <PropertyFilter
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />

        {/* Results Grid */}
        <PropertyGrid
          properties={properties}
          loading={loading}
          emptyTitle="No properties match your search criteria."
          emptyDescription="Try adjusting or resetting your filters to see other listings."
          columns={3}
        />

        {/* Pagination */}
        <Pagination
          currentPage={filters.page}
          totalPages={pageInfo.totalPages}
          hasNext={pageInfo.hasNext}
          hasPrevious={pageInfo.hasPrevious}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
