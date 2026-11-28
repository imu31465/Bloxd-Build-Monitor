export const id = 37;
export const ids = [37];
export const modules = {
  37915: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      DUMP_GAP_MS: () => Ct,
      DiagSink: () => It,
      ITEM_GAP_MS: () => qt,
      ITEM_METADATA_BYTES: () => Qt,
      MAX_LINE_CHARS: () => Wt,
      MAX_MESSAGE_BYTES: () => Kt
    });
    const dt = "bloxdDiagSinkDays",
      qt = 4e4,
      Kt = 2048,
      Wt = 400,
      Dt = 262144,
      Qt = 1500,
      Ct = 6e5,
      Jt = new TextEncoder;

    function Vt(tt) {
      return Jt.encode(tt).length
    }

    function pt(tt) {
      return Qt + Vt(tt)
    }
    class It {
      constructor(tt, jt) {
        this.claim = tt, this.deps = jt, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = jt.now()
      }
      start() {
        setInterval((() => {
          this.BJ()
        }), qt), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(tt) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(tt) {
          const jt = tt.replace(/\n/g, " | ");
          if (jt.length <= Wt) return jt;
          let bt = Wt - 3;
          const dt = jt.charCodeAt(bt - 1);
          return dt >= 55296 && dt <= 56319 && bt--, `${jt.slice(0,bt)}...`
        }(tt)) : this.dropped = !0)
      }
      BJ() {
        this.deps.now() - this.lastDumpMs >= Ct && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < qt - 1e3) return;
        const tt = this.readDay(),
          jt = [];
        let bt = 0,
          dt = null;
        for (const qt of this.queue) {
          const Wt = Vt(qt) + (jt.length > 0 ? 1 : 0);
          if (bt + Wt > Kt) break;
          const Ct = Qt + bt + Wt;
          if (this.pageBytes + Ct > Dt) {
            dt = "page";
            break
          }
          if (!this.dayFits(tt, jt.length + 1, Ct)) {
            dt = "day";
            break
          }
          jt.push(qt), bt += Wt
        }
        null === dt && this.dropped && jt.length === this.queue.length && (dt = "page"), this.queue.splice(0, jt.length), jt.length > 0 && !this.sendCharged(tt, jt.join("\n"), jt.length, "lines") || null !== dt && this.stopAt(dt, tt)
      }
      queueDumps() {
        for (const [tt, jt] of this.deps.dumps()) {
          const bt = jt.split("\n").slice(0, 20),
            dt = bt.join("\n");
          if (this.sentDumps.get(tt) !== dt) {
            this.sentDumps.set(tt, dt);
            for (const jt of bt) this.add(`[dump:${tt}] ${jt}`)
          }
        }
      }
      stopAt(tt, jt) {
        this.stopped = !0, this.queue.length = 0;
        const bt = "page" === tt ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === tt) {
          if (jt.capSent) return;
          jt.capSent = !0
        } else if (!this.dayFits(jt, 1, pt(bt))) return;
        this.sendCharged(jt, bt, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(tt, jt, bt) {
        return tt.lines + jt <= this.claim.perClientLines && tt.bytes + bt <= this.dayBytes()
      }
      readDays() {
        var tt;
        return null !== (tt = this.deps.storage.getItem(dt)) && void 0 !== tt ? tt : {}
      }
      readDay() {
        const tt = new Date(this.deps.now()).toISOString().slice(0, 10),
          jt = this.readDays()[this.claim.claimId];
        return (null === jt || void 0 === jt ? void 0 : jt.day) === tt ? jt : {
          day: tt,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(tt) {
        const jt = Object.fromEntries(Object.entries(this.readDays()).filter((jt => {
          let [, bt] = jt;
          return bt.day === tt.day
        })));
        return jt[this.claim.claimId] = tt, this.deps.storage.setItem(dt, jt)
      }
      sendCharged(tt, jt, bt, dt) {
        const qt = pt(jt);
        return tt.lines += bt, tt.bytes += qt, this.writeDay(tt) ? (this.pageLines += bt, this.pageBytes += qt, this.lastSentMs = this.deps.now(), this.deps.send(jt, {
          diag_kind: dt
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);