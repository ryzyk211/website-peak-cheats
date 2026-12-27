export const KOMERZA_STORE_ID = process.env.NEXT_PUBLIC_KOMERZA_STORE_ID || "";

export const CHECKOUT_EMAIL_KEY = "checkout-email";
export const CHECKOUT_COUPON_KEY = "checkout-coupon";

export const KOMERZA_COUPON_MIN_LENGTH = 3;
export const KOMERZA_COUPON_MAX_LENGTH = 32;

export const KOMERZA_PRODUCTS = {
  "arc-raiders": {
    productId: "7f97b1fa-ba16-46b8-8906-fa800e462a2e",
    variants: {
      "1 Day License": "03ec450f-b312-4321-b777-fed97dbe6651",
      "7 Days License": "efbf8864-30e7-4952-ac8c-2722a1204100",
      "30 Days License": "1c613c0b-ef2b-4019-97cd-93d1762c7c22",
      "Lifetime License": "f9be16cf-e873-44ea-af96-cb6376e67d7f",
    },
  },
  "rob-run": {
    productId: "69dc4629-c96f-4fa5-87bf-67c9365ae36d",
    variants: {
      "1 Day License": "0d3f3465-d92e-4ee1-a51e-c30b8a9343b3",
      "7 Days License": "fae2c46f-49c6-4268-8ea2-ae863da5ec27",
      "30 Days License": "37251a5f-2b7f-4bbe-bd9c-4c3a14a49d54",
      "Lifetime License": "e4f528a1-85fb-440c-85f4-df4bd8ebbb64",
    },
  },
  "call-of-duty": {
    productId: "409039cf-48a3-466b-807a-d31beacc9c85",
    variants: {
      "1 Day License": "66252959-33ab-4dab-93ad-4e18f9fa15f3",
      "7 Days License": "6be6003f-02d5-40a1-97cf-fba95beaf2ef",
      "30 Days License": "06004808-3f4f-4814-90da-e69c338c5625",
      "Lifetime License": "1a78244d-26fb-4327-b8e3-b31c0600d6b3",
    },
  },
  "fortnite-private": {
    productId: "8b838c03-547c-438f-8a08-7b735664d42c",
    variants: {
      "1 Day License": "d3fe6bb2-655a-48ba-96b9-02e97d5f0938",
      "7 Days License": "a0a2a3a8-4bae-4f27-b28e-add0d52cfac7",
      "30 Days License": "9fdae751-9237-4eba-a045-ab84a4b08055",
      "Lifetime License": "48ae262f-58be-4ddf-b6b2-046cfb5f6e41",
    },
  },
  "permanent-spoofer": {
    productId: "66f394b8-5959-4b96-b748-8603604f8398",
    variants: {
      "One-Time License": "5876165c-4fe3-4195-b8fa-178dd37788f4",
      "Lifetime License": "f7c252cc-eea3-44be-b213-f901c48a35f9",
    },
  },
  "apex-legends": {
    productId: "92d5ff1f-0bcb-49a7-8cd2-5a4894997255",
    variants: {
      "1 Day License": "94e4ae4b-5da6-4c07-86c1-ca49fd3396c1",
      "7 Days License": "cac2689e-c716-4e70-a9bc-6265bb3a70de",
      "30 Days License": "b9a03f2e-5357-496e-8eb3-95597e7a4677",
      "Lifetime License": "bd3f2dc0-503a-46b2-965d-d4506098b278",
    },
  },
  "temporary-spoofer": {
    productId: "ba2025fa-958b-4d1f-b3ad-dd18431241b5",
    variants: {
      "1 Day License": "99152fd1-5051-4641-81f2-28d7875c8fe3",
      "7 Days License": "666a1949-d397-4b47-84b7-9521bc024c9e",
      "30 Days License": "39bec95a-a37b-45cc-83b5-729965aed0b7",
      "90 Days License": "bfe1baec-5aae-432a-932a-0491666fb174",
    },
  },
};

export function isKomerzaConfigured() {
  return Boolean(KOMERZA_STORE_ID);
}

export function hasKomerzaProduct(slug) {
  return Boolean(KOMERZA_PRODUCTS[slug]);
}

export function getKomerzaVariantIds(slug, variantLabel) {
  const product = KOMERZA_PRODUCTS[slug];
  if (!product) return null;

  const variantId = product.variants[variantLabel];
  if (!variantId) return null;

  return {
    productId: product.productId,
    variantId,
  };
}

export function getUnsupportedCartItems(items = []) {
  return items.filter((item) => !getKomerzaVariantIds(item.slug, item.variant));
}

function getKomerzaClient() {
  if (typeof window === "undefined") {
    throw new Error("Checkout is only available in the browser.");
  }

  if (!KOMERZA_STORE_ID) {
    throw new Error("Checkout is not configured yet. Add your Komerza store ID.");
  }

  if (!window.komerza) {
    throw new Error("Payment system is still loading. Try again in a moment.");
  }

  window.komerza.init(KOMERZA_STORE_ID);
  return window.komerza;
}

export function waitForKomerza(timeoutMs = 10000) {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Checkout is only available in the browser."));
      return;
    }

    const startedAt = Date.now();

    const tick = () => {
      try {
        resolve(getKomerzaClient());
        return;
      } catch (error) {
        if (Date.now() - startedAt >= timeoutMs) {
          reject(error);
          return;
        }

        window.setTimeout(tick, 50);
      }
    };

    tick();
  });
}

export async function syncKomerzaBasket(items) {
  const unsupported = getUnsupportedCartItems(items);
  if (unsupported.length) {
    const names = unsupported.map((item) => `${item.name} (${item.variant})`).join(", ");
    throw new Error(`These products are not available for checkout yet: ${names}.`);
  }

  const komerza = await waitForKomerza();
  komerza.clearBasket();

  for (const item of items) {
    const mapping = getKomerzaVariantIds(item.slug, item.variant);
    komerza.addToBasket(mapping.productId, mapping.variantId, item.quantity);
  }

  return komerza;
}

export async function startKomerzaCheckout({ items, email, couponCode = "" }) {
  const normalizedEmail = String(email || "").trim();
  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    throw new Error("Enter a valid email address to continue.");
  }

  if (!items.length) {
    throw new Error("Your cart is empty.");
  }

  const coupon = validateKomerzaCoupon(couponCode);
  const komerza = await syncKomerzaBasket(items);
  komerza.createBasketBackup?.();

  const response = await komerza.checkout(normalizedEmail, coupon || undefined);

  if (!response?.success) {
    komerza.restoreBasketFromBackup?.();
    throw new Error(formatKomerzaCheckoutError(response));
  }

  if (typeof window !== "undefined") {
    persistCheckoutEmail(normalizedEmail);
    persistCheckoutCoupon(coupon);
  }

  return response;
}

export function normalizeKomerzaCoupon(couponCode = "") {
  return String(couponCode || "").trim();
}

export function validateKomerzaCoupon(couponCode = "") {
  const coupon = normalizeKomerzaCoupon(couponCode);
  if (!coupon) return "";

  if (coupon.length < KOMERZA_COUPON_MIN_LENGTH || coupon.length > KOMERZA_COUPON_MAX_LENGTH) {
    throw new Error(`Coupon code must be between ${KOMERZA_COUPON_MIN_LENGTH} and ${KOMERZA_COUPON_MAX_LENGTH} characters.`);
  }

  return coupon;
}

export function formatKomerzaCheckoutError(response) {
  if (!response) return "Checkout failed. Please try again.";

  if (Array.isArray(response.invalidFields) && response.invalidFields.length) {
    const couponError = response.invalidFields.find((field) => field.fieldName === "coupon" || field.fieldName === "couponCode");
    if (couponError?.reason) return couponError.reason;

    const emailError = response.invalidFields.find((field) => field.fieldName === "email" || field.fieldName === "emailAddress");
    if (emailError?.reason) return emailError.reason;

    const fieldMessage = response.invalidFields.map((field) => field.reason).filter(Boolean).join(" ");
    if (fieldMessage) return fieldMessage;
  }

  return response.message || "Checkout failed. Please try again.";
}

export function readCheckoutCoupon() {
  if (typeof window === "undefined") return "";

  try {
    return window.sessionStorage.getItem(CHECKOUT_COUPON_KEY) || "";
  } catch {
    return "";
  }
}

export function persistCheckoutCoupon(couponCode = "") {
  if (typeof window === "undefined") return;

  try {
    const coupon = normalizeKomerzaCoupon(couponCode);
    if (coupon) {
      window.sessionStorage.setItem(CHECKOUT_COUPON_KEY, coupon);
      return;
    }

    window.sessionStorage.removeItem(CHECKOUT_COUPON_KEY);
  } catch {
    // Ignore storage errors and keep checkout usable.
  }
}

export function persistCheckoutEmail(email = "") {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(CHECKOUT_EMAIL_KEY, String(email || "").trim());
  } catch {
    // Ignore storage errors and keep checkout usable.
  }
}

export function readCheckoutEmail() {
  if (typeof window === "undefined") return "";

  try {
    return window.sessionStorage.getItem(CHECKOUT_EMAIL_KEY) || "";
  } catch {
    return "";
  }
}
