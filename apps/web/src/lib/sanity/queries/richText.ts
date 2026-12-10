import { q, Selection } from "groqd";
import { BUTTON_FRAGMENT, CUSTOM_URL_FRAGMENT } from "./link";
import { IMAGE_FRAGMENT } from "./fragments";

// Links in rich text. Pages picked as a link only come with their ID, so this
// fetches their address as well.
export const CUSTOM_LINK_ANNOTATION_FRAGMENT: any = {
  _key: q.string(),
  _type: q.string(),
  customLink: q("customLink").grab(CUSTOM_URL_FRAGMENT),
} satisfies Selection;

export const BASE_BLOCK_FRAGMENT: any = {
  _key: q.string().optional(),
  _type: q.string(),
  children: q.array(
    q.object({
      _key: q.string(),
      _type: q.string(),
      marks: q.array(q.string()),
      text: q.string(),
    }),
  ),
  level: q.number().optional(),
  listItem: q.string().optional(),
  markDefs: q("markDefs[]", { isArray: true })
    .filter()
    .select({
      '_type == "customLink"': CUSTOM_LINK_ANNOTATION_FRAGMENT,
      default: ["{...}", q.object({})],
    }),
  style: q.string().optional(),
} satisfies Selection;

export const BUTTON_BLOCK_FRAGMENT: any = {
  ...BUTTON_FRAGMENT,
} satisfies Selection;

export const BUTTON_GROUP_BLOCK_FRAGMENT: any = {
  _key: q.string(),
  _type: q.string(),
  buttons: q("buttons[]", { isArray: true }).grab(BUTTON_BLOCK_FRAGMENT),
};

export const IMAGE_BLOCK_FRAGMENT: any = {
  _key: q.string(),
  ...IMAGE_FRAGMENT,
  maxWidth: q.number().nullable(),
} satisfies Selection;

const VIDEO_BLOCK_FRAGMENT: any = {
  _key: q.string(),
  _type: q.string(),
  url: q.string(),
} satisfies Selection;

export const RICHTEXT_BLOCKS = {
  '_type == "block"': BASE_BLOCK_FRAGMENT,
  '_type == "image"': IMAGE_BLOCK_FRAGMENT,
  '_type == "buttonGroup"': BUTTON_GROUP_BLOCK_FRAGMENT,
  '_type == "video"': VIDEO_BLOCK_FRAGMENT,
};
