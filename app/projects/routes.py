from flask import Blueprint, render_template, abort
from pathlib import Path
import markdown
import frontmatter

projects_bp = Blueprint("projects", __name__, url_prefix="/projects")


CONTENT_DIR = Path(__file__).resolve().parents[2] / "content" / "projects"

@projects_bp.route("/")
def projects():
    projects = []
    for file in CONTENT_DIR.glob("*.md"):
        project = frontmatter.load(file)
        projects.append({
            "slug": file.stem,
            "title": project.metadata.get("title",file.stem),
            "date": project.metadata.get("date", ""),
            "description": project.metadata.get("description", "")
        })
    return render_template("projects/project.html", projects=projects, site_name="Munaimverse")

@projects_bp.route("/<slug>")
def project_detail(slug):
    file = CONTENT_DIR / f"{slug}.md"
    if not file.is_file():
        abort(404)
    project = frontmatter.load(file)
    content = markdown.markdown(
        project.content,
        extensions=["fenced_code", "tables"]
        )
    return render_template(
        "projects/project_detail.html",
        project=project.metadata,
        content=content,
        site_name="Munaimverse"
        )