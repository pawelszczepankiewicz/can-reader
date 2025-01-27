<template>
  <div class="can-decoder">
    <h2>OBD-II PIDs</h2>
    <div class="table-wrapper">
      <table class="can-table">
        <thead>
          <tr>
            <th style="width: 50px">PID Hex</th>
            <th style="width: 50px">PID Dec</th>
            <th style="width: 30px">Data bytes returned</th>
            <th style="width: 30px">Description</th>
            <th style="width: 30px">Min</th>
            <th style="width: 30px">Max</th>
            <th style="width: 30px">Units</th>
            <th>Formula Description</th>
            <th style="width: 200px">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="data in standardObdRequests" :key="data.dataString">
            <td>{{ data.pid }}</td>
            <td>{{ hexToDecimal(data.pid) }}</td>
            <td>{{ data.dataBytesReturned }}</td>
            <td>{{ data.description }}</td>
            <td>{{ data.min }}</td>
            <td>{{ data.max }}</td>
            <td>{{ data.units }}</td>
            <td>{{ data.formulaDescription }}</td>
            <td class="actions" style="color: var(--text-color-disabled)">
              Send message
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import standardObdRequests from '~/data/standard-obd-requests.js';
</script>
