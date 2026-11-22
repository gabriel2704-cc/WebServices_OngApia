export class CardAjuda {
  constructor({
    id = null,
    title,
    description,
    icon = 'Heart',
    linkLabel = null,
    linkUrl = null,
    sortOrder = 0,
    isVisible = true,
    createdAt = null,
  }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.icon = icon;
    this.linkLabel = linkLabel;
    this.linkUrl = linkUrl;
    this.sortOrder = sortOrder;
    this.isVisible = Boolean(isVisible);
    this.createdAt = createdAt;
  }
}
