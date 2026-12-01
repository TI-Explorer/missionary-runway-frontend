<script>
export default {
  data() {
    return {
      missionaries: [] 
    }
  },
  mounted() {
    fetch('http://localhost:8080/missionaries')
      .then(response => response.json())
      .then(data => {
        this.missionaries = data;
        this.missionaries.forEach(person => {
           this.fetchRunway(person);
        });
      })
      .catch(error => console.error("Error loading data:", error));
  },
  methods: {
    fetchRunway(person) {
      fetch(`http://localhost:8080/missionaries/${person.id}/runway`)
        .then(res => res.json())
        .then(months => {
            person.runway = months; 
        });
    }
  }
}
</script>

<template>
  <div class="dashboard">
    <h1>Missionary Financial Dashboard</h1>
    
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Region</th>
          <th>Balance</th>
          <th>Monthly Cost</th>
          <th>Runway (Months)</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="person in missionaries" :key="person.id">
          <td>{{ person.firstName }} {{ person.lastName }}</td>
          <td>{{ person.region.regionName }}</td>
          <td>${{ person.currentBalance }}</td>
          <td>${{ person.monthlyCostIndex }}</td>
          
          <td class="runway-badge" :class="{'danger': person.runway < 3}">
            {{ person.runway !== undefined ? person.runway : 'Calculating...' }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
@import '../assets/dashboard_styles.css';
</style>