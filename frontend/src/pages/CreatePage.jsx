import { ArrowLeftIcon, FileText, Type } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import apiInstance from "../lib/axios";
const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await apiInstance.post("/notes", {
        title,
        description,
      });

      toast.success("Note created successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error creating note", error);
      if (error.response?.status === 429) {
        toast.error("Slow down! You're creating notes too fast", {
          duration: 4000,
          icon: "💀",
        });
      } else {
        toast.error("Failed to create note");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-200 py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-xl w-full mx-auto">
        {/* Back Button */}
        <div className="mb-8">
          <Link 
            to={"/"} 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-base-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all text-base-content/70 hover:text-primary font-medium"
          >
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>
        </div>

        <div className="card bg-base-100 shadow-2xl border border-base-content/5 overflow-hidden">
          <div className="bg-primary/10 border-b border-primary/10 px-8 py-6">
            <h2 className="text-3xl font-bold text-base-content flex items-center gap-3">
              <span className="bg-primary text-primary-content p-2 rounded-lg">
                <FileText className="size-6" />
              </span>
              Create New Note
            </h2>
            <p className="text-base-content/60 mt-2 text-sm">
              Capture your thoughts, ideas, and important information.
            </p>
          </div>

          <div className="card-body p-8 border-t border-base-200/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-base-content/80 text-sm tracking-wide uppercase">Title</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Type className="size-5 text-base-content/40" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter a catchy title..."
                    className="input input-bordered w-full pl-11 bg-base-200/50 focus:bg-base-100 focus:border-primary transition-colors hover:border-base-content/20"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-base-content/80 text-sm tracking-wide uppercase">Content</span>
                </label>
                <textarea
                  placeholder="Write your note here... (Markdown text is supported)"
                  className="textarea textarea-bordered h-40 w-full bg-base-200/50 focus:bg-base-100 focus:border-primary transition-colors hover:border-base-content/20 resize-none text-base p-4 leading-relaxed"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  className={`btn btn-primary w-full text-lg h-14 shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all ${loading ? "opacity-70 cursor-not-allowed" : "hover:-translate-y-1"}`}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner loading-md"></span>
                      Creating Note...
                    </>
                  ) : (
                    "Save Note"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;