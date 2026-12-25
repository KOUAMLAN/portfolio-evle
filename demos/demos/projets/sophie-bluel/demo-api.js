(function () {
  var works = [
    { id: 1, title: "Abajour Tahina", imageUrl: "./assets/images/abajour-tahina.png", categoryId: 1, category: { id: 1, name: "Objets" }, userId: 1 },
    { id: 2, title: "Appartement Paris V", imageUrl: "./assets/images/appartement-paris-v.png", categoryId: 2, category: { id: 2, name: "Appartements" }, userId: 1 },
    { id: 3, title: "Restaurant Sushisen Londres", imageUrl: "./assets/images/restaurant-sushisen-londres.png", categoryId: 3, category: { id: 3, name: "Hotels & restaurants" }, userId: 1 },
    { id: 4, title: "Appartement Paris X", imageUrl: "./assets/images/appartement-paris-x.png", categoryId: 2, category: { id: 2, name: "Appartements" }, userId: 1 },
    { id: 5, title: "La Balisiere", imageUrl: "./assets/images/la-balisiere.png", categoryId: 2, category: { id: 2, name: "Appartements" }, userId: 1 },
    { id: 6, title: "Hotel First Arte New Delhi", imageUrl: "./assets/images/hotel-first-arte-new-delhi.png", categoryId: 3, category: { id: 3, name: "Hotels & restaurants" }, userId: 1 },
    { id: 7, title: "Structures Thermopolis", imageUrl: "./assets/images/structures-thermopolis.png", categoryId: 1, category: { id: 1, name: "Objets" }, userId: 1 },
    { id: 8, title: "Appartement Paris XVIII", imageUrl: "./assets/images/appartement-paris-xviii.png", categoryId: 2, category: { id: 2, name: "Appartements" }, userId: 1 },
    { id: 9, title: "Bar Lullaby Paris", imageUrl: "./assets/images/bar-lullaby-paris.png", categoryId: 3, category: { id: 3, name: "Hotels & restaurants" }, userId: 1 },
    { id: 10, title: "Le Coteau Cassis", imageUrl: "./assets/images/le-coteau-cassis.png", categoryId: 3, category: { id: 3, name: "Hotels & restaurants" }, userId: 1 },
    { id: 11, title: "Villa Ferneze", imageUrl: "./assets/images/villa-ferneze.png", categoryId: 2, category: { id: 2, name: "Appartements" }, userId: 1 }
  ];
  var categories = [
    { id: 1, name: "Objets" },
    { id: 2, name: "Appartements" },
    { id: 3, name: "Hotels & restaurants" }
  ];
  var nextId = 12;
  var originalFetch = window.fetch.bind(window);

  function jsonResponse(data, status) {
    return new Response(JSON.stringify(data), {
      status: status || 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : input && input.url ? input.url : "";
    if (url.indexOf("localhost:5678") === -1) {
      return originalFetch(input, init);
    }

    var method = ((init && init.method) || "GET").toUpperCase();
    var path = url.replace(/^https?:\/\/localhost:5678/, "");

    if (path.indexOf("/api/works") === 0 && method === "GET") {
      return Promise.resolve(jsonResponse(works));
    }
    if (path.indexOf("/api/categories") === 0 && method === "GET") {
      return Promise.resolve(jsonResponse(categories));
    }
    if (path.indexOf("/api/users/login") === 0 && method === "POST") {
      var body = {};
      try {
        body = JSON.parse((init && init.body) || "{}");
      } catch (error) {
        body = {};
      }
      if (body.email !== "sophie.bluel@test.tld") {
        return Promise.resolve(jsonResponse({ message: "unknown" }, 404));
      }
      if (body.password !== "SOphie") {
        return Promise.resolve(jsonResponse({ message: "unauthorized" }, 401));
      }
      return Promise.resolve(jsonResponse({ userId: 1, token: "demo-sophie-bluel" }));
    }
    if (path.indexOf("/api/works/") === 0 && method === "DELETE") {
      var deleteId = Number(path.split("/").pop());
      works = works.filter(function (work) { return work.id !== deleteId; });
      return Promise.resolve(jsonResponse({}));
    }
    if (path === "/api/works" || path === "/api/works/") {
      if (method === "POST") {
        var title = "Nouveau projet";
        var categoryId = 1;
        if (init && init.body && typeof FormData !== "undefined" && init.body instanceof FormData) {
          title = init.body.get("title") || title;
          categoryId = Number(init.body.get("category") || 1);
        }
        var category = categories.find(function (item) { return item.id === categoryId; }) || categories[0];
        var created = {
          id: nextId++,
          title: title,
          imageUrl: "./assets/images/sophie-bluel.png",
          categoryId: category.id,
          category: category,
          userId: 1
        };
        works.push(created);
        return Promise.resolve(jsonResponse(created, 201));
      }
    }

    return Promise.resolve(jsonResponse({ message: "demo" }, 404));
  };
})();
