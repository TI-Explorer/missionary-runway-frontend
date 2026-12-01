<script>
export default {
  data() {
    return {
      missionary: {
        firstName: '',
        lastName: '',
        currentBalance: 0,
        monthlyCostIndex: 0,
        currencyIndex: 1,
        region: { id: "" } 
      },
      regions: [] 
    }
  },
  mounted() {
    fetch('http://localhost:8080/regions')
      .then(response => response.json())
      .then(data => {
        this.regions = data;
        if (this.regions.length > 0) {
            this.missionary.region.id = this.regions[0].id;
        }
      })
      .catch(err => console.error("Error loading regions:", err));
  },
  methods: {
    saveMissionary() {
      fetch('http://localhost:8080/missionaries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.missionary)
      })
      .then(response => {
        if (response.ok) {
          alert("Success! Missionary added.");
          this.$router.push('/');
        } else {
          alert("Error saving data.");
        }
      })
      .catch(err => console.error("Error:", err));
    }
  }
}
</script>

<template>
  <div class="form-container">
    <h2>Add New Missionary</h2>
    <p>Enter the financial details for a new field worker.</p>
    
    <form @submit.prevent="saveMissionary">
      
      <div class="form-group">
        <label>First Name:</label>
        <input v-model="missionary.firstName" required placeholder="Ex: Jim">
      </div>

      <div class="form-group">
        <label>Last Name:</label>
        <input v-model="missionary.lastName" required placeholder="Ex: Elliot">
      </div>

      <div class="form-group">
        <label>Current Balance (Local Currency):</label>
        <input type="number" v-model="missionary.currentBalance" required min="0">
      </div>

      <div class="form-group">
        <label>Monthly Cost (Local Currency):</label>
        <input type="number" v-model="missionary.monthlyCostIndex" required min="0">
      </div>

      <div class="form-group">
        <label>Region:</label>
        <select v-model="missionary.region.id" required>
          <option v-for="r in regions" :key="r.id" :value="r.id">
                {{ r.regionName }} 
          </option>
        </select>
      </div>

      <div class="form-group">
        <label>Currency Type:</label>
        <select v-model="missionary.currencyIndex">
          <option value="0">USD (US Dollar)</option>
          <option value="1">KES (Kenyan Shilling)</option>
          <option value="2">EUR (Euro)</option>
          <option value="3">THB (Thai Baht)</option>
        </select>
      </div>

      <button type="submit">Save Missionary</button>
    </form>
  </div>
</template>

<style scoped>
@import '../assets/forms.css';
</style>