const username = "alexfarm08";

const projectsContainer =
  document.getElementById("github-projects");


async function loadProjects() {

  try {

    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
    );

    if (!response.ok) {
      throw new Error("Could not load GitHub repositories.");
    }

    const repos = await response.json();


    // Remove forks and sort by most recently updated
    const projects = repos
      .filter(repo => !repo.fork)
      .sort(
        (a, b) =>
          new Date(b.updated_at) - new Date(a.updated_at)
      );


    projectsContainer.innerHTML = "";


    projects.forEach(repo => {

      const project = document.createElement("article");

      project.classList.add("github-project-card");


      const language = repo.language
        ? `<span>${repo.language}</span>`
        : "";


      const website = repo.homepage
        ? `
          <a
            href="${repo.homepage}"
            target="_blank"
            rel="noopener"
          >
            Live Site ↗
          </a>
        `
        : "";


      project.innerHTML = `

        <div class="github-project-top">

          <p class="repo-label">
            Repository
          </p>

          <h3>${repo.name}</h3>

          <p class="repo-description">
            ${
              repo.description ||
              "A project from my GitHub portfolio."
            }
          </p>

        </div>


        <div class="repo-info">

          ${language}

          <span>
            ★ ${repo.stargazers_count}
          </span>

        </div>


        <div class="repo-links">

          ${website}

          <a
            href="${repo.html_url}"
            target="_blank"
            rel="noopener"
          >
            GitHub →
          </a>

        </div>

      `;


      projectsContainer.appendChild(project);

    });


    if (projects.length === 0) {

      projectsContainer.innerHTML =
        "<p>No public projects found.</p>";

    }

  }

  catch (error) {

    console.error(error);

    projectsContainer.innerHTML = `
      <p>
        Projects couldn't be loaded right now.
        <a
          href="https://github.com/${username}"
          target="_blank"
          rel="noopener"
        >
          View them on GitHub →
        </a>
      </p>
    `;

  }

}


loadProjects();