export const id = 41;
export const ids = [41];
export const modules = {
  41884: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      DUMP_GAP_MS: () => yk,
      DiagSink: () => Ek,
      ITEM_GAP_MS: () => Yk,
      ITEM_METADATA_BYTES: () => ck,
      MAX_LINE_CHARS: () => wk,
      MAX_MESSAGE_BYTES: () => Qk
    });
    const rk = "bloxdDiagSinkDays",
      Yk = 4e4,
      Qk = 2048,
      wk = 400,
      Tk = 262144,
      ck = 1500,
      yk = 6e5,
      Uk = new TextEncoder;

    function Ak(kk) {
      return Uk.encode(kk).length
    }

    function Ck(kk) {
      return ck + Ak(kk)
    }
    class Ek {
      constructor(kk, Rk) {
        this.claim = kk, this.deps = Rk, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Rk.now()
      }
      start() {
        setInterval((() => {
          this.vA()
        }), Yk), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(kk) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(kk) {
          const Rk = kk.replace(/\n/g, " | ");
          if (Rk.length <= wk) return Rk;
          let jk = wk - 3;
          const rk = Rk.charCodeAt(jk - 1);
          return rk >= 55296 && rk <= 56319 && jk--, `${Rk.slice(0,jk)}...`
        }(kk)) : this.dropped = !0)
      }
      vA() {
        this.deps.now() - this.lastDumpMs >= yk && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Yk - 1e3) return;
        const kk = this.readDay(),
          Rk = [];
        let jk = 0,
          rk = null;
        for (const Yk of this.queue) {
          const wk = Ak(Yk) + (Rk.length > 0 ? 1 : 0);
          if (jk + wk > Qk) break;
          const yk = ck + jk + wk;
          if (this.pageBytes + yk > Tk) {
            rk = "page";
            break
          }
          if (!this.dayFits(kk, Rk.length + 1, yk)) {
            rk = "day";
            break
          }
          Rk.push(Yk), jk += wk
        }
        null === rk && this.dropped && Rk.length === this.queue.length && (rk = "page"), this.queue.splice(0, Rk.length), Rk.length > 0 && !this.sendCharged(kk, Rk.join("\n"), Rk.length, "lines") || null !== rk && this.stopAt(rk, kk)
      }
      queueDumps() {
        for (const [kk, Rk] of this.deps.dumps()) {
          const jk = Rk.split("\n").slice(0, 20),
            rk = jk.join("\n");
          if (this.sentDumps.get(kk) !== rk) {
            this.sentDumps.set(kk, rk);
            for (const Rk of jk) this.add(`[dump:${kk}] ${Rk}`)
          }
        }
      }
      stopAt(kk, Rk) {
        this.stopped = !0, this.queue.length = 0;
        const jk = "page" === kk ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === kk) {
          if (Rk.capSent) return;
          Rk.capSent = !0
        } else if (!this.dayFits(Rk, 1, Ck(jk))) return;
        this.sendCharged(Rk, jk, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(kk, Rk, jk) {
        return kk.lines + Rk <= this.claim.perClientLines && kk.bytes + jk <= this.dayBytes()
      }
      readDays() {
        var kk;
        return null !== (kk = this.deps.storage.getItem(rk)) && void 0 !== kk ? kk : {}
      }
      readDay() {
        const kk = new Date(this.deps.now()).toISOString().slice(0, 10),
          Rk = this.readDays()[this.claim.claimId];
        return (null === Rk || void 0 === Rk ? void 0 : Rk.day) === kk ? Rk : {
          day: kk,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(kk) {
        const Rk = Object.fromEntries(Object.entries(this.readDays()).filter((Rk => {
          let [, jk] = Rk;
          return jk.day === kk.day
        })));
        return Rk[this.claim.claimId] = kk, this.deps.storage.setItem(rk, Rk)
      }
      sendCharged(kk, Rk, jk, rk) {
        const Yk = Ck(Rk);
        return kk.lines += jk, kk.bytes += Yk, this.writeDay(kk) ? (this.pageLines += jk, this.pageBytes += Yk, this.lastSentMs = this.deps.now(), this.deps.send(Rk, {
          diag_kind: rk
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);