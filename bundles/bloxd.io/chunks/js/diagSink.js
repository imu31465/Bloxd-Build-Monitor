export const id = 39;
export const ids = [39];
export const modules = {
  38669: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      DUMP_GAP_MS: () => Sr,
      DiagSink: () => qr,
      ITEM_GAP_MS: () => sr,
      ITEM_METADATA_BYTES: () => kr,
      MAX_LINE_CHARS: () => Cr,
      MAX_MESSAGE_BYTES: () => Kr
    });
    const pr = "bloxdDiagSinkDays",
      sr = 4e4,
      Kr = 2048,
      Cr = 400,
      br = 262144,
      kr = 1500,
      Sr = 6e5,
      Rr = new TextEncoder;

    function Nr(rr) {
      return Rr.encode(rr).length
    }

    function yr(rr) {
      return kr + Nr(rr)
    }
    class qr {
      constructor(rr, Lr) {
        this.claim = rr, this.deps = Lr, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Lr.now()
      }
      start() {
        setInterval((() => {
          this.ON()
        }), sr), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(rr) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(rr) {
          const Lr = rr.replace(/\n/g, " | ");
          if (Lr.length <= Cr) return Lr;
          let tr = Cr - 3;
          const pr = Lr.charCodeAt(tr - 1);
          return pr >= 55296 && pr <= 56319 && tr--, `${Lr.slice(0,tr)}...`
        }(rr)) : this.dropped = !0)
      }
      ON() {
        this.deps.now() - this.lastDumpMs >= Sr && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < sr - 1e3) return;
        const rr = this.readDay(),
          Lr = [];
        let tr = 0,
          pr = null;
        for (const sr of this.queue) {
          const Cr = Nr(sr) + (Lr.length > 0 ? 1 : 0);
          if (tr + Cr > Kr) break;
          const Sr = kr + tr + Cr;
          if (this.pageBytes + Sr > br) {
            pr = "page";
            break
          }
          if (!this.dayFits(rr, Lr.length + 1, Sr)) {
            pr = "day";
            break
          }
          Lr.push(sr), tr += Cr
        }
        null === pr && this.dropped && Lr.length === this.queue.length && (pr = "page"), this.queue.splice(0, Lr.length), Lr.length > 0 && !this.sendCharged(rr, Lr.join("\n"), Lr.length, "lines") || null !== pr && this.stopAt(pr, rr)
      }
      queueDumps() {
        for (const [rr, Lr] of this.deps.dumps()) {
          const tr = Lr.split("\n").slice(0, 20),
            pr = tr.join("\n");
          if (this.sentDumps.get(rr) !== pr) {
            this.sentDumps.set(rr, pr);
            for (const Lr of tr) this.add(`[dump:${rr}] ${Lr}`)
          }
        }
      }
      stopAt(rr, Lr) {
        this.stopped = !0, this.queue.length = 0;
        const tr = "page" === rr ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === rr) {
          if (Lr.capSent) return;
          Lr.capSent = !0
        } else if (!this.dayFits(Lr, 1, yr(tr))) return;
        this.sendCharged(Lr, tr, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(rr, Lr, tr) {
        return rr.lines + Lr <= this.claim.perClientLines && rr.bytes + tr <= this.dayBytes()
      }
      readDays() {
        var rr;
        return null !== (rr = this.deps.storage.getItem(pr)) && void 0 !== rr ? rr : {}
      }
      readDay() {
        const rr = new Date(this.deps.now()).toISOString().slice(0, 10),
          Lr = this.readDays()[this.claim.claimId];
        return (null === Lr || void 0 === Lr ? void 0 : Lr.day) === rr ? Lr : {
          day: rr,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(rr) {
        const Lr = Object.fromEntries(Object.entries(this.readDays()).filter((Lr => {
          let [, tr] = Lr;
          return tr.day === rr.day
        })));
        return Lr[this.claim.claimId] = rr, this.deps.storage.setItem(pr, Lr)
      }
      sendCharged(rr, Lr, tr, pr) {
        const sr = yr(Lr);
        return rr.lines += tr, rr.bytes += sr, this.writeDay(rr) ? (this.pageLines += tr, this.pageBytes += sr, this.lastSentMs = this.deps.now(), this.deps.send(Lr, {
          diag_kind: pr
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);