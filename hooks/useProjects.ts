import { useState, useEffect } from 'react';
import { projectService } from '../services/projects';
import { Project } from '../types';

export function useProjects(status?: string) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [status]);

  async function load() {
    try {
      setLoading(true);
      const data = await projectService.getAll(status);
      setProjects(data);
    } catch (err) {
      console.error('[useProjects] Error:', err);
    } finally {
      setLoading(false);
    }
  }

  return { projects, loading, refresh: load };
}

export function useProjectDetail(id: string) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await projectService.getById(id);
        setProject(data);
      } catch (err) {
        console.error('[useProjectDetail] Error:', err);
      } finally {
        setLoading(false);
      }
    }
    if (id) load();
  }, [id]);

  return { project, loading };
}
