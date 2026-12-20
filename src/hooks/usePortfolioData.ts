import { useState, useEffect, useCallback } from "react";
import {
  getBlogs,
  getProjects,
  getSkillGroups,
  getExperiences,
  getEducations,
  getServices,
  getTestimonials,
  getCertificates,
  getProfileConfig,
  getHomeSectionsConfig,
  getAchievements,
  getAchievementSettings,
  type BlogPost,
  type DynamicProject,
  type DynamicTestimonial,
  type DynamicCertificate,
  type UserProfileConfig,
  type HomeSectionsConfig,
  type AchievementItem,
  type AchievementSettings,
  type NowData,
  type CaseStudy,
  DEFAULT_PROFILE_CONFIG,
  DEFAULT_HOME_SECTIONS_CONFIG,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_ACHIEVEMENT_SETTINGS,
  DEFAULT_NOW_DATA,
  DEFAULT_CASE_STUDIES,
  DEFAULT_IMPACT_STATS,
  getNowData,
  getCaseStudies,
  getImpactStats,
  type ImpactStatItem,
} from "@/lib/supabase";
import {
  projects as defaultProjects,
  skillGroups as defaultSkillGroups,
  experience as defaultExperience,
  education as defaultEducation,
  services as defaultServices,
  testimonials as defaultTestimonials,
  certificates as defaultCertificates,
} from "@/data/portfolio";

export function useDynamicBlogs() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => {
    setError(null);
    getBlogs()
      .then((data) => {
        setBlogs(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load blog posts.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    return () => window.removeEventListener("portfolio_data_changed", handleUpdate);
  }, [reload]);

  return { blogs, loading, error, reload };
}

export function useDynamicProjects() {
  const [projects, setProjects] = useState<DynamicProject[]>(defaultProjects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => {
    setError(null);
    getProjects()
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load projects.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    return () => window.removeEventListener("portfolio_data_changed", handleUpdate);
  }, [reload]);

  return { projects, loading, error, reload };
}

export function useDynamicSkills() {
  const [skillGroups, setSkillGroups] = useState<typeof defaultSkillGroups>(defaultSkillGroups);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getSkillGroups().then((data) => {
      setSkillGroups(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    return () => window.removeEventListener("portfolio_data_changed", handleUpdate);
  }, [reload]);

  return { skillGroups, loading, reload };
}

export function useDynamicExperience() {
  const [experience, setExperience] = useState<typeof defaultExperience>(defaultExperience);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getExperiences().then((data) => {
      setExperience(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    return () => window.removeEventListener("portfolio_data_changed", handleUpdate);
  }, [reload]);

  return { experience, loading, reload };
}

export function useDynamicEducation() {
  const [education, setEducation] = useState<typeof defaultEducation>(defaultEducation);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getEducations().then((data) => {
      setEducation(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    return () => window.removeEventListener("portfolio_data_changed", handleUpdate);
  }, [reload]);

  return { education, loading, reload };
}

export function useDynamicServices() {
  const [services, setServices] = useState<typeof defaultServices>(defaultServices);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getServices().then((data) => {
      setServices(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    return () => window.removeEventListener("portfolio_data_changed", handleUpdate);
  }, [reload]);

  return { services, loading, reload };
}

export function useDynamicTestimonials() {
  const [testimonials, setTestimonials] = useState<DynamicTestimonial[]>(
    defaultTestimonials.map((t, idx) => ({
      id: `testi-${idx + 1}`,
      name: t.name,
      role: t.role,
      quote: t.quote,
      rating: 5,
    }))
  );
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getTestimonials().then((data) => {
      setTestimonials(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    return () => window.removeEventListener("portfolio_data_changed", handleUpdate);
  }, [reload]);

  return { testimonials, loading, reload };
}

export function useDynamicCertificates() {
  const [certificates, setCertificates] = useState<DynamicCertificate[]>(
    defaultCertificates.map((c, idx) => ({
      id: `cert-${idx + 1}`,
      title: c.title,
      issuer: c.issuer,
      date: c.date,
      icon: c.icon,
    }))
  );
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getCertificates().then((data) => {
      setCertificates(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    return () => window.removeEventListener("portfolio_data_changed", handleUpdate);
  }, [reload]);

  return { certificates, loading, reload };
}

export function useProfileConfig(): UserProfileConfig {
  const [config, setConfig] = useState<UserProfileConfig>(DEFAULT_PROFILE_CONFIG);

  const reload = useCallback(() => {
    setConfig(getProfileConfig());
  }, []);

  useEffect(() => {
    // Immediate client reload to hydrate from localStorage
    reload();

    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("portfolio_data_changed", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [reload]);

  return config;
}

export function useHomeSectionsConfig(): HomeSectionsConfig {
  const [config, setConfig] = useState<HomeSectionsConfig>(DEFAULT_HOME_SECTIONS_CONFIG);

  const reload = useCallback(() => {
    setConfig(getHomeSectionsConfig());
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("portfolio_data_changed", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [reload]);

  return config;
}

export function useAchievements() {
  const [achievements, setAchievements] = useState<AchievementItem[]>(DEFAULT_ACHIEVEMENTS);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getAchievements().then((data) => {
      setAchievements(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("portfolio_data_changed", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [reload]);

  return { achievements, loading, reload };
}

export function useAchievementSettings(): AchievementSettings {
  const [settings, setSettings] = useState<AchievementSettings>(DEFAULT_ACHIEVEMENT_SETTINGS);

  const reload = useCallback(() => {
    setSettings(getAchievementSettings());
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("portfolio_data_changed", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [reload]);

  return settings;
}

export function useNowData() {
  const [data, setData] = useState<NowData>(DEFAULT_NOW_DATA);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getNowData().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("portfolio_data_changed", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [reload]);

  return { nowData: data, loading, reload };
}

export function useCaseStudies() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(DEFAULT_CASE_STUDIES);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    getCaseStudies().then((res) => {
      setCaseStudies(res);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    reload();
    const handleUpdate = () => reload();
    window.addEventListener("portfolio_data_changed", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("portfolio_data_changed", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [reload]);

  return { caseStudies, loading, reload };
}




export function useImpactStats(): ImpactStatItem[] {
  const [impactStats, setImpactStats] = useState<ImpactStatItem[]>(DEFAULT_IMPACT_STATS);

  useEffect(() => {
    const reload = () => setImpactStats(getImpactStats());
    reload();
    window.addEventListener("portfolio_data_changed", reload);
    window.addEventListener("storage", reload);
    return () => {
      window.removeEventListener("portfolio_data_changed", reload);
      window.removeEventListener("storage", reload);
    };
  }, []);

  return impactStats;
}
