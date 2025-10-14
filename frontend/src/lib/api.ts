const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface ServicePillar {
  id: number;
  attributes: {
    title: string;
    slug: string;
    intro: string;
    body: any[];
    specific_services: {
      hero: any[];
    };
    Seo: any;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
}

export interface Homepage {
  id: number;
  attributes: {
    title: string;
    slug: string;
    intro: string;
    body: any[];
    specific_services: {
      hero: any[];
    };
    Seo: any;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
}

// Fetch service pillar data
export async function getServicePillar(): Promise<ServicePillar | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/service-pillar?populate=*`, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: StrapiResponse<ServicePillar> = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching service pillar:', error);
    return null;
  }
}

// Fetch homepage data
export async function getHomepage(): Promise<Homepage | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/homepage?populate=*`, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: StrapiResponse<Homepage> = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching homepage:', error);
    return null;
  }
}

// Generic function to fetch any Strapi content
export async function fetchStrapiContent<T>(endpoint: string): Promise<T | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/${endpoint}?populate=*`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: StrapiResponse<T> = await response.json();
    return data.data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return null;
  }
}
