"use client";

import { useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import type { Project } from "@/lib/supabase";
import { Upload, Trash2, LogIn, LogOut, Plus, X } from "lucide-react";

const CATEGORIES = ["Ads Creative", "Social Media", "UI/UX", "Branding", "Other"];

interface FileEntry {
  file: File;
  preview: string;
  title: string;
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);
  const [files, setFiles] = useState<FileEntry[]>([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState("");

  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setAuthError("");
      fetchProjects();
    } else {
      setAuthError("Incorrect password");
    }
  }

  async function fetchProjects() {
    setLoadingProjects(true);
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setProjects(data);
    setLoadingProjects(false);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files;
    if (!selected) return;

    const newEntries: FileEntry[] = [];
    Array.from(selected).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const name = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
        newEntries.push({
          file,
          preview: reader.result as string,
          title: name,
        });
        if (newEntries.length === selected.length) {
          setFiles((prev) => [...prev, ...newEntries]);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function updateTitle(index: number, title: string) {
    setFiles((prev) =>
      prev.map((f, i) => (i === index ? { ...f, title } : f))
    );
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (files.length === 0) {
      setMessage("Select at least one image");
      return;
    }

    setUploading(true);
    setMessage("");

    let uploaded = 0;
    let failed = 0;

    for (const entry of files) {
      setProgress(`Uploading ${uploaded + 1} of ${files.length}...`);

      const ext = entry.file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolio")
        .upload(fileName, entry.file, { contentType: entry.file.type });

      if (uploadError) {
        failed++;
        continue;
      }

      const { data: urlData } = supabase.storage
        .from("portfolio")
        .getPublicUrl(fileName);

      const { error: insertError } = await supabase.from("projects").insert({
        title: entry.title.trim() || entry.file.name,
        category,
        description: description.trim() || null,
        image_url: urlData.publicUrl,
        featured,
      });

      if (insertError) {
        failed++;
      } else {
        uploaded++;
      }
    }

    setProgress("");
    if (failed === 0) {
      setMessage(`${uploaded} project${uploaded > 1 ? "s" : ""} uploaded successfully!`);
    } else {
      setMessage(`${uploaded} uploaded, ${failed} failed.`);
    }

    setFiles([]);
    setDescription("");
    setFeatured(false);
    if (fileRef.current) fileRef.current.value = "";
    fetchProjects();
    setUploading(false);
  }

  async function handleDelete(project: Project) {
    if (!confirm(`Delete "${project.title}"?`)) return;

    const fileName = project.image_url.split("/").pop();
    if (fileName) {
      await supabase.storage.from("portfolio").remove([fileName]);
    }
    await supabase.from("projects").delete().eq("id", project.id);
    fetchProjects();
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm p-8 rounded-2xl bg-[#111] border border-[#222]"
        >
          <h1 className="text-2xl font-bold text-white mb-6 text-center">
            Admin Login
          </h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] border border-[#333] text-white placeholder-[#666] mb-4 focus:outline-none focus:border-[#FF6B6B]"
          />
          {authError && (
            <p className="text-red-400 text-sm mb-4">{authError}</p>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <LogIn className="w-4 h-4" /> Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">
            <span className="bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] bg-clip-text text-transparent">
              Portfolio
            </span>{" "}
            Admin
          </h1>
          <button
            onClick={() => setAuthenticated(false)}
            className="flex items-center gap-2 text-sm text-[#888] hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Upload form */}
        <form
          onSubmit={handleUpload}
          className="p-6 rounded-2xl bg-[#111] border border-[#222] mb-8"
        >
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#FF6B6B]" /> Add Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-[#888] mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-[#0a0a0a] border border-[#333] text-white focus:outline-none focus:border-[#FF6B6B]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#888] mb-1">Description (shared)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional"
                className="w-full px-4 py-2 rounded-lg bg-[#0a0a0a] border border-[#333] text-white focus:outline-none focus:border-[#FF6B6B]"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm text-[#888] mb-1">
              Images * (select multiple)
            </label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="w-full text-sm text-[#888] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#222] file:text-white file:cursor-pointer hover:file:bg-[#333]"
            />
          </div>

          {/* File previews with editable titles */}
          {files.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
              {files.map((entry, i) => (
                <div
                  key={i}
                  className="relative rounded-lg border border-[#333] overflow-hidden bg-[#0a0a0a]"
                >
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    className="absolute top-1 right-1 z-10 bg-red-500/80 rounded-full p-0.5 hover:bg-red-500"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                  <img
                    src={entry.preview}
                    alt={entry.title}
                    className="w-full h-24 object-cover"
                  />
                  <input
                    type="text"
                    value={entry.title}
                    onChange={(e) => updateTitle(i, e.target.value)}
                    className="w-full px-2 py-1 text-xs bg-[#0a0a0a] text-white border-t border-[#333] focus:outline-none"
                    placeholder="Title"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-4 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-[#FF6B6B]"
              />
              <span className="text-sm">Featured projects</span>
            </label>
            {files.length > 0 && (
              <span className="text-sm text-[#888]">{files.length} file{files.length > 1 ? "s" : ""} selected</span>
            )}
          </div>

          {(message || progress) && (
            <p
              className={`text-sm mb-4 ${
                message.includes("success") ? "text-green-400" : progress ? "text-blue-400" : "text-red-400"
              }`}
            >
              {progress || message}
            </p>
          )}

          <button
            type="submit"
            disabled={uploading || files.length === 0}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            {uploading ? "Uploading..." : `Upload ${files.length || ""} Project${files.length !== 1 ? "s" : ""}`}
          </button>
        </form>

        {/* Existing projects */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Existing Projects ({projects.length})
          </h2>

          {loadingProjects && <p className="text-[#888]">Loading...</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((p) => (
              <div
                key={p.id}
                className="rounded-xl bg-[#111] border border-[#222] overflow-hidden"
              >
                <img
                  src={p.image_url}
                  alt={p.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{p.title}</h3>
                      <p className="text-xs text-[#888]">{p.category}</p>
                    </div>
                    <button
                      onClick={() => handleDelete(p)}
                      className="text-red-400 hover:text-red-300 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
