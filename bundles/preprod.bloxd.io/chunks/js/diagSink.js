export const id = 41;
export const ids = [41];
export const modules = {
  40132: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      DUMP_GAP_MS: () => oT,
      DiagSink: () => WT,
      ITEM_GAP_MS: () => yT,
      ITEM_METADATA_BYTES: () => GT,
      MAX_LINE_CHARS: () => xT,
      MAX_MESSAGE_BYTES: () => rT
    });
    const dT = "bloxdDiagSinkDays",
      yT = 4e4,
      rT = 2048,
      xT = 400,
      YT = 262144,
      GT = 1500,
      oT = 6e5,
      VT = new TextEncoder;

    function hT(TT) {
      return VT.encode(TT).length
    }

    function mT(TT) {
      return GT + hT(TT)
    }
    class WT {
      constructor(TT, wT) {
        this.claim = TT, this.deps = wT, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = wT.now()
      }
      start() {
        setInterval((() => {
          this.wm()
        }), yT), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(TT) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(TT) {
          const wT = TT.replace(/\n/g, " | ");
          if (wT.length <= xT) return wT;
          let NT = xT - 3;
          const dT = wT.charCodeAt(NT - 1);
          return dT >= 55296 && dT <= 56319 && NT--, `${wT.slice(0,NT)}...`
        }(TT)) : this.dropped = !0)
      }
      wm() {
        this.deps.now() - this.lastDumpMs >= oT && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < yT - 1e3) return;
        const TT = this.readDay(),
          wT = [];
        let NT = 0,
          dT = null;
        for (const yT of this.queue) {
          const xT = hT(yT) + (wT.length > 0 ? 1 : 0);
          if (NT + xT > rT) break;
          const oT = GT + NT + xT;
          if (this.pageBytes + oT > YT) {
            dT = "page";
            break
          }
          if (!this.dayFits(TT, wT.length + 1, oT)) {
            dT = "day";
            break
          }
          wT.push(yT), NT += xT
        }
        null === dT && this.dropped && wT.length === this.queue.length && (dT = "page"), this.queue.splice(0, wT.length), wT.length > 0 && !this.sendCharged(TT, wT.join("\n"), wT.length, "lines") || null !== dT && this.stopAt(dT, TT)
      }
      queueDumps() {
        for (const [TT, wT] of this.deps.dumps()) {
          const NT = wT.split("\n").slice(0, 20),
            dT = NT.join("\n");
          if (this.sentDumps.get(TT) !== dT) {
            this.sentDumps.set(TT, dT);
            for (const wT of NT) this.add(`[dump:${TT}] ${wT}`)
          }
        }
      }
      stopAt(TT, wT) {
        this.stopped = !0, this.queue.length = 0;
        const NT = "page" === TT ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === TT) {
          if (wT.capSent) return;
          wT.capSent = !0
        } else if (!this.dayFits(wT, 1, mT(NT))) return;
        this.sendCharged(wT, NT, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(TT, wT, NT) {
        return TT.lines + wT <= this.claim.perClientLines && TT.bytes + NT <= this.dayBytes()
      }
      readDays() {
        var TT;
        return null !== (TT = this.deps.storage.getItem(dT)) && void 0 !== TT ? TT : {}
      }
      readDay() {
        const TT = new Date(this.deps.now()).toISOString().slice(0, 10),
          wT = this.readDays()[this.claim.claimId];
        return (null === wT || void 0 === wT ? void 0 : wT.day) === TT ? wT : {
          day: TT,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(TT) {
        const wT = Object.fromEntries(Object.entries(this.readDays()).filter((wT => {
          let [, NT] = wT;
          return NT.day === TT.day
        })));
        return wT[this.claim.claimId] = TT, this.deps.storage.setItem(dT, wT)
      }
      sendCharged(TT, wT, NT, dT) {
        const yT = mT(wT);
        return TT.lines += NT, TT.bytes += yT, this.writeDay(TT) ? (this.pageLines += NT, this.pageBytes += yT, this.lastSentMs = this.deps.now(), this.deps.send(wT, {
          diag_kind: dT
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);