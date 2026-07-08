const { createApp } = Vue;

createApp({
  data() {
    return {
      name: "",
      items: [],
    };
  },
  async mounted() {
    await this.fetchItems();
  },
  methods: {
    async fetchItems() {
      const res = await fetch("/api/items");
      this.items = await res.json();
    },
    async addItem() {
      if (!this.name.trim()) return;

      const params = new URLSearchParams();
      params.append("name", this.name);

      await fetch(`/api/items?${params.toString()}`, {
        method: "POST",
      });

      this.name = "";
      await this.fetchItems();
    },
  },
}).mount("#app");