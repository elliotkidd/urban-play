import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import {
  Award,
  BookA,
  BookMarked,
  CogIcon,
  File,
  FileText,
  FormInput,
  Grid2x2,
  Hammer,
  Lightbulb,
  type LucideIcon,
  MessageCircleQuestion,
  PaletteIcon,
  PanelBottomIcon,
  PanelTopDashedIcon,
  Quote,
  Settings2,
  User,
} from "lucide-react";
import type {
  StructureBuilder,
  StructureResolverContext,
} from "sanity/structure";

import type { SchemaType, SingletonType } from "./schemaTypes";
import { getTitleCase } from "./utils/helper";

type Base<T = SchemaType> = {
  id?: string;
  type: T;
  preview?: boolean;
  title?: string;
  icon?: LucideIcon;
};

type CreateSingleTon = {
  S: StructureBuilder;
} & Base<SingletonType>;

const createSingleTon = ({ S, type, title, icon }: CreateSingleTon) => {
  const newTitle = title ?? getTitleCase(type);
  return S.listItem()
    .title(newTitle)
    .icon(icon ?? File)
    .child(S.document().schemaType(type).documentId(type));
};

type CreateList = {
  S: StructureBuilder;
} & Base;

// This function creates a list item for a type. It takes a StructureBuilder instance (S),
// a type, an icon, and a title as parameters. It generates a title for the type if not provided,
// and uses a default icon if not provided. It then returns a list item with the generated or
// provided title and icon.

const createList = ({ S, type, icon, title, id }: CreateList) => {
  const newTitle = title ?? getTitleCase(type);
  return S.documentTypeListItem(type)
    .id(id ?? type)
    .title(newTitle)
    .icon(icon ?? File);
};

type CreateIndexList = {
  S: StructureBuilder;
  list: Base;
  index: Base<SingletonType>;
  context: StructureResolverContext;
};

// "Home Page" opens the page picked in Global Settings, or Global Settings
// itself if none is picked yet
const createPagesList = ({
  S,
  context,
}: {
  S: StructureBuilder;
  context: StructureResolverContext;
}) =>
  S.listItem()
    .title("Pages")
    .icon(BookA)
    .child(
      S.list()
        .title("Pages")
        .items([
          S.listItem()
            .id("homePage")
            .title("Home Page")
            .icon(BookA)
            .child(async () => {
              const homePageId = await context
                .getClient({ apiVersion: "2025-02-19" })
                .fetch<string | null>(`*[_id == "settings"][0].homePage._ref`);

              return homePageId
                ? S.document().schemaType("page").documentId(homePageId)
                : S.document().schemaType("settings").documentId("settings");
            }),
          S.documentTypeListItem("page").title("Pages").icon(File),
        ]),
    );

const createIndexListWithOrderableItems = ({
  S,
  index,
  list,
  context,
}: CreateIndexList) => {
  const indexTitle = index.title ?? getTitleCase(index.type);
  const listTitle = list.title ?? getTitleCase(list.type);
  return S.listItem()
    .title(listTitle)
    .icon(index.icon ?? File)
    .child(
      S.list()
        .title(indexTitle)
        .items([
          S.listItem()
            .title(indexTitle)
            .icon(index.icon ?? File)
            .child(
              S.document()
                .views([S.view.form()])
                .schemaType(index.type)
                .documentId(index.type),
            ),
          orderableDocumentListDeskItem({
            type: list.type,
            S,
            context,
            icon: list.icon ?? File,
            title: `${listTitle}`,
          }),
        ]),
    );
};

export const structure = (
  S: StructureBuilder,
  context: StructureResolverContext,
) => {
  return S.list()
    .title("Content")
    .items([
      createPagesList({ S, context }),
      S.divider(),
      createIndexListWithOrderableItems({
        S,
        index: { type: "projectIndex", icon: Grid2x2 },
        list: { type: "project", title: "Projects", icon: Hammer },
        context,
      }),
      createList({ S, type: "solution", title: "Solutions", icon: Lightbulb }),
      S.divider(),
      orderableDocumentListDeskItem({
        S,
        type: "award",
        title: "Awards",
        icon: Award,
        context,
      }),
      createList({
        S,
        type: "faq",
        title: "FAQs",
        icon: MessageCircleQuestion,
      }),
      createList({ S, type: "testimony", title: "Testimonies", icon: Quote }),
      createList({ S, type: "form", title: "Forms", icon: FormInput }),
      S.divider(),
      createIndexListWithOrderableItems({
        S,
        index: { type: "blogIndex", icon: BookMarked },
        list: { type: "blog", title: "Blogs", icon: FileText },
        context,
      }),
      createList({ S, type: "category", title: "Categories", icon: Lightbulb }),
      createList({ S, type: "author", title: "Authors", icon: User }),
      S.divider(),
      S.listItem()
        .title("Site Configuration")
        .icon(Settings2)
        .child(
          S.list()
            .title("Site Configuration")
            .items([
              createSingleTon({
                S,
                type: "navbar",
                title: "Navigation",
                icon: PanelTopDashedIcon,
              }),
              createSingleTon({
                S,
                type: "footer",
                title: "Footer",
                icon: PanelBottomIcon,
              }),
              createSingleTon({
                S,
                type: "settings",
                title: "Global Settings",
                icon: CogIcon,
              }),
              createList({
                S,
                type: "colorScheme",
                title: "Color Schemes",
                icon: PaletteIcon,
              }),
            ]),
        ),
    ]);
};
