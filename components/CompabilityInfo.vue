<template>
  <div>
    <h2>Browsers & OS</h2>
    <div v-if="!isMobile" class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th></th>
            <th>
              <Icon name="hugeicons:chrome" size="1.5em" />
              <div>Chrome</div>
            </th>
            <th>
              <Icon name="teenyicons:edge-outline" size="1.5em" />
              <div>Edge</div>
            </th>
            <th>
              <Icon name="ri:firefox-line" size="1.5em" />
              <div>Firefox</div>
            </th>
            <th>
              <Icon name="teenyicons:opera-outline" size="1.5em" />
              <div>Opera</div>
            </th>
            <th>
              <Icon name="hugeicons:safari" size="1.5em" />
              <div>Safari</div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="feature-cell">
              <div class="feature-label">
                <Icon name="ri:windows-line" size="1.5em" />
                Windows
              </div>
            </td>
            <td>
              <div class="check">✓</div>
              <div class="score-yes">Ver > 89</div>
            </td>
            <td>
              <Icon name="stash:question-light" size="2em" />
              <div class="score-no">Not tested</div>
            </td>
            <td>
              <div class="cross">✕</div>
              <div class="score-no">No</div>
            </td>
            <td>
              <Icon name="stash:question-light" size="2em" />
              <div class="score-no">Not tested</div>
            </td>
            <td>
              <div class="cross">✕</div>
              <div class="score-no">No</div>
            </td>
          </tr>
          <tr>
            <td class="feature-cell">
              <div class="feature-label">
                <Icon name="wpf:macos" size="1.5em" />
                MacOS
              </div>
            </td>
            <td>
              <Icon name="stash:question-light" size="2em" />
              <div class="score-no">Not tested</div>
            </td>
            <td>
              <Icon name="stash:question-light" size="2em" />
              <div class="score-no">Not tested</div>
            </td>
            <td>
              <div class="cross">✕</div>
              <div class="score-no">No</div>
            </td>
            <td>
              <Icon name="stash:question-light" size="2em" />
              <div class="score-no">Not tested</div>
            </td>
            <td>
              <div class="cross">✕</div>
              <div class="score-no">No</div>
            </td>
          </tr>
          <tr>
            <td class="feature-cell">
              <div class="feature-label">
                <Icon name="uil:linux" size="1.5em" />
                Linux
              </div>
            </td>
            <td>
              <Icon name="stash:question-light" size="2em" />
              <div class="score-no">Not tested</div>
            </td>
            <td>
              <Icon name="stash:question-light" size="2em" />
              <div class="score-no">Not tested</div>
            </td>
            <td>
              <div class="cross">✕</div>
              <div class="score-no">No</div>
            </td>
            <td>
              <Icon name="stash:question-light" size="2em" />
              <div class="score-no">Not tested</div>
            </td>
            <td>
              <div class="cross">✕</div>
              <div class="score-no">No</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else>
      <span class="check">✓</span>
      Works on Desktop only<br />
      <span class="check">✓</span>
      Works on Windows<br />
      <span class="check">✓</span>
      Works on Chrome<br />
    </div>
  </div>
</template>

<script lang="ts" setup>
const isMobile = useIsMobile();
</script>

<style lang="scss" scoped>
td,
th {
  text-align: center;
  vertical-align: middle;
}

.table-warpper {
  overflow-x: scroll;
}

.check {
  color: var(--color-primary);
}

.cross {
  color: var(--color-danger);
}

.feature-label {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}
</style>
