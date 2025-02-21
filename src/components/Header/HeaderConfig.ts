import type { Component } from "@builder.io/sdk";

export const HeaderConfig: Component = {
  name: "Header",
  image:
    "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Ff37c8653724b411886a57f0ce7ad8dc8",
  inputs: [
    {
      name: "topBar",
      type: "boolean",
      defaultValue: true,
      friendlyName: "Top bar visibility",
      helperText: "Toggle to top announcement bar is visible or not.",
    },
    {
      name: "topImageUrl",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      friendlyName: "Top bar image",
      helperText: "Toggle to top announcement bar is visible or not.",
    },
    {
      name: "topLabel",
      friendlyName: "A heading or introductory text",
      defaultValue: "Free next day delivery on orders over £35",
      type: "text",
      required: true,
    },
    {
      name: "logoUrl",
      friendlyName: "Header Logo",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
    },
    {
      name: "MobileLogoUrl",
      friendlyName: "Header Logo for Mobile and Tablet",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
    },
    {
      name: "topSearchTitle",
      friendlyName: "Top search title",
      defaultValue: "Top searches on Simple",
      type: "string",
      required: true,
    },
    {
      name: "textForAdviceSupportSection",
      friendlyName: "Text for advice and support label",
      defaultValue: "Advice & support",
      type: "string",
      required: true,
    },
    {
      name: "textForAdviceSupportUrl",
      friendlyName: "Text for advice and support Url",
      defaultValue: "/Advice&support",
      type: "string",
      required: true,
    },
    {
      name: "topSearch",
      type: "list",
      required: true,
      subFields: [
        {
          name: "label",
          friendlyName: "Labels for Search",
          type: "string",
          required: true,
        },
        {
          name: "url",
          friendlyName: "Url for Above label",
          type: "string",
          required: true,
        },
      ],
    },
    {
      name: "myAccountMenu",
      friendlyName: "My Account Menu",
      type: "list",
      required: true,
      subFields: [
        {
          name: "icon",
          friendlyName: "Menu Icon",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true,
        },
        {
          name: "label",
          friendlyName: "Menu Label",
          type: "string",
          required: true,
        },
        {
          name: "url",
          friendlyName: "Redirection URL",
          type: "string",
          required: true,
        },
        {
          name: "showBadge",
          friendlyName: "Show Badge",
          type: "boolean",
        },
        {
          name: "badgeNumber",
          friendlyName: "Badge Number",
          type: "number",
          showIf(options) {
            return options.get("showBadge");
          },
        },
        {
          name: "showDivider",
          friendlyName: "Show Divider",
          type: "boolean",
        },
      ],
    },
    {
      name: "loginRoute",
      friendlyName: "Route to redirect to login page",
      defaultValue: "/login",
      type: "string",
      required: false,
    },
    {
      name: "viewBasketRoute",
      friendlyName:
        "Route to redirect to basket page when clicking on View Basket button",
      defaultValue: "/basket",
      type: "string",
      required: false,
    },
  ],
};
