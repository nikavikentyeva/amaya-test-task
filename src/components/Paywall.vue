<template>
  <section class="paywall">
    <div class="paywall__content">
      <img
        src="/logo.svg"
        alt="Amaya"
        class="paywall__logo"
        width="129"
        height="35"
      />

      <div class="paywall__benefits benefits">
        <div
          v-for="number in 3"
          :key="number"
          class="benefits__item"
        >
          <span class="benefits__dot" />
          <span class="benefits__text">Преимущество {{ number }}</span>
        </div>
      </div>

      <h2 class="paywall__title">Заголовок</h2>
      <p class="paywall__subtitle">Характеризующий предложение текст</p>

      <div class="paywall__plans">
        <button
          v-for="plan in plans"
          :key="plan.id"
          type="button"
          class="plan"
          :class="{ 'plan--selected': selectedPlanId === plan.id }"
          @click="selectPlan(plan.id)"
        >
          <span class="plan__name">{{ plan.name }}</span>
          <span class="plan__price-wrap">
            <span class="plan__price">{{ formatPrice(plan.priceCents, plan.currency) }}</span>
            <span
              v-if="plan.oldPriceCents"
              class="plan__price plan__price--old"
            >
              {{ formatPrice(plan.oldPriceCents, plan.currency) }}
            </span>
          </span>
        </button>
      </div>
    </div>

    <div class="paywall__footer">
      <button
        type="button"
        class="paywall__subscribe"
        @click="subscribe"
      >
        Оформить подписку
      </button>
      <p class="paywall__hint">Можно отменить в любое время</p>
      <div class="paywall__links">
        <a href="#" class="paywall__link">Политика и правила</a>
        <a href="#" class="paywall__link">Восстановить покупки</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { formatPrice } from '../utils/formatPrice.js'

const plans = [
  {
    id: 'yearly',
    name: 'Годовая подписка',
    priceCents: 2999,
    currency: 'USD',
  },
  {
    id: 'monthly',
    name: 'Месячная подписка',
    priceCents: 499,
    oldPriceCents: 499,
    currency: 'USD',
  },
]

const selectedPlanId = ref('yearly')

function selectPlan(id) {
  selectedPlanId.value = id
}

function subscribe() {
  const plan = plans.find((p) => p.id === selectedPlanId.value)

  if (plan) {
    alert(`${plan.name} — ${formatPrice(plan.priceCents, plan.currency)}`)
  }
}
</script>

<style scoped lang="scss">
$color-bg: #e6f3f0;
$color-card: #e4edf2;
$color-card-border: #759bad;
$color-card-selected: #87bad7;
$color-card-pressed: #3d86b0;
$color-plan-border-active: #4881a2;
$color-plan-border-inactive: #cdd4ca;
$color-plan-border-pressed: #315e79;
$color-dot: #548fac;
$color-title: #294367;
$color-button: #d2a06c;
$color-button-border: #9b6934;
$color-button-shadow: #d2c4b5;
$color-button-pressed: #b2824f;
$color-button-pressed-border: #674623;
$color-button-pressed-shadow: #825e37;
$color-text: #000000;
$color-muted: #9e9e9e;

.paywall {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 390px;
  max-width: 100%;
  margin: 0 auto;
  padding: clamp(16px, 10vh, 130px) 32px;
  background-color: $color-bg;
  color: $color-text;

  &__content {
    max-width: 100%;
  }

  &__logo {
    display: block;
    width: 128px;
    height: auto;
    margin: 0 auto 24px;
  }

  &__benefits {
    margin-bottom: 24px;
  }

  &__title {
    margin: 0 0 8px;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.2;
    text-align: center;
  }

  &__subtitle {
    margin: 0 0 24px;
    font-size: 16px;
    line-height: 1.125;
    text-align: center;
    color: $color-text;
  }

  &__plans {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__footer {
    margin-top: 48px;
  }

  &__subscribe {
    width: 100%;
    padding: 20px;
    font-size: 14px;
    font-weight: 700;
    color: $color-text;
    background-color: $color-button;
    border: 1px solid $color-button-border;
    border-radius: 12px;
    box-shadow: -3px 6px 0 $color-button-shadow;
    cursor: pointer;
    will-change: transform;
    animation: button-idle 2.4s ease-in-out infinite;
    transition: transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1),
                background-color 0.15s ease,
                border-color 0.15s ease,
                box-shadow 0.15s ease;

    &:hover {
      animation-play-state: paused;
      transform: translateY(-3px) scale(1.03);
      box-shadow: -3px 14px 0 $color-button-shadow;
    }

    &:active {
      animation: none;
      transform: translateY(3px) scale(0.96);
      background-color: $color-button-pressed;
      border-color: $color-button-pressed-border;
      box-shadow: -3px 6px 0 $color-button-pressed-shadow;
    }
  }

  &__hint {
    margin: 12px 0 0;
    font-size: 12px;
    font-weight: 700;
    text-align: center;
  }

  &__links {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 24px;
  }

  &__link {
    font-size: 12px;
    font-weight: 400;
    text-decoration: underline;
    color: $color-text;

    &:hover {
      opacity: 0.7;
    }
  }

  @media (max-width: 389px) {
    width: 100%;
    padding: clamp(16px, 10vh, 130px) 16px;
  }
}

.benefits {
  padding: 20px 24px;
  background-color: $color-card;
  border: 1px solid $color-card-border;
  border-radius: 16px;

  &__item {
    display: flex;
    align-items: center;
    gap: 8px;

    &:not(:last-child) {
      margin-bottom: 16px;
    }
  }

  &__dot {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
    background-color: $color-dot;
    border-radius: 50%;
  }

  &__text {
    font-size: 12px;
    font-weight: 700;
  }
}

.plan {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 20px;
  background-color: #ffffff;
  border: 1px solid $color-plan-border-inactive;
  border-radius: 12px;
  text-align: left;
  cursor: pointer;
  will-change: transform;
  transition: transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1),
              background-color 0.2s ease,
              border-color 0.2s ease;

  &:hover {
    transform: scale(1.01);
  }

  &:active {
    transform: scale(0.97);
    background-color: $color-card-pressed;
    border-color: $color-plan-border-pressed;
  }

  &--selected {
    background-color: $color-card-selected;
    border-color: $color-plan-border-active;

    &:active {
      background-color: $color-card-pressed;
      border-color: $color-plan-border-pressed;
    }
  }

  &__name {
    font-size: 14px;
    font-weight: 700;
  }

  &__price-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__price {
    font-size: 14px;
    font-weight: 700;

    &--old {
      position: relative;
      font-weight: 500;
      color: $color-muted;

      &::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 1px;
        background-color: currentColor;
      }
    }
  }
}

@keyframes button-idle {
  0%, 100% {
    transform: translateY(0);
    box-shadow: -3px 6px 0 $color-button-shadow;
  }
  50% {
    transform: translateY(-4px);
    box-shadow: -3px 12px 0 $color-button-shadow;
  }
}
</style>
