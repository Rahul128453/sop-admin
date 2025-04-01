import type { Component } from "@builder.io/sdk";

export const FooterConfig: Component = {
  name: "Footer",
  image:
    "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F34d037363934402f93d0e69598a217b8",
  inputs: [
    {
      name: "logoUrl",
      friendlyName: "Logo",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
    },
    {
      name: "email",
      friendlyName: "Email",
      type: "string",
      defaultValue: "customerservices@simpleonlinedoctor.com.au",
    },
    {
      name: "phone",
      friendlyName: "Phone",
      type: "string",
      defaultValue: "(02) 1234 5678",
    },
    {
      name: "hours",
      friendlyName: "Hours",
      type: "string",
      defaultValue: "Sat-Sun: 10am-2pm",
    },
    {
      name: "socialMedias",
      friendlyName: "Social media icons for footer",
      type: "list",
      subFields: [
        {
          name: "imageSrc",
          friendlyName: "Image",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true,
        },
        {
          name: "mediaName",
          friendlyName: "Name",
          type: "text",
          defaultValue: "LinkedIn",
          required: true,
        },
        {
          name: "mediaUrl",
          friendlyName: "Url link for redirection",
          type: "text",
          defaultValue: "Answer to be provided here.",
          required: true,
        },
      ],
    },
    {
      name: "certificates",
      friendlyName: "List of certificates",
      type: "list",
      subFields: [
        {
          name: "imageSrc",
          friendlyName: "Upload Image",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true,
        },
        {
          name: "imageAlt",
          friendlyName: "Alternate text for image",
          type: "text",
          defaultValue: "Answer to be provided here.",
          required: true,
        },
        {
          name: "height",
          friendlyName: "Height",
          type: "enum",
          defaultValue: "Full",
          helperText:
            "Define the size of the certificate icon within the list.",
          enum: ["Full", "Medium", "Small"],
        },
      ],
    },
    {
      name: "paymentIcons",
      friendlyName: "List of payment icons",
      type: "list",
      subFields: [
        {
          name: "imageSrc",
          friendlyName: "Upload Image",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true,
        },
        {
          name: "imageAlt",
          friendlyName: "Alternate text for image",
          type: "text",
          defaultValue: "Answer to be provided here.",
          required: true,
        },
      ],
    },
    {
      name: "linksData",
      type: "list",
      max: 4,
      defaultValue: [
        { headline: "Popular" },
        { headline: "Simple" },
        { headline: "Support" },
        { headline: "More" },
      ],
      subFields: [
        {
          name: "headline",
          type: "string",
          friendlyName: "Title for list data",
          defaultValue: "Section Name",
        },
        {
          name: "links",
          friendlyName: "Add links in the Section list data",
          type: "list",
          subFields: [
            {
              name: "url",
              type: "string",
              defaultValue: "https://example.com",
              friendlyName: "Redirection Url",
            },
            {
              name: "title",
              type: "string",
              friendlyName: "Name to show in the footer",
              defaultValue: "Example Link",
            },
          ],
        },
      ],
      onChange: (options) => {
        if (options.get("linksData").length > 4) {
          options.set("linksData", options.get("linksData").slice(0, 4));
          alert("You can add a maximum of 4 items to this list.");
        }
      },
    },
  ],
};
