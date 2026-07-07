"use client";

import { useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import type { Project } from "@/lib/supabase";
import { Upload, Trash2, LogIn, LogOut, Plus } from "lucide-react";

const CATEGORIES = ["Ads Creative", "Social Media", "UI/UX", "Branding", "Other"];

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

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
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !title.trim()) {
      setMessage("Title and image are required");
      return;
    }

    setUploading(true);
    setMessage("");

    const ext = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload(fileName, file, { contentType: file.type });

    if (uploadError) {
      setMessage(`Upload failed: ${uploadError.message}`);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("portfolio")
      .getPublicUrl(fileName);

    const { error: insertError } = await supabase.from("projects").insert({
      title: title.trim(),
      category,
      description: description.trim() || null,
      image_url: urlData.publicUrl,
      featured,
    });

    if (insertError) {
      setMessage(`Save failed: ${insertError.message}`);
    } else {
      setMessage("Project uploaded successfully!");
      setTitle("");
      setDescription("");
      setFeatured(false);
      setFile(null);
      setPreview(null);
      if (fileRef.current) fileRef.current.value = "";
      fetchProjects();
    }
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
            <Plus className="w-5 h-5 text-[#FF6B6B]" /> Add Project
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-[#888] mb-1">Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-[#0a0a0a] border border-[#333] text-white focus:outline-none focus:border-[#FF6B6B]"
                required
              />
            </div>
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
          </div>

          <div className="mb-4">
            <label className="block text-sm text-[#888] mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full px-4 py-2 rounded-lg bg-[#0a0a0a] border border-[#333] text-white focus:outline-none focus:border-[#FF6B6B] resize-none"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm text-[#888] mb-1">Image *</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-sm text-[#888] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#222] file:text-white file:cursor-pointer hover:file:bg-[#333]"
              required
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-3 max-h-48 rounded-lg border border-[#333]"
              />
            )}
          </div>

          <div className="flex items-center gap-4 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-[#FF6B6B]"
              />
              <span className="text-sm">Featured project</span>
            </label>
          </div>

          {message && (
            <p
              className={`text-sm mb-4 ${
                message.includes("success") ? "text-green-400" : "text-red-400"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={uploading}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            {uploading ? "Uploading..." : "Upload Project"}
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
