export const id = 39;
export const ids = [39];
export const modules = {
  38827: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      DUMP_GAP_MS: () => zF,
      DiagSink: () => iF,
      ITEM_GAP_MS: () => oF,
      ITEM_METADATA_BYTES: () => KF,
      MAX_LINE_CHARS: () => WF,
      MAX_MESSAGE_BYTES: () => vF
    });
    const HF = "bloxdDiagSinkDays",
      oF = 4e4,
      vF = 2048,
      WF = 400,
      tF = 262144,
      KF = 1500,
      zF = 6e5,
      CF = new TextEncoder;

    function qF(FF) {
      return CF.encode(FF).length
    }

    function gF(FF) {
      return KF + qF(FF)
    }
    class iF {
      constructor(FF, jF) {
        this.claim = FF, this.deps = jF, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = jF.now()
      }
      start() {
        setInterval((() => {
          this.Mq()
        }), oF), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(FF) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(FF) {
          const jF = FF.replace(/\n/g, " | ");
          if (jF.length <= WF) return jF;
          let pF = WF - 3;
          const HF = jF.charCodeAt(pF - 1);
          return HF >= 55296 && HF <= 56319 && pF--, `${jF.slice(0,pF)}...`
        }(FF)) : this.dropped = !0)
      }
      Mq() {
        this.deps.now() - this.lastDumpMs >= zF && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < oF - 1e3) return;
        const FF = this.readDay(),
          jF = [];
        let pF = 0,
          HF = null;
        for (const oF of this.queue) {
          const WF = qF(oF) + (jF.length > 0 ? 1 : 0);
          if (pF + WF > vF) break;
          const zF = KF + pF + WF;
          if (this.pageBytes + zF > tF) {
            HF = "page";
            break
          }
          if (!this.dayFits(FF, jF.length + 1, zF)) {
            HF = "day";
            break
          }
          jF.push(oF), pF += WF
        }
        null === HF && this.dropped && jF.length === this.queue.length && (HF = "page"), this.queue.splice(0, jF.length), jF.length > 0 && !this.sendCharged(FF, jF.join("\n"), jF.length, "lines") || null !== HF && this.stopAt(HF, FF)
      }
      queueDumps() {
        for (const [FF, jF] of this.deps.dumps()) {
          const pF = jF.split("\n").slice(0, 20),
            HF = pF.join("\n");
          if (this.sentDumps.get(FF) !== HF) {
            this.sentDumps.set(FF, HF);
            for (const jF of pF) this.add(`[dump:${FF}] ${jF}`)
          }
        }
      }
      stopAt(FF, jF) {
        this.stopped = !0, this.queue.length = 0;
        const pF = "page" === FF ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === FF) {
          if (jF.capSent) return;
          jF.capSent = !0
        } else if (!this.dayFits(jF, 1, gF(pF))) return;
        this.sendCharged(jF, pF, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(FF, jF, pF) {
        return FF.lines + jF <= this.claim.perClientLines && FF.bytes + pF <= this.dayBytes()
      }
      readDays() {
        var FF;
        return null !== (FF = this.deps.storage.getItem(HF)) && void 0 !== FF ? FF : {}
      }
      readDay() {
        const FF = new Date(this.deps.now()).toISOString().slice(0, 10),
          jF = this.readDays()[this.claim.claimId];
        return (null === jF || void 0 === jF ? void 0 : jF.day) === FF ? jF : {
          day: FF,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(FF) {
        const jF = Object.fromEntries(Object.entries(this.readDays()).filter((jF => {
          let [, pF] = jF;
          return pF.day === FF.day
        })));
        return jF[this.claim.claimId] = FF, this.deps.storage.setItem(HF, jF)
      }
      sendCharged(FF, jF, pF, HF) {
        const oF = gF(jF);
        return FF.lines += pF, FF.bytes += oF, this.writeDay(FF) ? (this.pageLines += pF, this.pageBytes += oF, this.lastSentMs = this.deps.now(), this.deps.send(jF, {
          diag_kind: HF
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);