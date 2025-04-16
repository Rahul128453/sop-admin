import type { Component } from "@builder.io/sdk";

import type { Options } from "@/lib/types";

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
      name: "topBarContent",
      friendlyName: "Top bar content",
      type: "list",
      max: 3,
      subFields: [
        {
          name: "topImageUrl",
          friendlyName: "Top bar image",
          type: "file",
          required: true,
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
        },
        {
          name: "topLabel",
          friendlyName: "A heading or introductory text",
          defaultValue: "Free next day delivery on orders over £35",
          type: "text",
          required: true,
        },
        {
          name: "shouldShowOnMobile",
          friendlyName: "Is it visible on mobile?",
          defaultValue: "Free next day delivery on orders over £35",
          type: "boolean",
          required: true,
        },
      ],
      onChange: function (options: Options) {
        if ((options.get("topBarContent") as Array<Object>)?.length > 3) {
          options.set(
            "topBarContent",
            (options.get("topBarContent") as Array<Object>)?.slice(0, 3)
          );
          alert("You can add a maximum of 3 items");
        }
      },
    },
    {
      name: "blogContent",
      friendlyName: "Blog content",
      type: "object",
      required: true,
      subFields: [
        {
          name: "blogTopic",
          friendlyName: "Blog topic",
          type: "text",
          defaultValue: "Weight loss",
          required: true,
        },
        {
          name: "blogImage",
          friendlyName: "Blog image",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true,
        },
        {
          name: "blogImageAltText",
          friendlyName: "Blog image alt text",
          type: "text",
          defaultValue: "Blog Image",
          required: true,
        },
        {
          name: "blogTitle",
          friendlyName: "Blog title",
          type: "text",
          defaultValue: "What are probiotics?",
          required: true,
        },
        {
          name: "blogSubTitle",
          friendlyName: "Blog sub title",
          type: "text",
          defaultValue: "6 min read",
          required: true,
        },
        {
          name: "blogLink",
          friendlyName: "Blog link",
          type: "text",
          defaultValue: "/blogs",
          required: true,
        },
      ],
    },
    {
      name: "logoUrl",
      friendlyName: "Header Logo",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
    },
    {
      name: "cartLogo",
      friendlyName: "Cart icon",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
      defaultValue:
        "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fd046df90589b4646935d9bbf7e507827",
    },
    {
      name: "userLogo",
      friendlyName: "User logo icon",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
      defaultValue:
        "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F0bc623fade2b4024a72c5b16ae1dfb7b",
    },
    {
      name: "countryLogo",
      friendlyName: "Country logo icon",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
      defaultValue:
        "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb44f5b942a45406db6b06998380cba1c",
    },
    {
      name: "topSearchTitle",
      friendlyName: "Top search title",
      defaultValue: "Top searches on Simple",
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
      defaultValue: "/login/",
      type: "string",
      required: false,
    },
    {
      name: "viewBasketRoute",
      friendlyName:
        "Route to redirect to basket page when clicking on View Basket button",
      defaultValue: "/basket/",
      type: "string",
      required: false,
    },
  ],
};
