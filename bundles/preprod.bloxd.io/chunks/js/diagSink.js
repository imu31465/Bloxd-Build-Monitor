export const id = 40;
export const ids = [40];
export const modules = {
  42837: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      DUMP_GAP_MS: () => Yk,
      DiagSink: () => Qk,
      ITEM_GAP_MS: () => Sk,
      ITEM_METADATA_BYTES: () => Vk,
      MAX_LINE_CHARS: () => wk,
      MAX_MESSAGE_BYTES: () => Tk,
      PAGE_LINES: () => ik
    });
    const Xk = "bloxdDiagSinkDays",
      Sk = 4e4,
      Tk = 2048,
      wk = 400,
      ik = 500,
      Gk = 262144,
      Vk = 1500,
      Yk = 6e5,
      dk = new TextEncoder;

    function uk(kk) {
      return dk.encode(kk).length
    }

    function Kk(kk) {
      return Vk + uk(kk)
    }
    class Qk {
      constructor(kk, ek) {
        this.claim = kk, this.deps = ek, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = ek.now()
      }
      start() {
        setInterval((() => {
          this.pd()
        }), Sk), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(kk) {
        this.stopped || (this.pageLines + this.queue.length < ik ? this.queue.push(function(kk) {
          const ek = kk.replace(/\n/g, " | ");
          if (ek.length <= wk) return ek;
          let Ck = wk - 3;
          const Xk = ek.charCodeAt(Ck - 1);
          return Xk >= 55296 && Xk <= 56319 && Ck--, `${ek.slice(0,Ck)}...`
        }(kk)) : this.dropped = !0)
      }
      pd() {
        this.deps.now() - this.lastDumpMs >= Yk && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Sk - 1e3) return;
        const kk = this.readDay(),
          ek = [];
        let Ck = 0,
          Xk = null;
        for (const Sk of this.queue) {
          const wk = uk(Sk) + (ek.length > 0 ? 1 : 0);
          if (Ck + wk > Tk) break;
          const ik = Vk + Ck + wk;
          if (this.pageBytes + ik > Gk) {
            Xk = "page";
            break
          }
          if (!this.dayFits(kk, ek.length + 1, ik)) {
            Xk = "day";
            break
          }
          ek.push(Sk), Ck += wk
        }
        null === Xk && this.dropped && ek.length === this.queue.length && (Xk = "page"), this.queue.splice(0, ek.length), ek.length > 0 && !this.sendCharged(kk, ek.join("\n"), ek.length, "lines") || null !== Xk && this.stopAt(Xk, kk)
      }
      queueDumps() {
        for (const [kk, ek] of this.deps.dumps()) {
          const Ck = ek.split("\n").slice(0, 20),
            Xk = Ck.join("\n");
          if (this.sentDumps.get(kk) !== Xk) {
            this.sentDumps.set(kk, Xk);
            for (const ek of Ck) this.add(`[dump:${kk}] ${ek}`)
          }
        }
      }
      stopAt(kk, ek) {
        this.stopped = !0, this.queue.length = 0;
        const Ck = "page" === kk ? `diag_cap: the page's cap (${ik} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === kk) {
          if (ek.capSent) return;
          ek.capSent = !0
        } else if (!this.dayFits(ek, 1, Kk(Ck))) return;
        this.sendCharged(ek, Ck, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(kk, ek, Ck) {
        return kk.lines + ek <= this.claim.perClientLines && kk.bytes + Ck <= this.dayBytes()
      }
      readDays() {
        var kk;
        return null !== (kk = this.deps.storage.getItem(Xk)) && void 0 !== kk ? kk : {}
      }
      readDay() {
        const kk = new Date(this.deps.now()).toISOString().slice(0, 10),
          ek = this.readDays()[this.claim.claimId];
        return (null === ek || void 0 === ek ? void 0 : ek.day) === kk ? ek : {
          day: kk,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(kk) {
        const ek = Object.fromEntries(Object.entries(this.readDays()).filter((ek => {
          let [, Ck] = ek;
          return Ck.day === kk.day
        })));
        return ek[this.claim.claimId] = kk, this.deps.storage.setItem(Xk, ek)
      }
      sendCharged(kk, ek, Ck, Xk) {
        const Sk = Kk(ek);
        return kk.lines += Ck, kk.bytes += Sk, this.writeDay(kk) ? (this.pageLines += Ck, this.pageBytes += Sk, this.lastSentMs = this.deps.now(), this.deps.send(ek, {
          diag_kind: Xk
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);