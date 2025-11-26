class VideoManager {
  private static instance: VideoManager;
  private readonly maxSlots = 3;
  private readonly availableSlots: number[] = [0, 1, 2];
  private readonly activeSlots = new Map<string, number>();
  private usageOrder: string[] = [];

  private constructor() {}

  static get shared(): VideoManager {
    if (!VideoManager.instance) {
      VideoManager.instance = new VideoManager();
    }

    return VideoManager.instance;
  }

  acquire(cardId: string): number | null {
    if (this.activeSlots.has(cardId)) {
      this.touch(cardId);
      return this.activeSlots.get(cardId)!;
    }

    if (this.activeSlots.size < this.maxSlots && this.availableSlots.length > 0) {
      const slot = this.availableSlots.shift()!;
      this.activeSlots.set(cardId, slot);
      this.touch(cardId);
      return slot;
    }

    const lruCardId = this.usageOrder.shift();
    if (lruCardId && this.activeSlots.has(lruCardId)) {
      const slot = this.activeSlots.get(lruCardId)!;
      this.activeSlots.delete(lruCardId);
      this.activeSlots.set(cardId, slot);
      this.touch(cardId);
      return slot;
    }

    // No slots available right now
    return null;
  }

  release(cardId: string) {
    if (!this.activeSlots.has(cardId)) {
      return;
    }

    const slot = this.activeSlots.get(cardId)!;
    this.activeSlots.delete(cardId);
    this.availableSlots.push(slot);
    this.usageOrder = this.usageOrder.filter(id => id !== cardId);
  }

  private touch(cardId: string) {
    this.usageOrder = this.usageOrder.filter(id => id !== cardId);
    this.usageOrder.push(cardId);
  }
}

export default VideoManager;
