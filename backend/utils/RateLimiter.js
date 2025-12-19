class SlidingWindowLog {
    constructor(limit, windowSizeInSeconds) {
        this.limit = limit;
        this.windowSizeInMs = windowSizeInSeconds * 1000;
        this.storage = new Map();
        this.startCleanupInterval();
    }

    tryAccess(key) {
        const now = Date.now();
        const windowStart = now - this.windowSizeInMs;
        
        let timestamps = this.storage.get(key) || [];
        timestamps = timestamps.filter(ts => ts > windowStart);

        if (timestamps.length < this.limit) {
            timestamps.push(now);
            this.storage.set(key, timestamps);
            return true;
        } else {
            this.storage.set(key, timestamps);
            return false;
        }
    }

    startCleanupInterval() {
        setInterval(() => {
            const now = Date.now();
            const windowStart = now - this.windowSizeInMs;
            for (const [key, timestamps] of this.storage.entries()) {
                const validTimestamps = timestamps.filter(ts => ts > windowStart);
                if (validTimestamps.length === 0) {
                    this.storage.delete(key);
                } else {
                    this.storage.set(key, validTimestamps);
                }
            }
        }, 60000);
    }
}

module.exports = SlidingWindowLog;