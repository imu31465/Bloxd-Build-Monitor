export const id = 41;
export const ids = [41];
export const modules = {
  41357: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      DUMP_GAP_MS: () => yY,
      DiagSink: () => CY,
      ITEM_GAP_MS: () => HY,
      ITEM_METADATA_BYTES: () => VY,
      MAX_LINE_CHARS: () => qY,
      MAX_MESSAGE_BYTES: () => vY
    });
    const lY = "bloxdDiagSinkDays",
      HY = 4e4,
      vY = 2048,
      qY = 400,
      BY = 262144,
      VY = 1500,
      yY = 6e5,
      pY = new TextEncoder;

    function ZY(YY) {
      return pY.encode(YY).length
    }

    function fY(YY) {
      return VY + ZY(YY)
    }
    class CY {
      constructor(YY, QY) {
        this.claim = YY, this.deps = QY, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = QY.now()
      }
      start() {
        setInterval((() => {
          this.AZ()
        }), HY), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(YY) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(YY) {
          const QY = YY.replace(/\n/g, " | ");
          if (QY.length <= qY) return QY;
          let bY = qY - 3;
          const lY = QY.charCodeAt(bY - 1);
          return lY >= 55296 && lY <= 56319 && bY--, `${QY.slice(0,bY)}...`
        }(YY)) : this.dropped = !0)
      }
      AZ() {
        this.deps.now() - this.lastDumpMs >= yY && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < HY - 1e3) return;
        const YY = this.readDay(),
          QY = [];
        let bY = 0,
          lY = null;
        for (const HY of this.queue) {
          const qY = ZY(HY) + (QY.length > 0 ? 1 : 0);
          if (bY + qY > vY) break;
          const yY = VY + bY + qY;
          if (this.pageBytes + yY > BY) {
            lY = "page";
            break
          }
          if (!this.dayFits(YY, QY.length + 1, yY)) {
            lY = "day";
            break
          }
          QY.push(HY), bY += qY
        }
        null === lY && this.dropped && QY.length === this.queue.length && (lY = "page"), this.queue.splice(0, QY.length), QY.length > 0 && !this.sendCharged(YY, QY.join("\n"), QY.length, "lines") || null !== lY && this.stopAt(lY, YY)
      }
      queueDumps() {
        for (const [YY, QY] of this.deps.dumps()) {
          const bY = QY.split("\n").slice(0, 20),
            lY = bY.join("\n");
          if (this.sentDumps.get(YY) !== lY) {
            this.sentDumps.set(YY, lY);
            for (const QY of bY) this.add(`[dump:${YY}] ${QY}`)
          }
        }
      }
      stopAt(YY, QY) {
        this.stopped = !0, this.queue.length = 0;
        const bY = "page" === YY ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === YY) {
          if (QY.capSent) return;
          QY.capSent = !0
        } else if (!this.dayFits(QY, 1, fY(bY))) return;
        this.sendCharged(QY, bY, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(YY, QY, bY) {
        return YY.lines + QY <= this.claim.perClientLines && YY.bytes + bY <= this.dayBytes()
      }
      readDays() {
        var YY;
        return null !== (YY = this.deps.storage.getItem(lY)) && void 0 !== YY ? YY : {}
      }
      readDay() {
        const YY = new Date(this.deps.now()).toISOString().slice(0, 10),
          QY = this.readDays()[this.claim.claimId];
        return (null === QY || void 0 === QY ? void 0 : QY.day) === YY ? QY : {
          day: YY,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(YY) {
        const QY = Object.fromEntries(Object.entries(this.readDays()).filter((QY => {
          let [, bY] = QY;
          return bY.day === YY.day
        })));
        return QY[this.claim.claimId] = YY, this.deps.storage.setItem(lY, QY)
      }
      sendCharged(YY, QY, bY, lY) {
        const HY = fY(QY);
        return YY.lines += bY, YY.bytes += HY, this.writeDay(YY) ? (this.pageLines += bY, this.pageBytes += HY, this.lastSentMs = this.deps.now(), this.deps.send(QY, {
          diag_kind: lY
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);