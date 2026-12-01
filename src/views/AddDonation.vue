<script>
export default {
  data() {
    return {
      missionaries: [], 
      selectedId: '',
      amount: 0,
      isYearly: false
    }
  },
  mounted() {
    fetch('http://localhost:8080/missionaries')
      .then(res => res.json())
      .then(data => this.missionaries = data);
  },
  methods: {
    processDonation() {
        if(!this.selectedId) return alert("Please select a missionary");

       
        
        let finalAmount = this.amount;
       
        if (this.isYearly) {
            alert(`Pledge of $${this.amount} noted! Adding monthly portion to balance.`);
            finalAmount = this.amount / 12; 
        }

       
        const missionary = this.missionaries.find(m => m.id === this.selectedId);
        missionary.currentBalance += finalAmount;

        
        fetch('http://localhost:8080/missionaries', {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(missionary)
        })
        .then(() => {
            alert("Donation Processed!");
            this.$router.push('/');
        });
    }
  }
}
</script>

<template>
  <div class="form-container">
    <h2>Process New Donation</h2>
    <form @submit.prevent="processDonation">
      
      <div class="form-group">
        <label>Select Missionary:</label>
        <select v-model="selectedId" required>
            <option disabled value="">-- Choose One --</option>
            <option v-for="m in missionaries" :key="m.id" :value="m.id">
                {{ m.firstName }} {{ m.lastName }}
            </option>
        </select>
      </div>

      <div class="form-group">
        <label>Amount ($):</label>
        <input type="number" v-model="amount" required>
      </div>

      <div class="form-group checkbox-group">
        <label>
            <input type="checkbox" v-model="isYearly"> 
            Is this a Yearly Pledge? (Divides by 12)
        </label>
      </div>

      <button type="submit">Add Funds</button>
    </form>
  </div>
</template>

<style scoped>
@import '../assets/forms.css';
</style>