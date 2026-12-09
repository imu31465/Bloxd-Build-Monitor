export const id = 40;
export const ids = [40];
export const modules = {
  40403: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      DUMP_GAP_MS: () => et,
      DiagSink: () => Ot,
      ITEM_GAP_MS: () => Rt,
      ITEM_METADATA_BYTES: () => Gt,
      MAX_LINE_CHARS: () => bt,
      MAX_MESSAGE_BYTES: () => At
    });
    const Lt = "bloxdDiagSinkDays",
      Rt = 4e4,
      At = 2048,
      bt = 400,
      Ut = 262144,
      Gt = 1500,
      et = 6e5,
      kt = new TextEncoder;

    function mt(tt) {
      return kt.encode(tt).length
    }

    function Tt(tt) {
      return Gt + mt(tt)
    }
    class Ot {
      constructor(tt, pt) {
        this.claim = tt, this.deps = pt, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = pt.now()
      }
      start() {
        setInterval((() => {
          this.Pm()
        }), Rt), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(tt) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(tt) {
          const pt = tt.replace(/\n/g, " | ");
          if (pt.length <= bt) return pt;
          let ht = bt - 3;
          const Lt = pt.charCodeAt(ht - 1);
          return Lt >= 55296 && Lt <= 56319 && ht--, `${pt.slice(0,ht)}...`
        }(tt)) : this.dropped = !0)
      }
      Pm() {
        this.deps.now() - this.lastDumpMs >= et && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Rt - 1e3) return;
        const tt = this.readDay(),
          pt = [];
        let ht = 0,
          Lt = null;
        for (const Rt of this.queue) {
          const bt = mt(Rt) + (pt.length > 0 ? 1 : 0);
          if (ht + bt > At) break;
          const et = Gt + ht + bt;
          if (this.pageBytes + et > Ut) {
            Lt = "page";
            break
          }
          if (!this.dayFits(tt, pt.length + 1, et)) {
            Lt = "day";
            break
          }
          pt.push(Rt), ht += bt
        }
        null === Lt && this.dropped && pt.length === this.queue.length && (Lt = "page"), this.queue.splice(0, pt.length), pt.length > 0 && !this.sendCharged(tt, pt.join("\n"), pt.length, "lines") || null !== Lt && this.stopAt(Lt, tt)
      }
      queueDumps() {
        for (const [tt, pt] of this.deps.dumps()) {
          const ht = pt.split("\n").slice(0, 20),
            Lt = ht.join("\n");
          if (this.sentDumps.get(tt) !== Lt) {
            this.sentDumps.set(tt, Lt);
            for (const pt of ht) this.add(`[dump:${tt}] ${pt}`)
          }
        }
      }
      stopAt(tt, pt) {
        this.stopped = !0, this.queue.length = 0;
        const ht = "page" === tt ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === tt) {
          if (pt.capSent) return;
          pt.capSent = !0
        } else if (!this.dayFits(pt, 1, Tt(ht))) return;
        this.sendCharged(pt, ht, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(tt, pt, ht) {
        return tt.lines + pt <= this.claim.perClientLines && tt.bytes + ht <= this.dayBytes()
      }
      readDays() {
        var tt;
        return null !== (tt = this.deps.storage.getItem(Lt)) && void 0 !== tt ? tt : {}
      }
      readDay() {
        const tt = new Date(this.deps.now()).toISOString().slice(0, 10),
          pt = this.readDays()[this.claim.claimId];
        return (null === pt || void 0 === pt ? void 0 : pt.day) === tt ? pt : {
          day: tt,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(tt) {
        const pt = Object.fromEntries(Object.entries(this.readDays()).filter((pt => {
          let [, ht] = pt;
          return ht.day === tt.day
        })));
        return pt[this.claim.claimId] = tt, this.deps.storage.setItem(Lt, pt)
      }
      sendCharged(tt, pt, ht, Lt) {
        const Rt = Tt(pt);
        return tt.lines += ht, tt.bytes += Rt, this.writeDay(tt) ? (this.pageLines += ht, this.pageBytes += Rt, this.lastSentMs = this.deps.now(), this.deps.send(pt, {
          diag_kind: Lt
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);