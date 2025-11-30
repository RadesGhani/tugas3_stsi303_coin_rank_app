<template>
  <q-page padding>
    <q-btn
      label="Refresh"
      color="primary"
      class="q-mx-auto q-mt-lg"
      style="display: block"
      size="lg"
      @click="fetchData"
    />

    <q-table
      :rows="rows"
      :columns="columns"
      row-key="id"
      flat
      bordered
      hide-header
      dense
      class="q-mt-md my-table"
    >

      <template #body-cell-rank="props">
        <q-td :props="props">
          <div class="text-h6">Rank</div><br />
          <div class="text-h4">{{ props.row.rank }}</div>
        </q-td>
      </template>

 
      <template #body-cell-name="props">
        <q-td :props="props">
          <div class="text-h6">{{ props.row.name }}</div><br />
          <div class="text-h4">{{ props.row.symbol }}</div>
        </q-td>
      </template>


      <template #body-cell-usd="props">
        <q-td :props="props">
          <div class="text-h6">USD</div><br />
          <div class="text-h4">{{ props.row.price_usd }}</div>
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import type { QTableColumn } from "quasar";

const rows = ref([]);
const columns: QTableColumn[] = [
  { name: "rank", label: "", field: "rank", align: "center" },
  { name: "name", label: "", field: "name", align: "left" },
  { name: "usd", label: "", field: "price_usd", align: "left" }
];


async function fetchData() {
  const res = await fetch("https://api.coinlore.net/api/tickers/")
    .then(r => r.json());

  rows.value = res.data.map((c: { rank: string; name: string; symbol: string; price_usd: string }) => ({
    rank: c.rank,
    name: c.name,
    symbol: c.symbol,
    price_usd: c.price_usd
  }));
}

onMounted(fetchData);
</script>
