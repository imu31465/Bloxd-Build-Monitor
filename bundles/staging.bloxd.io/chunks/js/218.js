export const id = 218;
export const ids = [218];
export const modules = {
  10646: (rr, Lr) => {
    Lr.discordURLBuilder = function(rr) {
      var Lr;
      const tr = (null === (Lr = null === window || void 0 === window ? void 0 : window.location) || void 0 === Lr ? void 0 : Lr.hostname) || "localhost",
        pr = rr.hostname.split("."),
        sr = !rr.hostname.includes("trycloudflare.com") && !rr.hostname.includes("discordsays.com") && pr.length > 2 ? `/${pr[0]}` : "";
      return rr.pathname.startsWith("/.proxy") ? `${rr.protocol}//${tr}${sr}${rr.pathname}${rr.search}` : `${rr.protocol}//${tr}/.proxy/colyseus${sr}${rr.pathname}${rr.search}`
    }
  },
  10633: (rr, Lr, tr) => {
    var pr, sr, Kr, Cr, br = tr(10553),
      kr = tr(10641),
      Sr = tr(10602);
    pr = new WeakMap, sr = new WeakMap, Kr = new WeakMap, Cr = new WeakMap, Lr.Auth = class {
      constructor(rr) {
        this.http = rr, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, pr.set(this, !1), sr.set(this, void 0), Kr.set(this, void 0), Cr.set(this, Sr.createNanoEvents()), kr.getItem(this.settings.key, (rr => this.token = rr))
      }
      set token(rr) {
        this.http.authToken = rr
      }
      get token() {
        return this.http.authToken
      }
      onChange(rr) {
        const Lr = br.__classPrivateFieldGet(this, Cr, "f").on("change", rr);
        return br.__classPrivateFieldGet(this, pr, "f") || br.__classPrivateFieldSet(this, sr, new Promise(((rr, Lr) => {
          this.getUserData().then((rr => {
            this.emitChange(Object.assign(Object.assign({}, rr), {
              token: this.token
            }))
          })).catch((rr => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            rr()
          }))
        })), "f"), br.__classPrivateFieldSet(this, pr, !0, "f"), Lr
      }
      getUserData() {
        return br.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(rr, Lr, tr) {
        return br.__awaiter(this, void 0, void 0, (function*() {
          const pr = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: rr,
              password: Lr,
              options: tr
            }
          })).data;
          return this.emitChange(pr), pr
        }))
      }
      signInWithEmailAndPassword(rr, Lr) {
        return br.__awaiter(this, void 0, void 0, (function*() {
          const tr = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: rr,
              password: Lr
            }
          })).data;
          return this.emitChange(tr), tr
        }))
      }
      signInAnonymously(rr) {
        return br.__awaiter(this, void 0, void 0, (function*() {
          const Lr = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: rr
            }
          })).data;
          return this.emitChange(Lr), Lr
        }))
      }
      sendPasswordResetEmail(rr) {
        return br.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: rr
            }
          })).data
        }))
      }
      signInWithProvider(rr) {
        return br.__awaiter(this, arguments, void 0, (function*(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((tr, pr) => {
            const sr = Lr.width || 480,
              Cr = Lr.height || 768,
              kr = this.token ? `?token=${this.token}` : "",
              Sr = `Login with ${rr[0].toUpperCase()+rr.substring(1)}`,
              Rr = this.http.client.getHttpEndpoint(`${Lr.prefix||`${this.settings.path}/provider`}/${rr}${kr}`),
              Nr = screen.width / 2 - sr / 2,
              yr = screen.height / 2 - Cr / 2;
            br.__classPrivateFieldSet(this, Kr, window.open(Rr, Sr, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + sr + ", height=" + Cr + ", top=" + yr + ", left=" + Nr), "f");
            const qr = rr => {
                void 0 === rr.data.user && void 0 === rr.data.token || (clearInterval(Br), br.__classPrivateFieldGet(this, Kr, "f").close(), br.__classPrivateFieldSet(this, Kr, void 0, "f"), window.removeEventListener("message", qr), void 0 !== rr.data.error ? pr(rr.data.error) : (tr(rr.data), this.emitChange(rr.data)))
              },
              Br = setInterval((() => {
                br.__classPrivateFieldGet(this, Kr, "f") && !br.__classPrivateFieldGet(this, Kr, "f").closed || (br.__classPrivateFieldSet(this, Kr, void 0, "f"), pr("Dr"), window.removeEventListener("message", qr))
              }), 200);
            window.addEventListener("message", qr)
          }))
        }))
      }
      signOut() {
        return br.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(rr) {
        void 0 !== rr.token && (this.token = rr.token, null === rr.token ? kr.removeItem(this.settings.key) : kr.setItem(this.settings.key, rr.token)), br.__classPrivateFieldGet(this, Cr, "f").emit("change", rr)
      }
    }
  },
  10548: (rr, Lr, tr) => {
    var pr, sr = tr(10553),
      Kr = tr(10556),
      Cr = tr(10564),
      br = tr(10625),
      kr = tr(10633),
      Sr = tr(10646);
    class Rr extends Error {
      constructor(rr, Lr) {
        super(rr), this.code = Lr, this.name = "MatchMakeError", Object.setPrototypeOf(this, Rr.prototype)
      }
    }
    const Nr = "undefined" !== typeof window && "undefined" !== typeof(null === (pr = null === window || void 0 === window ? void 0 : window.location) || void 0 === pr ? void 0 : pr.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class yr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nr,
          Lr = arguments.length > 1 ? arguments[1] : void 0;
        var tr, pr;
        if ("string" === typeof rr) {
          const Lr = rr.startsWith("/") ? new URL(rr, Nr) : new URL(rr),
            tr = "https:" === Lr.protocol || "wss:" === Lr.protocol,
            pr = Number(Lr.port || (tr ? 443 : 80));
          this.settings = {
            hostname: Lr.hostname,
            pathname: Lr.pathname,
            port: pr,
            secure: tr,
            searchParams: Lr.searchParams.toString() || void 0
          }
        } else void 0 === rr.port && (rr.port = rr.secure ? 443 : 80), void 0 === rr.pathname && (rr.pathname = ""), this.settings = rr;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new br.HTTP(this, (null === Lr || void 0 === Lr ? void 0 : Lr.headers) || {}), this.auth = new kr.Auth(this.http), this.urlBuilder = null === Lr || void 0 === Lr ? void 0 : Lr.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (pr = null === (tr = null === window || void 0 === window ? void 0 : window.location) || void 0 === tr ? void 0 : tr.hostname) || void 0 === pr ? void 0 : pr.includes("discordsays.com")) && (this.urlBuilder = Sr.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(rr) {
        return sr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tr = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", rr, Lr, tr)
        }))
      }
      create(rr) {
        return sr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tr = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", rr, Lr, tr)
        }))
      }
      join(rr) {
        return sr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tr = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", rr, Lr, tr)
        }))
      }
      joinById(rr) {
        return sr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tr = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", rr, Lr, tr)
        }))
      }
      reconnect(rr, Lr) {
        return sr.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof rr && "string" === typeof Lr) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [tr, pr] = rr.split(":");
          if (!tr || !pr) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", tr, {
            reconnectionToken: pr
          }, Lr)
        }))
      }
      consumeSeatReservation(rr, Lr, tr) {
        return sr.__awaiter(this, void 0, void 0, (function*() {
          const pr = this.createRoom(rr.room.name, Lr);
          pr.roomId = rr.room.roomId, pr.sessionId = rr.sessionId;
          const Cr = {
            sessionId: pr.sessionId
          };
          rr.reconnectionToken && (Cr.reconnectionToken = rr.reconnectionToken);
          const br = tr || pr;
          return pr.connect(this.buildEndpoint(rr.room, Cr, rr.protocol), rr.devMode && (() => sr.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${pr.roomId}'...`);
            let tr = 0;
            const Kr = () => sr.__awaiter(this, void 0, void 0, (function*() {
              tr++;
              try {
                yield this.consumeSeatReservation(rr, Lr, br), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${pr.roomId}'`)
              } catch (sr) {
                tr < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${tr} out of 8)`), setTimeout(Kr, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Kr, 2e3)
          }))), br, rr, this.http.headers), new Promise(((rr, Lr) => {
            const tr = (rr, tr) => Lr(new Kr.ServerError(rr, tr));
            br.onError.once(tr), br.onJoin.once((() => {
              br.onError.remove(tr), setTimeout((() => {
                try {
                  const rr = [34, 106, 12, 125, 51, 244, 144, 127, 70, 82, 188, 234, 121, 230, 162, 104, 240, 28, 193, 176];
                  rr && br.WE(128, new Uint8Array(rr))
                } catch {}
              }), 3e3), rr(br)
            }))
          }))
        }))
      }
      createMatchMakeRequest(rr, Lr) {
        return sr.__awaiter(this, arguments, void 0, (function*(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            pr = arguments.length > 3 ? arguments[3] : void 0,
            sr = arguments.length > 4 ? arguments[4] : void 0;
          const Kr = (yield this.http.post(`matchmake/${rr}/${Lr}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(tr)
          })).data;
          if (Kr.error) throw new Rr(Kr.error, Kr.code);
          return "reconnect" === rr && (Kr.reconnectionToken = tr.reconnectionToken), yield this.consumeSeatReservation(Kr, pr, sr)
        }))
      }
      createRoom(rr, Lr) {
        return new Cr.Ey(rr, Lr)
      }
      buildEndpoint(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          pr = this.settings.searchParams || "";
        this.http.authToken && (Lr._authToken = this.http.authToken);
        for (const Cr in Lr) Lr.hasOwnProperty(Cr) && (pr += (pr ? "&" : "") + `${Cr}=${Lr[Cr]}`);
        "h3" === tr && (tr = "http");
        let sr = this.settings.secure ? `${tr}s://` : `${tr}://`;
        rr.publicAddress ? sr += `${rr.publicAddress}` : sr += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Kr = `${sr}/${rr.processId}/${rr.roomId}?${pr}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Kr)) : Kr
      }
      getHttpEndpoint() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Lr = rr.startsWith("/") ? rr : `/${rr}`;
        let tr = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Lr}`;
        return this.settings.searchParams && (tr += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(tr)) : tr
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    yr.VERSION = "0.16.22", Lr.Client = yr, Lr.MatchMakeError = Rr
  },
  10570: (rr, Lr, tr) => {
    var pr = tr(10574),
      sr = tr(10581);
    Lr.Connection = class {
      constructor(rr) {
        if (this.events = {}, "h3" === rr) this.transport = new pr.H3TransportTransport(this.events);
        else this.transport = new sr.WebSocketTransport(this.events)
      }
      connect(rr, Lr) {
        this.transport.connect.call(this.transport, rr, Lr)
      }
      send(rr) {
        this.transport.send(rr)
      }
      sendUnreliable(rr) {
        this.transport.sendUnreliable(rr)
      }
      close(rr, Lr) {
        this.transport.close(rr, Lr)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10625: (rr, Lr, tr) => {
    var pr = tr(10556);

    function sr(rr) {
      var Lr = Object.create(null);
      return rr && Object.keys(rr).forEach((function(tr) {
        if ("default" !== tr) {
          var pr = Object.getOwnPropertyDescriptor(rr, tr);
          Object.defineProperty(Lr, tr, pr.get ? pr : {
            enumerable: !0,
            get: function() {
              return rr[tr]
            }
          })
        }
      })), Lr.default = rr, Object.freeze(Lr)
    }
    var Kr = sr(tr(10631));
    Lr.HTTP = class {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = rr, this.headers = Lr
      }
      get(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", rr, Lr)
      }
      post(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", rr, Lr)
      }
      del(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", rr, Lr)
      }
      put(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", rr, Lr)
      }
      request(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Kr[rr](this.client.getHttpEndpoint(Lr), this.getOptions(tr)).catch((rr => {
          var Lr;
          if (rr.aborted) throw new pr.AbortError("Request aborted");
          const tr = rr.statusCode,
            sr = (null === (Lr = rr.data) || void 0 === Lr ? void 0 : Lr.error) || rr.statusMessage || rr.message;
          if (!tr && !sr) throw rr;
          throw new pr.ServerError(tr, sr)
        }))
      }
      getOptions(rr) {
        return rr.headers = Object.assign({}, this.headers, rr.headers), this.authToken && (rr.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (rr.withCredentials = !0), rr
      }
    }
  },
  10594: (rr, Lr) => {
    var tr, pr;
    Lr.Protocol = void 0, (tr = Lr.Protocol || (Lr.Protocol = {}))[tr.HANDSHAKE = 9] = "HANDSHAKE", tr[tr.JOIN_ROOM = 10] = "JOIN_ROOM", tr[tr.ERROR = 11] = "ERROR", tr[tr.LEAVE_ROOM = 12] = "LEAVE_ROOM", tr[tr.ROOM_DATA = 13] = "ROOM_DATA", tr[tr.ROOM_STATE = 14] = "ROOM_STATE", tr[tr.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", tr[tr.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", tr[tr.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Lr.ErrorCode = void 0, (pr = Lr.ErrorCode || (Lr.ErrorCode = {}))[pr.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", pr[pr.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", pr[pr.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", pr[pr.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", pr[pr.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", pr[pr.AUTH_FAILED = 4215] = "AUTH_FAILED", pr[pr.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10564: (rr, Lr, tr) => {
    var pr = tr(10570),
      sr = tr(10594),
      Kr = tr(10599),
      Cr = tr(10602),
      br = tr(10611),
      kr = tr(10576),
      Sr = tr(10620),
      Rr = tr(10556),
      Nr = tr(10622);
    class yr {
      constructor(rr, Lr) {
        this.onStateChange = br.createSignal(), this.onError = br.createSignal(), this.uH = br.createSignal(), this.onJoin = br.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Cr.createNanoEvents(), this.roomId = null, this.name = rr, this.packr = new Nr.Packr, this.packr.encode(void 0), Lr && (this.Xw = new(Kr.getSerializer("schema")), this.rootSchema = Lr, this.Xw.state = new Lr), this.onError(((rr, Lr) => {
          var tr;
          return null === (tr = console.warn) || void 0 === tr ? void 0 : tr.call(console, `colyseus.js - onError => (${rr}) ${Lr}`)
        })), this.uH((() => this.ze()))
      }
      connect(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          sr = arguments.length > 3 ? arguments[3] : void 0,
          Kr = arguments.length > 4 ? arguments[4] : void 0;
        const Cr = new pr.Connection(sr.protocol);
        if (tr.connection = Cr, Cr.events.onmessage = yr.prototype.onMessageCallback.bind(tr), Cr.events.onclose = function(rr) {
            var pr;
            if (!tr.hasJoined) return null === (pr = console.warn) || void 0 === pr || pr.call(console, `Room connection was closed unexpectedly (${rr.code}): ${rr.reason}`), void tr.onError.invoke(rr.code, rr.reason);
            rr.code === Rr.CloseCode.DEVMODE_RESTART && Lr ? Lr() : (tr.uH.invoke(rr.code, rr.reason), tr.destroy())
          }, Cr.events.onerror = function(rr) {
            var Lr;
            null === (Lr = console.warn) || void 0 === Lr || Lr.call(console, `Room, onError (${rr.code}): ${rr.reason}`), tr.onError.invoke(rr.code, rr.reason)
          }, "h3" === sr.protocol) {
          const Lr = new URL(rr);
          Cr.connect(Lr.origin, sr)
        } else Cr.connect(rr, Kr)
      }
      leave() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Lr => {
          this.uH((rr => Lr(rr))), this.connection ? rr ? (this.packr.buffer[0] = sr.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.uH.invoke(Rr.CloseCode.CONSENTED)
        }))
      }
      Ve(rr, Lr) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(rr), Lr)
      }
      send(rr, Lr) {
        const tr = {
          offset: 1
        };
        this.packr.buffer[0] = sr.Protocol.ROOM_DATA, "string" === typeof rr ? kr.encode.string(this.packr.buffer, rr, tr) : kr.encode.number(this.packr.buffer, rr, tr), this.packr.position = 0;
        const pr = void 0 !== Lr ? this.packr.pack(Lr, 2048 + tr.offset) : this.packr.buffer.subarray(0, tr.offset);
        this.connection.send(pr)
      }
      sendUnreliable(rr, Lr) {
        const tr = {
          offset: 1
        };
        this.packr.buffer[0] = sr.Protocol.ROOM_DATA, "string" === typeof rr ? kr.encode.string(this.packr.buffer, rr, tr) : kr.encode.number(this.packr.buffer, rr, tr), this.packr.position = 0;
        const pr = void 0 !== Lr ? this.packr.pack(Lr, 2048 + tr.offset) : this.packr.buffer.subarray(0, tr.offset);
        this.connection.sendUnreliable(pr)
      }
      WE(rr, Lr) {
        const tr = {
          offset: 1
        };
        if (this.packr.buffer[0] = sr.Protocol.ROOM_DATA_BYTES, "string" === typeof rr ? kr.encode.string(this.packr.buffer, rr, tr) : kr.encode.number(this.packr.buffer, rr, tr), Lr.byteLength + tr.offset > this.packr.buffer.byteLength) {
          const rr = new Uint8Array(tr.offset + Lr.byteLength);
          rr.set(this.packr.buffer), this.packr.useBuffer(rr)
        }
        this.packr.buffer.set(Lr, tr.offset), this.connection.send(this.packr.buffer.subarray(0, tr.offset + Lr.byteLength))
      }
      get state() {
        return this.Xw.getState()
      }
      ze() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.uH.clear(), this.onMessageHandlers.events = {}, this.Xw instanceof Sr.zW && (this.Xw.gN.root.callbacks = {})
      }
      onMessageCallback(rr) {
        const Lr = new Uint8Array(rr.data),
          tr = {
            offset: 1
          },
          pr = Lr[0];
        if (pr === sr.Protocol.JOIN_ROOM) {
          const rr = kr.decode.utf8Read(Lr, tr, Lr[tr.offset++]);
          if (this.serializerId = kr.decode.utf8Read(Lr, tr, Lr[tr.offset++]), !this.Xw) {
            const rr = Kr.getSerializer(this.serializerId);
            this.Xw = new rr
          }
          Lr.byteLength > tr.offset && this.Xw.handshake && this.Xw.handshake(Lr, tr), this.reconnectionToken = `${this.roomId}:${rr}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = sr.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (pr === sr.Protocol.ERROR) {
          const rr = kr.decode.number(Lr, tr),
            pr = kr.decode.string(Lr, tr);
          this.onError.invoke(rr, pr)
        } else if (pr === sr.Protocol.LEAVE_ROOM) this.leave();
        else if (pr === sr.Protocol.ROOM_STATE) this.Xw.setState(Lr, tr), this.onStateChange.invoke(this.Xw.getState());
        else if (pr === sr.Protocol.ROOM_STATE_PATCH) this.Xw.patch(Lr, tr), this.onStateChange.invoke(this.Xw.getState());
        else if (pr === sr.Protocol.ROOM_DATA) {
          const rr = kr.decode.stringCheck(Lr, tr) ? kr.decode.string(Lr, tr) : kr.decode.number(Lr, tr),
            pr = Lr.byteLength > tr.offset ? Nr.unpack(Lr, {
              start: tr.offset
            }) : void 0;
          this.dispatchMessage(rr, pr)
        } else if (pr === sr.Protocol.ROOM_DATA_BYTES) {
          const rr = kr.decode.stringCheck(Lr, tr) ? kr.decode.string(Lr, tr) : kr.decode.number(Lr, tr);
          this.dispatchMessage(rr, Lr.subarray(tr.offset))
        }
      }
      dispatchMessage(rr, Lr) {
        var tr;
        const pr = this.getMessageHandlerKey(rr);
        this.onMessageHandlers.events[pr] ? this.onMessageHandlers.emit(pr, Lr) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", rr, Lr) : null === (tr = console.warn) || void 0 === tr || tr.call(console, `colyseus.js: onMessage() not registered for type '${rr}'.`)
      }
      destroy() {
        this.Xw && this.Xw.teardown()
      }
      getMessageHandlerKey(rr) {
        switch (typeof rr) {
          case "string":
            return rr;
          case "number":
            return `i${rr}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Lr.Ey = yr
  },
  10641: (rr, Lr, tr) => {
    var pr = tr(10553);
    let sr;

    function Kr() {
      if (!sr) try {
        sr = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (rr) {}
      return sr || "undefined" === typeof globalThis.indexedDB || (sr = new Cr), sr || (sr = {
        cache: {},
        setItem: function(rr, Lr) {
          this.cache[rr] = Lr
        },
        getItem: function(rr) {
          this.cache[rr]
        },
        removeItem: function(rr) {
          delete this.cache[rr]
        }
      }), sr
    }
    class Cr {
      constructor() {
        this.dbPromise = new Promise((rr => {
          const Lr = indexedDB.open("_colyseus_storage", 1);
          Lr.onupgradeneeded = () => Lr.result.createObjectStore("store"), Lr.onsuccess = () => rr(Lr.result)
        }))
      }
      tx(rr, Lr) {
        return pr.__awaiter(this, void 0, void 0, (function*() {
          const tr = (yield this.dbPromise).transaction("store", rr).objectStore("store");
          return Lr(tr)
        }))
      }
      setItem(rr, Lr) {
        return this.tx("readwrite", (tr => tr.put(Lr, rr))).then()
      }
      getItem(rr) {
        return pr.__awaiter(this, void 0, void 0, (function*() {
          const Lr = yield this.tx("readonly", (Lr => Lr.get(rr)));
          return new Promise((rr => {
            Lr.onsuccess = () => rr(Lr.result)
          }))
        }))
      }
      removeItem(rr) {
        return this.tx("readwrite", (Lr => Lr.delete(rr))).then()
      }
    }
    Lr.getItem = function(rr, Lr) {
      const tr = Kr().getItem(rr);
      "undefined" !== typeof Promise && tr instanceof Promise ? tr.then((rr => Lr(rr))) : Lr(tr)
    }, Lr.removeItem = function(rr) {
      Kr().removeItem(rr)
    }, Lr.setItem = function(rr, Lr) {
      Kr().setItem(rr, Lr)
    }
  },
  10602: (rr, Lr) => {
    Lr.createNanoEvents = () => ({
      emit(rr) {
        let Lr = this.events[rr] || [];
        for (var tr = arguments.length, pr = new Array(tr > 1 ? tr - 1 : 0), sr = 1; sr < tr; sr++) pr[sr - 1] = arguments[sr];
        for (let Kr = 0, Cr = Lr.length; Kr < Cr; Kr++) Lr[Kr](...pr)
      },
      events: {},
      on(rr, Lr) {
        var tr;
        return (null === (tr = this.events[rr]) || void 0 === tr ? void 0 : tr.push(Lr)) || (this.events[rr] = [Lr]), () => {
          var tr;
          this.events[rr] = null === (tr = this.events[rr]) || void 0 === tr ? void 0 : tr.filter((rr => Lr !== rr))
        }
      }
    })
  },
  10611: (rr, Lr) => {
    class tr {
      constructor() {
        this.handlers = []
      }
      register(rr) {
        return this.handlers.push(rr), this
      }
      invoke() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        this.handlers.forEach((rr => rr.apply(this, Lr)))
      }
      invokeAsync() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return Promise.all(this.handlers.map((rr => rr.apply(this, Lr))))
      }
      remove(rr) {
        const Lr = this.handlers.indexOf(rr);
        this.handlers[Lr] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Lr.EventEmitter = tr, Lr.createSignal = function() {
      const rr = new tr;

      function Lr(Lr) {
        return rr.register(Lr, null === this)
      }
      return Lr.once = Lr => {
        const tr = function() {
          for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
          Lr.apply(this, sr), rr.remove(tr)
        };
        rr.register(tr)
      }, Lr.remove = Lr => rr.remove(Lr), Lr.invoke = function() {
        return rr.invoke(...arguments)
      }, Lr.invokeAsync = function() {
        return rr.invokeAsync(...arguments)
      }, Lr.clear = () => rr.clear(), Lr
    }
  },
  10556: (rr, Lr) => {
    var tr;
    Lr.CloseCode = void 0, (tr = Lr.CloseCode || (Lr.CloseCode = {}))[tr.CONSENTED = 4e3] = "CONSENTED", tr[tr.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class pr extends Error {
      constructor(rr, Lr) {
        super(Lr), this.name = "ServerError", this.code = rr
      }
    }
    class sr extends Error {
      constructor(rr) {
        super(rr), this.name = "AbortError"
      }
    }
    Lr.AbortError = sr, Lr.ServerError = pr
  },
  10535: (rr, Lr, tr) => {
    tr(10544);
    var pr = tr(10548),
      sr = tr(10594),
      Kr = tr(10564),
      Cr = tr(10633),
      br = tr(10556),
      kr = tr(10620),
      Sr = tr(10648),
      Rr = tr(10599);
    Rr.registerSerializer("schema", kr.zW), Rr.registerSerializer("none", Sr.NoneSerializer), Lr.Client = pr.Client, Lr.MatchMakeError = pr.MatchMakeError, Object.defineProperty(Lr, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return sr.ErrorCode
      }
    }), Object.defineProperty(Lr, "Protocol", {
      enumerable: !0,
      get: function() {
        return sr.Protocol
      }
    }), Lr.Ey = Kr.Ey, Lr.Auth = Cr.Auth, Lr.ServerError = br.ServerError, Lr.zW = kr.zW, Lr.getStateCallbacks = kr.getStateCallbacks, Lr.registerSerializer = Rr.registerSerializer
  },
  10544: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = rr => null !== rr && "object" === typeof rr && rr.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10648: (rr, Lr) => {
    Lr.NoneSerializer = class {
      setState(rr) {}
      getState() {
        return null
      }
      patch(rr) {}
      teardown() {}
      handshake(rr) {}
    }
  },
  10620: (rr, Lr, tr) => {
    var pr = tr(10576);
    Lr.zW = class {
      setState(rr, Lr) {
        this.gN.decode(rr, Lr)
      }
      getState() {
        return this.state
      }
      patch(rr, Lr) {
        return this.gN.decode(rr, Lr)
      }
      teardown() {
        this.gN.root.clearRefs()
      }
      handshake(rr, Lr) {
        this.state ? (pr.Reflection.decode(rr, Lr), this.gN = new pr.Decoder(this.state)) : (this.gN = pr.Reflection.decode(rr, Lr), this.state = this.gN.state)
      }
    }, Lr.getStateCallbacks = function(rr) {
      try {
        return pr.getDecoderStateCallbacks(rr.Xw.gN)
      } catch (Lr) {
        return
      }
    }
  },
  10599: (rr, Lr) => {
    const tr = {};
    Lr.getSerializer = function(rr) {
      const Lr = tr[rr];
      if (!Lr) throw new Error("missing serializer: " + rr);
      return Lr
    }, Lr.registerSerializer = function(rr, Lr) {
      tr[rr] = Lr
    }
  },
  10574: (rr, Lr, tr) => {
    var pr = tr(10553),
      sr = tr(10576);
    Lr.H3TransportTransport = class {
      constructor(rr) {
        this.events = rr, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tr = Lr.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Lr.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(rr, tr), this.wt.ready.then((rr => {
          console.log("WebTransport ready!", rr), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((rr => {
            this.reader = rr.value.readable.getReader(), this.writer = rr.value.writable.getWriter(), this.sendSeatReservation(Lr.room.roomId, Lr.sessionId, Lr.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((rr => {
            console.error("failed to read incoming stream", rr), console.error("TODO: close the connection")
          }))
        })).catch((rr => {
          console.log("WebTransport not ready!", rr), this._close()
        })), this.wt.closed.then((rr => {
          console.log("WebTransport closed w/ success", rr), this.events.onclose({
            code: rr.closeCode,
            reason: rr.reason
          })
        })).catch((rr => {
          console.log("WebTransport closed w/ error", rr), this.events.onerror(rr), this.events.onclose({
            code: rr.closeCode,
            reason: rr.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(rr) {
        const Lr = sr.encode.number(this.lengthPrefixBuffer, rr.length, {
            offset: 0
          }),
          tr = new Uint8Array(Lr + rr.length);
        tr.set(this.lengthPrefixBuffer.subarray(0, Lr), 0), tr.set(rr, Lr), this.writer.write(tr)
      }
      sendUnreliable(rr) {
        const Lr = sr.encode.number(this.lengthPrefixBuffer, rr.length, {
            offset: 0
          }),
          tr = new Uint8Array(Lr + rr.length);
        tr.set(this.lengthPrefixBuffer.subarray(0, Lr), 0), tr.set(rr, Lr), this.unreliableWriter.write(tr)
      }
      close(rr, Lr) {
        try {
          this.wt.close({
            closeCode: rr,
            reason: Lr
          })
        } catch (tr) {
          console.error(tr)
        }
      }
      readIncomingData() {
        return pr.__awaiter(this, void 0, void 0, (function*() {
          let rr;
          for (; this.isOpen;) {
            try {
              rr = yield this.reader.read();
              const Lr = rr.value,
                tr = {
                  offset: 0
                };
              do {
                const rr = sr.decode.number(Lr, tr);
                this.events.onmessage({
                  data: Lr.subarray(tr.offset, tr.offset + rr)
                }), tr.offset += rr
              } while (tr.offset < Lr.length)
            } catch (Lr) {
              -1 === Lr.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Lr);
              break
            }
            if (rr.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return pr.__awaiter(this, void 0, void 0, (function*() {
          let rr;
          for (; this.isOpen;) {
            try {
              rr = yield this.unreliableReader.read();
              const Lr = rr.value,
                tr = {
                  offset: 0
                };
              do {
                const rr = sr.decode.number(Lr, tr);
                this.events.onmessage({
                  data: Lr.subarray(tr.offset, tr.offset + rr)
                }), tr.offset += rr
              } while (tr.offset < Lr.length)
            } catch (Lr) {
              -1 === Lr.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Lr);
              break
            }
            if (rr.done) break
          }
        }))
      }
      sendSeatReservation(rr, Lr, tr) {
        const pr = {
            offset: 0
          },
          Kr = [];
        sr.encode.string(Kr, rr, pr), sr.encode.string(Kr, Lr, pr), tr && sr.encode.string(Kr, tr, pr), this.writer.write(new Uint8Array(Kr).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10581: (rr, Lr, tr) => {
    var pr = tr(10587);
    const sr = globalThis.WebSocket || pr;
    Lr.WebSocketTransport = class {
      constructor(rr) {
        this.events = rr
      }
      send(rr) {
        this.ws.send(rr)
      }
      sendUnreliable(rr) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(rr, Lr) {
        try {
          this.ws = new sr(rr, {
            headers: Lr,
            protocols: this.protocols
          })
        } catch (tr) {
          this.ws = new sr(rr, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(rr, Lr) {
        this.ws.close(rr, Lr)
      }
      get isOpen() {
        return this.ws.readyState === sr.OPEN
      }
    }
  },
  10587: rr => {
    rr.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10631: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      Lr.headers = rr.headers || {}, Lr.statusMessage = rr.statusText, Lr.statusCode = rr.status, Lr.data = rr.response
    }

    function sr(rr, Lr, tr) {
      return new Promise((function(sr, Kr) {
        tr = tr || {};
        var Cr, br, kr, Sr = new XMLHttpRequest,
          Rr = tr.body,
          Nr = tr.headers || {};
        for (Cr in tr.timeout && (Sr.timeout = tr.timeout), Sr.ontimeout = Sr.onerror = function(rr) {
            rr.timeout = "timeout" == rr.type, Kr(rr)
          }, Sr.onabort = function(rr) {
            rr.aborted = !0, Kr(rr)
          }, Sr.open(rr, Lr.href || Lr), Sr.onload = function() {
            for (kr = Sr.getAllResponseHeaders().trim().split(/[\r\n]+/), pr(Sr, Sr); br = kr.shift();) br = br.split(": "), Sr.headers[br.shift().toLowerCase()] = br.join(": ");
            if ((br = Sr.headers["content-type"]) && ~br.indexOf("application/json")) try {
              Sr.data = JSON.parse(Sr.data, tr.reviver)
            } catch (rr) {
              return pr(Sr, rr), Kr(rr)
            }(Sr.status >= 400 ? Kr : sr)(Sr)
          }, typeof FormData < "u" && Rr instanceof FormData || Rr && "object" == typeof Rr && (Nr["content-type"] = "application/json", Rr = JSON.stringify(Rr)), Sr.withCredentials = !!tr.withCredentials, Nr) Sr.setRequestHeader(Cr, Nr[Cr]);
        Sr.send(Rr), tr.signal && tr.signal.addEventListener("abort", (function() {
          Sr.abort()
        }))
      }))
    }
    tr.r(Lr), tr.d(Lr, {
      del: () => kr,
      get: () => Kr,
      patch: () => br,
      post: () => Cr,
      put: () => Sr,
      send: () => sr
    });
    var Kr = sr.bind(sr, "GET"),
      Cr = sr.bind(sr, "POST"),
      br = sr.bind(sr, "PATCH"),
      kr = sr.bind(sr, "DELETE"),
      Sr = sr.bind(sr, "PUT")
  },
  10622: (rr, Lr, tr) => {
    var pr, sr, Kr;
    tr.r(Lr), tr.d(Lr, {
      ALWAYS: () => hL,
      C1: () => jr,
      DECIMAL_FIT: () => GL,
      DECIMAL_ROUND: () => mL,
      Decoder: () => kL,
      Encoder: () => XL,
      FLOAT32_OPTIONS: () => qL,
      NEVER: () => ML,
      Packr: () => DL,
      RESERVE_START_SPACE: () => zL,
      RESET_BUFFER_MODE: () => VL,
      REUSE_BUFFER_MODE: () => QL,
      Unpackr: () => Hr,
      addExtension: () => oL,
      clearSource: () => CL,
      decode: () => yL,
      decodeIter: () => UL,
      encode: () => IL,
      encodeIter: () => rt,
      isNativeAccelerationEnabled: () => Or,
      mapsAsObjects: () => tt,
      pack: () => dL,
      roundFloat32: () => wL,
      unpack: () => RL,
      unpackMultiple: () => NL,
      useRecords: () => Lt
    });
    try {
      pr = new TextDecoder
    } catch (pt) {}
    var Cr = 0;
    const br = [];
    var kr, Sr, Rr, Nr, yr, qr = br,
      Br = 0,
      ar = {},
      er = 0,
      Zr = 0,
      vr = [],
      wr = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class xr {}
    const jr = new xr;
    jr.name = "MessagePack 0xC1";
    var gr, cr, lr, fr = !1,
      ur = 2;
    try {
      new Function("")
    } catch (pt) {
      ur = 1 / 0
    }
    class Hr {
      constructor(rr) {
        rr && (!1 === rr.useRecords && void 0 === rr.mapsAsObjects && (rr.mapsAsObjects = !0), rr.sequential && !1 !== rr.trusted && (rr.trusted = !0, rr.structures || 0 == rr.useRecords || (rr.structures = [], rr.maxSharedStructures || (rr.maxSharedStructures = 0))), rr.structures ? rr.structures.sharedLength = rr.structures.length : rr.getStructures && ((rr.structures = []).uninitialized = !0, rr.structures.sharedLength = 0), rr.int64AsNumber && (rr.int64AsType = "number")), Object.assign(this, rr)
      }
      unpack(rr, Lr) {
        if (sr) return KL((() => (CL(), this ? this.unpack(rr, Lr) : Hr.prototype.unpack.call(wr, rr, Lr))));
        rr.buffer || rr.constructor !== ArrayBuffer || (rr = "undefined" !== typeof Buffer ? Buffer.from(rr) : new Uint8Array(rr)), "object" === typeof Lr ? (Kr = Lr.end || rr.length, Cr = Lr.start || 0) : (Cr = 0, Kr = Lr > -1 ? Lr : rr.length), Br = 0, Zr = 0, Sr = null, qr = br, Rr = null, sr = rr;
        try {
          yr = rr.dataView || (rr.dataView = new DataView(rr.buffer, rr.byteOffset, rr.byteLength))
        } catch (pt) {
          if (sr = null, rr instanceof Uint8Array) throw pt;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (rr && "object" == typeof rr ? rr.constructor.name : typeof rr))
        }
        if (this instanceof Hr) {
          if (ar = this, this.structures) return kr = this.structures, Er(Lr);
          (!kr || kr.length > 0) && (kr = [])
        } else ar = wr, (!kr || kr.length > 0) && (kr = []);
        return Er(Lr)
      }
      unpackMultiple(rr, Lr) {
        let tr, pr = 0;
        try {
          fr = !0;
          let sr = rr.length,
            Kr = this ? this.unpack(rr, sr) : SL.unpack(rr, sr);
          if (!Lr) {
            for (tr = [Kr]; Cr < sr;) pr = Cr, tr.push(Er());
            return tr
          }
          if (!1 === Lr(Kr, pr, Cr)) return;
          for (; Cr < sr;)
            if (pr = Cr, !1 === Lr(Er(), pr, Cr)) return
        } catch (pt) {
          throw pt.lastPosition = pr, pt.values = tr, pt
        } finally {
          fr = !1, CL()
        }
      }
      _mergeStructures(rr, Lr) {
        cr && (rr = cr.call(this, rr)), rr = rr || [], Object.isFrozen(rr) && (rr = rr.map((rr => rr.slice(0))));
        for (let tr = 0, pr = rr.length; tr < pr; tr++) {
          let Lr = rr[tr];
          Lr && (Lr.isShared = !0, tr >= 32 && (Lr.highByte = tr - 32 >> 5))
        }
        rr.sharedLength = rr.length;
        for (let tr in Lr || [])
          if (tr >= 0) {
            let pr = rr[tr],
              sr = Lr[tr];
            sr && (pr && ((rr.restoreStructures || (rr.restoreStructures = []))[tr] = pr), rr[tr] = sr)
          } return this.structures = rr
      }
      decode(rr, Lr) {
        return this.unpack(rr, Lr)
      }
    }

    function Er(rr) {
      try {
        if (!ar.trusted && !fr) {
          let rr = kr.sharedLength || 0;
          rr < kr.length && (kr.length = rr)
        }
        let Lr;
        if (ar.randomAccessStructure && sr[Cr] < 64 && sr[Cr] >= 32 && gr ? (Lr = gr(sr, Cr, Kr, ar), sr = null, rr && rr.lazy || !Lr || (Lr = Lr.toJSON()), Cr = Kr) : Lr = Fr(), Rr && (Cr = Rr.postBundlePosition, Rr = null), fr && (kr.restoreStructures = null), Cr == Kr) kr && kr.restoreStructures && Yr(), kr = null, sr = null, Nr && (Nr = null);
        else {
          if (Cr > Kr) throw new Error("Unexpected end of MessagePack data");
          if (!fr) {
            let rr;
            try {
              rr = JSON.stringify(Lr, ((rr, Lr) => "bigint" === typeof Lr ? `${Lr}n` : Lr)).slice(0, 100)
            } catch (pt) {
              rr = "(JSON view not available " + pt + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + rr)
          }
        }
        return Lr
      } catch (pt) {
        throw kr && kr.restoreStructures && Yr(), CL(), (pt instanceof RangeError || pt.message.startsWith("Unexpected end of buffer") || Cr > Kr) && (pt.incomplete = !0), pt
      }
    }

    function Yr() {
      for (let rr in kr.restoreStructures) kr[rr] = kr.restoreStructures[rr];
      kr.restoreStructures = null
    }

    function Fr() {
      let rr = sr[Cr++];
      if (rr < 160) {
        if (rr < 128) {
          if (rr < 64) return rr;
          {
            let Lr = kr[63 & rr] || ar.getStructures && Tr()[63 & rr];
            return Lr ? (Lr.read || (Lr.read = nr(Lr, 63 & rr)), Lr.read()) : rr
          }
        }
        if (rr < 144) {
          if (rr -= 128, ar.mapsAsObjects) {
            let Lr = {};
            for (let tr = 0; tr < rr; tr++) {
              let rr = zr();
              "__proto__" === rr && (rr = "__proto_"), Lr[rr] = Fr()
            }
            return Lr
          } {
            let Lr = new Map;
            for (let tr = 0; tr < rr; tr++) Lr.set(Fr(), Fr());
            return Lr
          }
        } {
          rr -= 144;
          let Lr = new Array(rr);
          for (let tr = 0; tr < rr; tr++) Lr[tr] = Fr();
          return ar.freezeData ? Object.freeze(Lr) : Lr
        }
      }
      if (rr < 192) {
        let Lr = rr - 160;
        if (Zr >= Cr) return Sr.slice(Cr - er, (Cr += Lr) - er);
        if (0 == Zr && Kr < 140) {
          let rr = Lr < 16 ? hr(Lr) : Mr(Lr);
          if (null != rr) return rr
        }
        return Jr(Lr)
      } {
        let Lr;
        switch (rr) {
          case 192:
            return null;
          case 193:
            return Rr ? (Lr = Fr(), Lr > 0 ? Rr[1].slice(Rr.position1, Rr.position1 += Lr) : Rr[0].slice(Rr.position0, Rr.position0 -= Lr)) : jr;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Lr = sr[Cr++], void 0 === Lr) throw new Error("Unexpected end of buffer");
            return Gr(Lr);
          case 197:
            return Lr = yr.getUint16(Cr), Cr += 2, Gr(Lr);
          case 198:
            return Lr = yr.getUint32(Cr), Cr += 4, Gr(Lr);
          case 199:
            return Qr(sr[Cr++]);
          case 200:
            return Lr = yr.getUint16(Cr), Cr += 2, Qr(Lr);
          case 201:
            return Lr = yr.getUint32(Cr), Cr += 4, Qr(Lr);
          case 202:
            if (Lr = yr.getFloat32(Cr), ar.useFloat32 > 2) {
              let rr = bL[(127 & sr[Cr]) << 1 | sr[Cr + 1] >> 7];
              return Cr += 4, (rr * Lr + (Lr > 0 ? .5 : -.5) | 0) / rr
            }
            return Cr += 4, Lr;
          case 203:
            return Lr = yr.getFloat64(Cr), Cr += 8, Lr;
          case 204:
            return sr[Cr++];
          case 205:
            return Lr = yr.getUint16(Cr), Cr += 2, Lr;
          case 206:
            return Lr = yr.getUint32(Cr), Cr += 4, Lr;
          case 207:
            return "number" === ar.int64AsType ? (Lr = 4294967296 * yr.getUint32(Cr), Lr += yr.getUint32(Cr + 4)) : "string" === ar.int64AsType ? Lr = yr.getBigUint64(Cr).toString() : "auto" === ar.int64AsType ? (Lr = yr.getBigUint64(Cr), Lr <= BigInt(2) << BigInt(52) && (Lr = Number(Lr))) : Lr = yr.getBigUint64(Cr), Cr += 8, Lr;
          case 208:
            return yr.getInt8(Cr++);
          case 209:
            return Lr = yr.getInt16(Cr), Cr += 2, Lr;
          case 210:
            return Lr = yr.getInt32(Cr), Cr += 4, Lr;
          case 211:
            return "number" === ar.int64AsType ? (Lr = 4294967296 * yr.getInt32(Cr), Lr += yr.getUint32(Cr + 4)) : "string" === ar.int64AsType ? Lr = yr.getBigInt64(Cr).toString() : "auto" === ar.int64AsType ? (Lr = yr.getBigInt64(Cr), Lr >= BigInt(-2) << BigInt(52) && Lr <= BigInt(2) << BigInt(52) && (Lr = Number(Lr))) : Lr = yr.getBigInt64(Cr), Cr += 8, Lr;
          case 212:
            if (Lr = sr[Cr++], 114 == Lr) return rL(63 & sr[Cr++]);
            {
              let rr = vr[Lr];
              if (rr) return rr.read ? (Cr++, rr.read(Fr())) : rr.noBuffer ? (Cr++, rr()) : rr(sr.subarray(Cr, ++Cr));
              throw new Error("Unknown extension " + Lr)
            }
          case 213:
            return Lr = sr[Cr], 114 == Lr ? (Cr++, rL(63 & sr[Cr++], sr[Cr++])) : Qr(2);
          case 214:
            return Qr(4);
          case 215:
            return Qr(8);
          case 216:
            return Qr(16);
          case 217:
            return Lr = sr[Cr++], Zr >= Cr ? Sr.slice(Cr - er, (Cr += Lr) - er) : Wr(Lr);
          case 218:
            return Lr = yr.getUint16(Cr), Zr >= (Cr += 2) ? Sr.slice(Cr - er, (Cr += Lr) - er) : Pr(Lr);
          case 219:
            return Lr = yr.getUint32(Cr), Zr >= (Cr += 4) ? Sr.slice(Cr - er, (Cr += Lr) - er) : or(Lr);
          case 220:
            return Lr = yr.getUint16(Cr), Cr += 2, dr(Lr);
          case 221:
            return Lr = yr.getUint32(Cr), Cr += 4, dr(Lr);
          case 222:
            return Lr = yr.getUint16(Cr), Cr += 2, Ir(Lr);
          case 223:
            return Lr = yr.getUint32(Cr), Cr += 4, Ir(Lr);
          default:
            if (rr >= 224) return rr - 256;
            if (void 0 === rr) {
              let rr = new Error("Unexpected end of MessagePack data");
              throw rr.incomplete = !0, rr
            }
            throw new Error("Unknown MessagePack token " + rr)
        }
      }
    }
    const ir = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function nr(rr, Lr) {
      function tr() {
        if (tr.count++ > ur) {
          let tr = rr.read = new Function("r", "return function(){return " + (ar.freezeData ? "Object.freeze" : "") + "({" + rr.map((rr => "__proto__" === rr ? "__proto_:r()" : ir.test(rr) ? rr + ":r()" : "[" + JSON.stringify(rr) + "]:r()")).join(",") + "})}")(Fr);
          return 0 === rr.highByte && (rr.read = Dr(Lr, rr.read)), tr()
        }
        let pr = {};
        for (let Lr = 0, tr = rr.length; Lr < tr; Lr++) {
          let tr = rr[Lr];
          "__proto__" === tr && (tr = "__proto_"), pr[tr] = Fr()
        }
        return ar.freezeData ? Object.freeze(pr) : pr
      }
      return tr.count = 0, 0 === rr.highByte ? Dr(Lr, tr) : tr
    }
    const Dr = (rr, Lr) => function() {
      let tr = sr[Cr++];
      if (0 === tr) return Lr();
      let pr = rr < 32 ? -(rr + (tr << 5)) : rr + (tr << 5),
        Kr = kr[pr] || Tr()[pr];
      if (!Kr) throw new Error("Record id is not defined for " + pr);
      return Kr.read || (Kr.read = nr(Kr, rr)), Kr.read()
    };

    function Tr() {
      let rr = KL((() => (sr = null, ar.getStructures())));
      return kr = ar._mergeStructures(rr, kr)
    }
    var Jr = Ar,
      Wr = Ar,
      Pr = Ar,
      or = Ar;
    let Or = !1;

    function Ar(rr) {
      let Lr;
      if (rr < 16 && (Lr = hr(rr))) return Lr;
      if (rr > 64 && pr) return pr.decode(sr.subarray(Cr, Cr += rr));
      const tr = Cr + rr,
        Kr = [];
      for (Lr = ""; Cr < tr;) {
        const rr = sr[Cr++];
        if (0 === (128 & rr)) Kr.push(rr);
        else if (192 === (224 & rr)) {
          const Lr = 63 & sr[Cr++];
          Kr.push((31 & rr) << 6 | Lr)
        } else if (224 === (240 & rr)) {
          const Lr = 63 & sr[Cr++],
            tr = 63 & sr[Cr++];
          Kr.push((31 & rr) << 12 | Lr << 6 | tr)
        } else if (240 === (248 & rr)) {
          let Lr = (7 & rr) << 18 | (63 & sr[Cr++]) << 12 | (63 & sr[Cr++]) << 6 | 63 & sr[Cr++];
          Lr > 65535 && (Lr -= 65536, Kr.push(Lr >>> 10 & 1023 | 55296), Lr = 56320 | 1023 & Lr), Kr.push(Lr)
        } else Kr.push(rr);
        Kr.length >= 4096 && (Lr += Xr.apply(String, Kr), Kr.length = 0)
      }
      return Kr.length > 0 && (Lr += Xr.apply(String, Kr)), Lr
    }

    function dr(rr) {
      let Lr = new Array(rr);
      for (let tr = 0; tr < rr; tr++) Lr[tr] = Fr();
      return ar.freezeData ? Object.freeze(Lr) : Lr
    }

    function Ir(rr) {
      if (ar.mapsAsObjects) {
        let Lr = {};
        for (let tr = 0; tr < rr; tr++) {
          let rr = zr();
          "__proto__" === rr && (rr = "__proto_"), Lr[rr] = Fr()
        }
        return Lr
      } {
        let Lr = new Map;
        for (let tr = 0; tr < rr; tr++) Lr.set(Fr(), Fr());
        return Lr
      }
    }
    var Xr = String.fromCharCode;

    function Mr(rr) {
      let Lr = Cr,
        tr = new Array(rr);
      for (let pr = 0; pr < rr; pr++) {
        const rr = sr[Cr++];
        if ((128 & rr) > 0) return void(Cr = Lr);
        tr[pr] = rr
      }
      return Xr.apply(String, tr)
    }

    function hr(rr) {
      if (rr < 4) {
        if (rr < 2) {
          if (0 === rr) return "";
          {
            let rr = sr[Cr++];
            return (128 & rr) > 1 ? void(Cr -= 1) : Xr(rr)
          }
        } {
          let Lr = sr[Cr++],
            tr = sr[Cr++];
          if ((128 & Lr) > 0 || (128 & tr) > 0) return void(Cr -= 2);
          if (rr < 3) return Xr(Lr, tr);
          let pr = sr[Cr++];
          return (128 & pr) > 0 ? void(Cr -= 3) : Xr(Lr, tr, pr)
        }
      } {
        let Lr = sr[Cr++],
          tr = sr[Cr++],
          pr = sr[Cr++],
          Kr = sr[Cr++];
        if ((128 & Lr) > 0 || (128 & tr) > 0 || (128 & pr) > 0 || (128 & Kr) > 0) return void(Cr -= 4);
        if (rr < 6) {
          if (4 === rr) return Xr(Lr, tr, pr, Kr);
          {
            let rr = sr[Cr++];
            return (128 & rr) > 0 ? void(Cr -= 5) : Xr(Lr, tr, pr, Kr, rr)
          }
        }
        if (rr < 8) {
          let br = sr[Cr++],
            kr = sr[Cr++];
          if ((128 & br) > 0 || (128 & kr) > 0) return void(Cr -= 6);
          if (rr < 7) return Xr(Lr, tr, pr, Kr, br, kr);
          let Sr = sr[Cr++];
          return (128 & Sr) > 0 ? void(Cr -= 7) : Xr(Lr, tr, pr, Kr, br, kr, Sr)
        } {
          let br = sr[Cr++],
            kr = sr[Cr++],
            Sr = sr[Cr++],
            Rr = sr[Cr++];
          if ((128 & br) > 0 || (128 & kr) > 0 || (128 & Sr) > 0 || (128 & Rr) > 0) return void(Cr -= 8);
          if (rr < 10) {
            if (8 === rr) return Xr(Lr, tr, pr, Kr, br, kr, Sr, Rr);
            {
              let rr = sr[Cr++];
              return (128 & rr) > 0 ? void(Cr -= 9) : Xr(Lr, tr, pr, Kr, br, kr, Sr, Rr, rr)
            }
          }
          if (rr < 12) {
            let Nr = sr[Cr++],
              yr = sr[Cr++];
            if ((128 & Nr) > 0 || (128 & yr) > 0) return void(Cr -= 10);
            if (rr < 11) return Xr(Lr, tr, pr, Kr, br, kr, Sr, Rr, Nr, yr);
            let qr = sr[Cr++];
            return (128 & qr) > 0 ? void(Cr -= 11) : Xr(Lr, tr, pr, Kr, br, kr, Sr, Rr, Nr, yr, qr)
          } {
            let Nr = sr[Cr++],
              yr = sr[Cr++],
              qr = sr[Cr++],
              Br = sr[Cr++];
            if ((128 & Nr) > 0 || (128 & yr) > 0 || (128 & qr) > 0 || (128 & Br) > 0) return void(Cr -= 12);
            if (rr < 14) {
              if (12 === rr) return Xr(Lr, tr, pr, Kr, br, kr, Sr, Rr, Nr, yr, qr, Br);
              {
                let rr = sr[Cr++];
                return (128 & rr) > 0 ? void(Cr -= 13) : Xr(Lr, tr, pr, Kr, br, kr, Sr, Rr, Nr, yr, qr, Br, rr)
              }
            } {
              let ar = sr[Cr++],
                er = sr[Cr++];
              if ((128 & ar) > 0 || (128 & er) > 0) return void(Cr -= 14);
              if (rr < 15) return Xr(Lr, tr, pr, Kr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er);
              let Zr = sr[Cr++];
              return (128 & Zr) > 0 ? void(Cr -= 15) : Xr(Lr, tr, pr, Kr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr)
            }
          }
        }
      }
    }

    function mr() {
      let rr, Lr = sr[Cr++];
      if (Lr < 192) rr = Lr - 160;
      else switch (Lr) {
        case 217:
          rr = sr[Cr++];
          break;
        case 218:
          rr = yr.getUint16(Cr), Cr += 2;
          break;
        case 219:
          rr = yr.getUint32(Cr), Cr += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Ar(rr)
    }

    function Gr(rr) {
      return ar.copyBuffers ? Uint8Array.prototype.slice.call(sr, Cr, Cr += rr) : sr.subarray(Cr, Cr += rr)
    }

    function Qr(rr) {
      let Lr = sr[Cr++];
      if (vr[Lr]) {
        let tr;
        return vr[Lr](sr.subarray(Cr, tr = Cr += rr), (rr => {
          Cr = rr;
          try {
            return Fr()
          } finally {
            Cr = tr
          }
        }))
      }
      throw new Error("Unknown extension type " + Lr)
    }
    var Vr = new Array(4096);

    function zr() {
      let rr = sr[Cr++];
      if (!(rr >= 160 && rr < 192)) return Cr--, Ur(Fr());
      if (rr -= 160, Zr >= Cr) return Sr.slice(Cr - er, (Cr += rr) - er);
      if (!(0 == Zr && Kr < 180)) return Jr(rr);
      let Lr, tr = 4095 & (rr << 5 ^ (rr > 1 ? yr.getUint16(Cr) : rr > 0 ? sr[Cr] : 0)),
        pr = Vr[tr],
        br = Cr,
        kr = Cr + rr - 3,
        Rr = 0;
      if (pr && pr.bytes == rr) {
        for (; br < kr;) {
          if (Lr = yr.getUint32(br), Lr != pr[Rr++]) {
            br = 1879048192;
            break
          }
          br += 4
        }
        for (kr += 3; br < kr;)
          if (Lr = sr[br++], Lr != pr[Rr++]) {
            br = 1879048192;
            break
          } if (br === kr) return Cr = br, pr.string;
        kr -= 3, br = Cr
      }
      for (pr = [], Vr[tr] = pr, pr.bytes = rr; br < kr;) Lr = yr.getUint32(br), pr.push(Lr), br += 4;
      for (kr += 3; br < kr;) Lr = sr[br++], pr.push(Lr);
      let Nr = rr < 16 ? hr(rr) : Mr(rr);
      return pr.string = null != Nr ? Nr : Jr(rr)
    }

    function Ur(rr) {
      if ("string" === typeof rr) return rr;
      if ("number" === typeof rr || "boolean" === typeof rr || "bigint" === typeof rr) return rr.toString();
      if (null == rr) return rr + "";
      if (ar.allowArraysInMapKeys && Array.isArray(rr) && rr.flat().every((rr => ["string", "number", "boolean", "bigint"].includes(typeof rr)))) return rr.flat().toString();
      throw new Error("Invalid property type for record: " + typeof rr)
    }
    const rL = (rr, Lr) => {
      let tr = Fr().map(Ur),
        pr = rr;
      void 0 !== Lr && (rr = rr < 32 ? -((Lr << 5) + rr) : (Lr << 5) + rr, tr.highByte = Lr);
      let sr = kr[rr];
      return sr && (sr.isShared || fr) && ((kr.restoreStructures || (kr.restoreStructures = []))[rr] = sr), kr[rr] = tr, tr.read = nr(tr, pr), tr.read()
    };
    vr[0] = () => {}, vr[0].noBuffer = !0, vr[66] = rr => {
      let Lr = rr.length,
        tr = BigInt(128 & rr[0] ? rr[0] - 256 : rr[0]);
      for (let pr = 1; pr < Lr; pr++) tr <<= BigInt(8), tr += BigInt(rr[pr]);
      return tr
    };
    let LL = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    vr[101] = () => {
      let rr = Fr();
      return (LL[rr[0]] || Error)(rr[1], {
        cause: rr[2]
      })
    }, vr[105] = rr => {
      if (!1 === ar.structuredClone) throw new Error("Structured clone extension is disabled");
      let Lr = yr.getUint32(Cr - 4);
      Nr || (Nr = new Map);
      let tr, pr = sr[Cr];
      tr = pr >= 144 && pr < 160 || 220 == pr || 221 == pr ? [] : {};
      let Kr = {
        target: tr
      };
      Nr.set(Lr, Kr);
      let br = Fr();
      return Kr.used ? Object.assign(tr, br) : (Kr.target = br, br)
    }, vr[112] = rr => {
      if (!1 === ar.structuredClone) throw new Error("Structured clone extension is disabled");
      let Lr = yr.getUint32(Cr - 4),
        tr = Nr.get(Lr);
      return tr.used = !0, tr.target
    }, vr[115] = () => new Set(Fr());
    const tL = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((rr => rr + "Array"));
    let pL = "object" === typeof globalThis ? globalThis : window;
    vr[116] = rr => {
      let Lr = rr[0],
        tr = tL[Lr];
      if (!tr) {
        if (16 === Lr) {
          let Lr = new ArrayBuffer(rr.length - 1);
          return new Uint8Array(Lr).set(rr.subarray(1)), Lr
        }
        throw new Error("Could not find typed array for code " + Lr)
      }
      return new pL[tr](Uint8Array.prototype.slice.call(rr, 1).buffer)
    }, vr[120] = () => {
      let rr = Fr();
      return new RegExp(rr[0], rr[1])
    };
    const sL = [];

    function KL(rr) {
      lr && lr();
      let Lr = Kr,
        tr = Cr,
        pr = Br,
        br = er,
        vr = Zr,
        wr = Sr,
        xr = qr,
        jr = Nr,
        gr = Rr,
        cr = new Uint8Array(sr.slice(0, Kr)),
        ur = kr,
        Hr = kr.slice(0, kr.length),
        Er = ar,
        Yr = fr,
        Fr = rr();
      return Kr = Lr, Cr = tr, Br = pr, er = br, Zr = vr, Sr = wr, qr = xr, Nr = jr, Rr = gr, sr = cr, fr = Yr, (kr = ur).splice(0, kr.length, ...Hr), ar = Er, yr = new DataView(sr.buffer, sr.byteOffset, sr.byteLength), Fr
    }

    function CL() {
      sr = null, Nr = null, kr = null
    }
    vr[98] = rr => {
      let Lr = (rr[0] << 24) + (rr[1] << 16) + (rr[2] << 8) + rr[3],
        tr = Cr;
      return Cr += Lr - rr.length, Rr = sL, (Rr = [mr(), mr()]).position0 = 0, Rr.position1 = 0, Rr.postBundlePosition = Cr, Cr = tr, Fr()
    }, vr[255] = rr => 4 == rr.length ? new Date(1e3 * (16777216 * rr[0] + (rr[1] << 16) + (rr[2] << 8) + rr[3])) : 8 == rr.length ? new Date(((rr[0] << 22) + (rr[1] << 14) + (rr[2] << 6) + (rr[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & rr[3]) + 16777216 * rr[4] + (rr[5] << 16) + (rr[6] << 8) + rr[7])) : 12 == rr.length ? new Date(((rr[0] << 24) + (rr[1] << 16) + (rr[2] << 8) + rr[3]) / 1e6 + 1e3 * ((128 & rr[4] ? -281474976710656 : 0) + 1099511627776 * rr[6] + 4294967296 * rr[7] + 16777216 * rr[8] + (rr[9] << 16) + (rr[10] << 8) + rr[11])) : new Date("invalid");
    const bL = new Array(147);
    for (let st = 0; st < 256; st++) bL[st] = +("1e" + Math.floor(45.15 - .30103 * st));
    const kL = Hr;
    var SL = new Hr({
      useRecords: !1
    });
    const RL = SL.unpack,
      NL = SL.unpackMultiple,
      yL = SL.unpack,
      qL = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let BL, aL, eL, ZL = new Float32Array(1),
      vL = new Uint8Array(ZL.buffer, 0, 4);

    function wL(rr) {
      ZL[0] = rr;
      let Lr = bL[(127 & vL[3]) << 1 | vL[2] >> 7];
      return (Lr * rr + (rr > 0 ? .5 : -.5) | 0) / Lr
    }
    try {
      BL = new TextEncoder
    } catch (pt) {}
    const xL = "undefined" !== typeof Buffer,
      jL = xL ? function(rr) {
        return Buffer.allocUnsafeSlow(rr)
      } : Uint8Array,
      gL = xL ? Buffer : Uint8Array,
      cL = xL ? 4294967296 : 2144337920;
    let lL, fL, uL, HL, EL, YL = 0,
      FL = null;
    const iL = /[\u0080-\uFFFF]/,
      nL = Symbol("record-id");
    class DL extends Hr {
      constructor(rr) {
        let Lr, tr, pr, sr;
        super(rr), this.offset = 0;
        let Kr = gL.prototype.utf8Write ? function(rr, Lr) {
            return lL.utf8Write(rr, Lr, lL.byteLength - Lr)
          } : !(!BL || !BL.encodeInto) && function(rr, Lr) {
            return BL.encodeInto(rr, lL.subarray(Lr)).written
          },
          Cr = this;
        rr || (rr = {});
        let br = rr && rr.sequential,
          kr = rr.structures || rr.saveStructures,
          Sr = rr.maxSharedStructures;
        if (null == Sr && (Sr = kr ? 32 : 0), Sr > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        rr.structuredClone && void 0 == rr.moreTypes && (this.moreTypes = !0);
        let Rr = rr.maxOwnStructures;
        null == Rr && (Rr = kr ? 32 : 64), this.structures || 0 == rr.useRecords || (this.structures = []);
        let Nr = Sr > 32 || Rr + Sr > 64,
          yr = Sr + 64,
          qr = Sr + Rr + 64;
        if (qr > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Br = [],
          ar = 0,
          er = 0;
        this.pack = this.encode = function(rr, Kr) {
          if (lL || (lL = new jL(8192), uL = lL.dataView || (lL.dataView = new DataView(lL.buffer, 0, 8192)), YL = 0), HL = lL.length - 10, HL - YL < 2048 ? (lL = new jL(lL.length), uL = lL.dataView || (lL.dataView = new DataView(lL.buffer, 0, lL.length)), HL = lL.length - 10, YL = 0) : YL = YL + 7 & 2147483640, Lr = YL, Kr & zL && (YL += 255 & Kr), sr = Cr.structuredClone ? new Map : null, Cr.bundleStrings && "string" !== typeof rr ? (FL = [], FL.size = 1 / 0) : FL = null, pr = Cr.structures, pr) {
            pr.uninitialized && (pr = Cr._mergeStructures(Cr.getStructures()));
            let rr = pr.sharedLength || 0;
            if (rr > Sr) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + pr.sharedLength);
            if (!pr.transitions) {
              pr.transitions = Object.create(null);
              for (let Lr = 0; Lr < rr; Lr++) {
                let rr = pr[Lr];
                if (!rr) continue;
                let tr, sr = pr.transitions;
                for (let Lr = 0, pr = rr.length; Lr < pr; Lr++) {
                  let pr = rr[Lr];
                  tr = sr[pr], tr || (tr = sr[pr] = Object.create(null)), sr = tr
                }
                sr[nL] = Lr + 64
              }
              this.lastNamedStructuresLength = rr
            }
            br || (pr.nextId = rr + 64)
          }
          let kr;
          tr && (tr = !1);
          try {
            Cr.randomAccessStructure && rr && rr.constructor && rr.constructor === Object ? Hr(rr) : wr(rr);
            let tr = FL;
            if (FL && PL(Lr, wr, 0), sr && sr.idsToInsert) {
              let rr = sr.idsToInsert.sort(((rr, Lr) => rr.offset > Lr.offset ? 1 : -1)),
                pr = rr.length,
                Kr = -1;
              for (; tr && pr > 0;) {
                let sr = rr[--pr].offset + Lr;
                sr < tr.stringsPosition + Lr && -1 === Kr && (Kr = 0), sr > tr.position + Lr ? Kr >= 0 && (Kr += 6) : (Kr >= 0 && (uL.setUint32(tr.position + Lr, uL.getUint32(tr.position + Lr) + Kr), Kr = -1), tr = tr.previous, pr++)
              }
              Kr >= 0 && tr && uL.setUint32(tr.position + Lr, uL.getUint32(tr.position + Lr) + Kr), YL += 6 * rr.length, YL > HL && lr(YL), Cr.offset = YL;
              let br = function(rr, Lr) {
                let tr, pr = 6 * Lr.length,
                  sr = rr.length - pr;
                for (; tr = Lr.pop();) {
                  let Lr = tr.offset,
                    Kr = tr.id;
                  rr.copyWithin(Lr + pr, Lr, sr), pr -= 6;
                  let Cr = Lr + pr;
                  rr[Cr++] = 214, rr[Cr++] = 105, rr[Cr++] = Kr >> 24, rr[Cr++] = Kr >> 16 & 255, rr[Cr++] = Kr >> 8 & 255, rr[Cr++] = 255 & Kr, sr = Lr
                }
                return rr
              }(lL.subarray(Lr, YL), rr);
              return sr = null, br
            }
            return Cr.offset = YL, Kr & QL ? (lL.start = Lr, lL.end = YL, lL) : lL.subarray(Lr, YL)
          } catch (pt) {
            throw kr = pt, pt
          } finally {
            if (pr && (Zr(), tr && Cr.saveStructures)) {
              let tr = pr.sharedLength || 0,
                sr = lL.subarray(Lr, YL),
                br = OL(pr, Cr);
              if (!kr) return !1 === Cr.saveStructures(br, br.isCompatible) ? Cr.pack(rr, Kr) : (Cr.lastNamedStructuresLength = tr, lL.length > 1073741824 && (lL = null), sr)
            }
            lL.length > 1073741824 && (lL = null), Kr & VL && (YL = Lr)
          }
        };
        const Zr = () => {
            er < 10 && er++;
            let rr = pr.sharedLength || 0;
            if (pr.length > rr && !br && (pr.length = rr), ar > 1e4) pr.transitions = null, er = 0, ar = 0, Br.length > 0 && (Br = []);
            else if (Br.length > 0 && !br) {
              for (let rr = 0, Lr = Br.length; rr < Lr; rr++) Br[rr][nL] = 0;
              Br = []
            }
          },
          vr = rr => {
            var Lr = rr.length;
            Lr < 16 ? lL[YL++] = 144 | Lr : Lr < 65536 ? (lL[YL++] = 220, lL[YL++] = Lr >> 8, lL[YL++] = 255 & Lr) : (lL[YL++] = 221, uL.setUint32(YL, Lr), YL += 4);
            for (let tr = 0; tr < Lr; tr++) wr(rr[tr])
          },
          wr = rr => {
            YL > HL && (lL = lr(YL));
            var tr, pr = typeof rr;
            if ("string" === pr) {
              let pr, sr = rr.length;
              if (FL && sr >= 4 && sr < 4096) {
                if ((FL.size += sr) > 21760) {
                  let rr, tr, pr = (FL[0] ? 3 * FL[0].length + FL[1].length : 0) + 10;
                  YL + pr > HL && (lL = lr(YL + pr)), FL.position ? (tr = FL, lL[YL] = 200, YL += 3, lL[YL++] = 98, rr = YL - Lr, YL += 4, PL(Lr, wr, 0), uL.setUint16(rr + Lr - 3, YL - Lr - rr)) : (lL[YL++] = 214, lL[YL++] = 98, rr = YL - Lr, YL += 4), FL = ["", ""], FL.previous = tr, FL.size = 0, FL.position = rr
                }
                let tr = iL.test(rr);
                return FL[tr ? 0 : 1] += rr, lL[YL++] = 193, void wr(tr ? -sr : sr)
              }
              pr = sr < 32 ? 1 : sr < 256 ? 2 : sr < 65536 ? 3 : 5;
              let Cr = 3 * sr;
              if (YL + Cr > HL && (lL = lr(YL + Cr)), sr < 64 || !Kr) {
                let Lr, Kr, Cr, br = YL + pr;
                for (Lr = 0; Lr < sr; Lr++) Kr = rr.charCodeAt(Lr), Kr < 128 ? lL[br++] = Kr : Kr < 2048 ? (lL[br++] = Kr >> 6 | 192, lL[br++] = 63 & Kr | 128) : 55296 === (64512 & Kr) && 56320 === (64512 & (Cr = rr.charCodeAt(Lr + 1))) ? (Kr = 65536 + ((1023 & Kr) << 10) + (1023 & Cr), Lr++, lL[br++] = Kr >> 18 | 240, lL[br++] = Kr >> 12 & 63 | 128, lL[br++] = Kr >> 6 & 63 | 128, lL[br++] = 63 & Kr | 128) : (lL[br++] = Kr >> 12 | 224, lL[br++] = Kr >> 6 & 63 | 128, lL[br++] = 63 & Kr | 128);
                tr = br - YL - pr
              } else tr = Kr(rr, YL + pr);
              tr < 32 ? lL[YL++] = 160 | tr : tr < 256 ? (pr < 2 && lL.copyWithin(YL + 2, YL + 1, YL + 1 + tr), lL[YL++] = 217, lL[YL++] = tr) : tr < 65536 ? (pr < 3 && lL.copyWithin(YL + 3, YL + 2, YL + 2 + tr), lL[YL++] = 218, lL[YL++] = tr >> 8, lL[YL++] = 255 & tr) : (pr < 5 && lL.copyWithin(YL + 5, YL + 3, YL + 3 + tr), lL[YL++] = 219, uL.setUint32(YL, tr), YL += 4), YL += tr
            } else if ("number" === pr)
              if (rr >>> 0 === rr) rr < 32 || rr < 128 && !1 === this.useRecords || rr < 64 && !this.randomAccessStructure ? lL[YL++] = rr : rr < 256 ? (lL[YL++] = 204, lL[YL++] = rr) : rr < 65536 ? (lL[YL++] = 205, lL[YL++] = rr >> 8, lL[YL++] = 255 & rr) : (lL[YL++] = 206, uL.setUint32(YL, rr), YL += 4);
              else if ((rr | 0) === rr) rr >= -32 ? lL[YL++] = 256 + rr : rr >= -128 ? (lL[YL++] = 208, lL[YL++] = rr + 256) : rr >= -32768 ? (lL[YL++] = 209, uL.setInt16(YL, rr), YL += 2) : (lL[YL++] = 210, uL.setInt32(YL, rr), YL += 4);
            else {
              let Lr;
              if ((Lr = this.useFloat32) > 0 && rr < 4294967296 && rr >= -2147483648) {
                let tr;
                if (lL[YL++] = 202, uL.setFloat32(YL, rr), Lr < 4 || ((tr = rr * bL[(127 & lL[YL]) << 1 | lL[YL + 1] >> 7]) | 0) === tr) return void(YL += 4);
                YL--
              }
              lL[YL++] = 203, uL.setFloat64(YL, rr), YL += 8
            } else if ("object" === pr || "function" === pr)
              if (rr) {
                if (sr) {
                  let tr = sr.get(rr);
                  if (tr) {
                    if (!tr.id) {
                      let rr = sr.idsToInsert || (sr.idsToInsert = []);
                      tr.id = rr.push(tr)
                    }
                    return lL[YL++] = 214, lL[YL++] = 112, uL.setUint32(YL, tr.id), void(YL += 4)
                  }
                  sr.set(rr, {
                    offset: YL - Lr
                  })
                }
                let Kr = rr.constructor;
                if (Kr === Object) cr(rr);
                else if (Kr === Array) vr(rr);
                else if (Kr === Map)
                  if (this.mapAsEmptyObject) lL[YL++] = 128;
                  else {
                    (tr = rr.size) < 16 ? lL[YL++] = 128 | tr : tr < 65536 ? (lL[YL++] = 222, lL[YL++] = tr >> 8, lL[YL++] = 255 & tr) : (lL[YL++] = 223, uL.setUint32(YL, tr), YL += 4);
                    for (let [Lr, tr] of rr) wr(Lr), wr(tr)
                  }
                else {
                  for (let Lr = 0, tr = aL.length; Lr < tr; Lr++) {
                    if (rr instanceof eL[Lr]) {
                      let tr = aL[Lr];
                      if (tr.write) {
                        tr.type && (lL[YL++] = 212, lL[YL++] = tr.type, lL[YL++] = 0);
                        let Lr = tr.write.call(this, rr);
                        return void(Lr === rr ? Array.isArray(rr) ? vr(rr) : cr(rr) : wr(Lr))
                      }
                      let pr, sr = lL,
                        Kr = uL,
                        Cr = YL;
                      lL = null;
                      try {
                        pr = tr.pack.call(this, rr, (rr => (lL = sr, sr = null, YL += rr, YL > HL && lr(YL), {
                          target: lL,
                          targetView: uL,
                          position: YL - rr
                        })), wr)
                      } finally {
                        sr && (lL = sr, uL = Kr, YL = Cr, HL = lL.length - 10)
                      }
                      return void(pr && (pr.length + YL > HL && lr(pr.length + YL), YL = WL(pr, lL, YL, tr.type)))
                    }
                  }
                  if (Array.isArray(rr)) vr(rr);
                  else {
                    if (rr.toJSON) {
                      const Lr = rr.toJSON();
                      if (Lr !== rr) return wr(Lr)
                    }
                    if ("function" === pr) return wr(this.writeFunction && this.writeFunction(rr));
                    cr(rr)
                  }
                }
              } else lL[YL++] = 192;
            else if ("boolean" === pr) lL[YL++] = rr ? 195 : 194;
            else if ("bigint" === pr) {
              if (rr < BigInt(1) << BigInt(63) && rr >= -(BigInt(1) << BigInt(63))) lL[YL++] = 211, uL.setBigInt64(YL, rr);
              else if (rr < BigInt(1) << BigInt(64) && rr > 0) lL[YL++] = 207, uL.setBigUint64(YL, rr);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return wr(rr.toString());
                  if (this.useBigIntExtension && rr < BigInt(2) ** BigInt(1023) && rr > -(BigInt(2) ** BigInt(1023))) {
                    lL[YL++] = 199, YL++, lL[YL++] = 66;
                    let Lr, tr = [];
                    do {
                      let pr = rr & BigInt(255);
                      Lr = (pr & BigInt(128)) === (rr < BigInt(0) ? BigInt(128) : BigInt(0)), tr.push(pr), rr >>= BigInt(8)
                    } while (rr !== BigInt(0) && rr !== BigInt(-1) || !Lr);
                    lL[YL - 2] = tr.length;
                    for (let rr = tr.length; rr > 0;) lL[YL++] = Number(tr[--rr]);
                    return
                  }
                  throw new RangeError(rr + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                lL[YL++] = 203, uL.setFloat64(YL, Number(rr))
              }
              YL += 8
            } else {
              if ("undefined" !== pr) throw new Error("Unknown type: " + pr);
              this.encodeUndefinedAsNil ? lL[YL++] = 192 : (lL[YL++] = 212, lL[YL++] = 0, lL[YL++] = 0)
            }
          },
          xr = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? rr => {
            let Lr;
            if (this.skipValues) {
              Lr = [];
              for (let tr in rr) "function" === typeof rr.hasOwnProperty && !rr.hasOwnProperty(tr) || this.skipValues.includes(rr[tr]) || Lr.push(tr)
            } else Lr = Object.keys(rr);
            let tr, pr = Lr.length;
            if (pr < 16 ? lL[YL++] = 128 | pr : pr < 65536 ? (lL[YL++] = 222, lL[YL++] = pr >> 8, lL[YL++] = 255 & pr) : (lL[YL++] = 223, uL.setUint32(YL, pr), YL += 4), this.coercibleKeyAsNumber)
              for (let sr = 0; sr < pr; sr++) {
                tr = Lr[sr];
                let pr = Number(tr);
                wr(isNaN(pr) ? tr : pr), wr(rr[tr])
              } else
                for (let sr = 0; sr < pr; sr++) wr(tr = Lr[sr]), wr(rr[tr])
          } : rr => {
            lL[YL++] = 222;
            let tr = YL - Lr;
            YL += 2;
            let pr = 0;
            for (let Lr in rr)("function" !== typeof rr.hasOwnProperty || rr.hasOwnProperty(Lr)) && (wr(Lr), wr(rr[Lr]), pr++);
            if (pr > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            lL[tr++ + Lr] = pr >> 8, lL[tr + Lr] = 255 & pr
          },
          jr = !1 === this.useRecords ? xr : rr.progressiveRecords && !Nr ? rr => {
            let tr, sr, Kr = pr.transitions || (pr.transitions = Object.create(null)),
              Cr = YL++ - Lr;
            for (let br in rr)
              if ("function" !== typeof rr.hasOwnProperty || rr.hasOwnProperty(br)) {
                if (tr = Kr[br], tr) Kr = tr;
                else {
                  let kr = Object.keys(rr),
                    Sr = Kr;
                  Kr = pr.transitions;
                  let Rr = 0;
                  for (let rr = 0, Lr = kr.length; rr < Lr; rr++) {
                    let Lr = kr[rr];
                    tr = Kr[Lr], tr || (tr = Kr[Lr] = Object.create(null), Rr++), Kr = tr
                  }
                  Cr + Lr + 1 == YL ? (YL--, fr(Kr, kr, Rr)) : ur(Kr, kr, Cr, Rr), sr = !0, Kr = Sr[br]
                }
                wr(rr[br])
              } if (!sr) {
              let tr = Kr[nL];
              tr ? lL[Cr + Lr] = tr : ur(Kr, Object.keys(rr), Cr, 0)
            }
          } : rr => {
            let Lr, tr = pr.transitions || (pr.transitions = Object.create(null)),
              sr = 0;
            for (let pr in rr)("function" !== typeof rr.hasOwnProperty || rr.hasOwnProperty(pr)) && (Lr = tr[pr], Lr || (Lr = tr[pr] = Object.create(null), sr++), tr = Lr);
            let Kr = tr[nL];
            Kr ? Kr >= 96 && Nr ? (lL[YL++] = 96 + (31 & (Kr -= 96)), lL[YL++] = Kr >> 5) : lL[YL++] = Kr : fr(tr, tr.__keys__ || Object.keys(rr), sr);
            for (let pr in rr)("function" !== typeof rr.hasOwnProperty || rr.hasOwnProperty(pr)) && wr(rr[pr])
          },
          gr = "function" == typeof this.useRecords && this.useRecords,
          cr = gr ? rr => {
            gr(rr) ? jr(rr) : xr(rr)
          } : jr,
          lr = rr => {
            let tr;
            if (rr > 16777216) {
              if (rr - Lr > cL) throw new Error("Packed buffer would be larger than maximum buffer size");
              tr = Math.min(cL, 4096 * Math.round(Math.max((rr - Lr) * (rr > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else tr = 1 + (Math.max(rr - Lr << 2, lL.length - 1) >> 12) << 12;
            let pr = new jL(tr);
            return uL = pr.dataView || (pr.dataView = new DataView(pr.buffer, 0, tr)), rr = Math.min(rr, lL.length), lL.copy ? lL.copy(pr, 0, Lr, rr) : pr.set(lL.slice(Lr, rr)), YL -= Lr, Lr = 0, HL = pr.length - 10, lL = pr
          },
          fr = (rr, Lr, sr) => {
            let Kr = pr.nextId;
            Kr || (Kr = 64), Kr < yr && this.shouldShareStructure && !this.shouldShareStructure(Lr) ? (Kr = pr.nextOwnId, Kr < qr || (Kr = yr), pr.nextOwnId = Kr + 1) : (Kr >= qr && (Kr = yr), pr.nextId = Kr + 1);
            let Cr = Lr.highByte = Kr >= 96 && Nr ? Kr - 96 >> 5 : -1;
            rr[nL] = Kr, rr.__keys__ = Lr, pr[Kr - 64] = Lr, Kr < yr ? (Lr.isShared = !0, pr.sharedLength = Kr - 63, tr = !0, Cr >= 0 ? (lL[YL++] = 96 + (31 & Kr), lL[YL++] = Cr) : lL[YL++] = Kr) : (Cr >= 0 ? (lL[YL++] = 213, lL[YL++] = 114, lL[YL++] = 96 + (31 & Kr), lL[YL++] = Cr) : (lL[YL++] = 212, lL[YL++] = 114, lL[YL++] = Kr), sr && (ar += er * sr), Br.length >= Rr && (Br.shift()[nL] = 0), Br.push(rr), wr(Lr))
          },
          ur = (rr, tr, pr, sr) => {
            let Kr = lL,
              Cr = YL,
              br = HL,
              kr = Lr;
            lL = fL, YL = 0, Lr = 0, lL || (fL = lL = new jL(8192)), HL = lL.length - 10, fr(rr, tr, sr), fL = lL;
            let Sr = YL;
            if (lL = Kr, YL = Cr, HL = br, Lr = kr, Sr > 1) {
              let rr = YL + Sr - 1;
              rr > HL && lr(rr);
              let tr = pr + Lr;
              lL.copyWithin(tr + Sr, tr + 1, YL), lL.set(fL.slice(0, Sr), tr), YL = rr
            } else lL[pr + Lr] = fL[0]
          },
          Hr = rr => {
            let sr = EL(rr, lL, Lr, YL, pr, lr, ((rr, Lr, pr) => {
              if (pr) return tr = !0;
              YL = Lr;
              let sr = lL;
              return wr(rr), Zr(), sr !== lL ? {
                position: YL,
                targetView: uL,
                target: lL
              } : YL
            }), this);
            if (0 === sr) return cr(rr);
            YL = sr
          }
      }
      useBuffer(rr) {
        lL = rr, uL = lL.dataView || (lL.dataView = new DataView(lL.buffer, lL.byteOffset, lL.byteLength)), YL = 0
      }
      set position(rr) {
        YL = rr
      }
      get position() {
        return YL
      }
      set buffer(rr) {
        lL = rr
      }
      get buffer() {
        return lL
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function TL(rr, Lr, tr, pr) {
      let sr = rr.byteLength;
      if (sr + 1 < 256) {
        var {
          target: Kr,
          position: Cr
        } = tr(4 + sr);
        Kr[Cr++] = 199, Kr[Cr++] = sr + 1
      } else if (sr + 1 < 65536) {
        var {
          target: Kr,
          position: Cr
        } = tr(5 + sr);
        Kr[Cr++] = 200, Kr[Cr++] = sr + 1 >> 8, Kr[Cr++] = sr + 1 & 255
      } else {
        var {
          target: Kr,
          position: Cr,
          targetView: br
        } = tr(7 + sr);
        Kr[Cr++] = 201, br.setUint32(Cr, sr + 1), Cr += 4
      }
      Kr[Cr++] = 116, Kr[Cr++] = Lr, rr.buffer || (rr = new Uint8Array(rr)), Kr.set(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength), Cr)
    }

    function JL(rr, Lr) {
      let tr = rr.byteLength;
      var pr, sr;
      if (tr < 256) {
        var {
          target: pr,
          position: sr
        } = Lr(tr + 2);
        pr[sr++] = 196, pr[sr++] = tr
      } else if (tr < 65536) {
        var {
          target: pr,
          position: sr
        } = Lr(tr + 3);
        pr[sr++] = 197, pr[sr++] = tr >> 8, pr[sr++] = 255 & tr
      } else {
        var {
          target: pr,
          position: sr,
          targetView: Kr
        } = Lr(tr + 5);
        pr[sr++] = 198, Kr.setUint32(sr, tr), sr += 4
      }
      pr.set(rr, sr)
    }

    function WL(rr, Lr, tr, pr) {
      let sr = rr.length;
      switch (sr) {
        case 1:
          Lr[tr++] = 212;
          break;
        case 2:
          Lr[tr++] = 213;
          break;
        case 4:
          Lr[tr++] = 214;
          break;
        case 8:
          Lr[tr++] = 215;
          break;
        case 16:
          Lr[tr++] = 216;
          break;
        default:
          sr < 256 ? (Lr[tr++] = 199, Lr[tr++] = sr) : sr < 65536 ? (Lr[tr++] = 200, Lr[tr++] = sr >> 8, Lr[tr++] = 255 & sr) : (Lr[tr++] = 201, Lr[tr++] = sr >> 24, Lr[tr++] = sr >> 16 & 255, Lr[tr++] = sr >> 8 & 255, Lr[tr++] = 255 & sr)
      }
      return Lr[tr++] = pr, Lr.set(rr, tr), tr += sr
    }

    function PL(rr, Lr, tr) {
      if (FL.length > 0) {
        uL.setUint32(FL.position + rr, YL + tr - FL.position - rr), FL.stringsPosition = YL - rr;
        let pr = FL;
        FL = null, Lr(pr[0]), Lr(pr[1])
      }
    }

    function oL(rr) {
      if (rr.Class) {
        if (!rr.pack && !rr.write) throw new Error("Extension has no pack or write function");
        if (rr.pack && !rr.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        eL.unshift(rr.Class), aL.unshift(rr)
      }! function(rr) {
        rr.unpack ? vr[rr.type] = rr.unpack : vr[rr.type] = rr
      }(rr)
    }

    function OL(rr, Lr) {
      return rr.isCompatible = rr => {
        let tr = !rr || (Lr.lastNamedStructuresLength || 0) === rr.length;
        return tr || Lr._mergeStructures(rr), tr
      }, rr
    }
    eL = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, xr], aL = [{
      pack(rr, Lr, tr) {
        let pr = rr.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === rr.getMilliseconds()) && pr >= 0 && pr < 4294967296) {
          let {
            target: rr,
            targetView: tr,
            position: sr
          } = Lr(6);
          rr[sr++] = 214, rr[sr++] = 255, tr.setUint32(sr, pr)
        } else if (pr > 0 && pr < 4294967296) {
          let {
            target: tr,
            targetView: sr,
            position: Kr
          } = Lr(10);
          tr[Kr++] = 215, tr[Kr++] = 255, sr.setUint32(Kr, 4e6 * rr.getMilliseconds() + (pr / 1e3 / 4294967296 | 0)), sr.setUint32(Kr + 4, pr)
        } else if (isNaN(pr)) {
          if (this.onInvalidDate) return Lr(0), tr(this.onInvalidDate());
          let {
            target: rr,
            targetView: pr,
            position: sr
          } = Lr(3);
          rr[sr++] = 212, rr[sr++] = 255, rr[sr++] = 255
        } else {
          let {
            target: tr,
            targetView: sr,
            position: Kr
          } = Lr(15);
          tr[Kr++] = 199, tr[Kr++] = 12, tr[Kr++] = 255, sr.setUint32(Kr, 1e6 * rr.getMilliseconds()), sr.setBigInt64(Kr + 4, BigInt(Math.floor(pr)))
        }
      }
    }, {
      pack(rr, Lr, tr) {
        if (this.setAsEmptyObject) return Lr(0), tr({});
        let pr = Array.from(rr),
          {
            target: sr,
            position: Kr
          } = Lr(this.moreTypes ? 3 : 0);
        this.moreTypes && (sr[Kr++] = 212, sr[Kr++] = 115, sr[Kr++] = 0), tr(pr)
      }
    }, {
      pack(rr, Lr, tr) {
        let {
          target: pr,
          position: sr
        } = Lr(this.moreTypes ? 3 : 0);
        this.moreTypes && (pr[sr++] = 212, pr[sr++] = 101, pr[sr++] = 0), tr([rr.name, rr.message, rr.cause])
      }
    }, {
      pack(rr, Lr, tr) {
        let {
          target: pr,
          position: sr
        } = Lr(this.moreTypes ? 3 : 0);
        this.moreTypes && (pr[sr++] = 212, pr[sr++] = 120, pr[sr++] = 0), tr([rr.source, rr.flags])
      }
    }, {
      pack(rr, Lr) {
        this.moreTypes ? TL(rr, 16, Lr) : JL(xL ? Buffer.from(rr) : new Uint8Array(rr), Lr)
      }
    }, {
      pack(rr, Lr) {
        let tr = rr.constructor;
        tr !== gL && this.moreTypes ? TL(rr, tL.indexOf(tr.name), Lr) : JL(rr, Lr)
      }
    }, {
      pack(rr, Lr) {
        let {
          target: tr,
          position: pr
        } = Lr(1);
        tr[pr] = 193
      }
    }];
    let AL = new DL({
      useRecords: !1
    });
    const dL = AL.pack,
      IL = AL.pack,
      XL = DL,
      {
        NEVER: ML,
        ALWAYS: hL,
        DECIMAL_ROUND: mL,
        DECIMAL_FIT: GL
      } = qL,
      QL = 512,
      VL = 1024,
      zL = 2048;
    const UL = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!rr || "object" !== typeof rr) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const tr = new Hr(Lr);
        let pr;
        const sr = rr => {
          let Lr;
          pr && (rr = Buffer.concat([pr, rr]), pr = void 0);
          try {
            Lr = tr.unpackMultiple(rr)
          } catch (sr) {
            if (!sr.incomplete) throw sr;
            pr = rr.slice(sr.lastPosition), Lr = sr.values
          }
          return Lr
        };
        return "function" === typeof rr[Symbol.iterator] ? function*() {
          for (const Lr of rr) yield* sr(Lr)
        }() : "function" === typeof rr[Symbol.asyncIterator] ? async function*() {
          for await (const Lr of rr) yield* sr(Lr)
        }(): void 0
      },
      rt = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (rr && "object" === typeof rr) {
          if ("function" === typeof rr[Symbol.iterator]) return function*(rr, Lr) {
            const tr = new DL(Lr);
            for (const pr of rr) yield tr.pack(pr)
          }(rr, Lr);
          if ("function" === typeof rr.then || "function" === typeof rr[Symbol.asyncIterator]) return async function*(rr, Lr) {
            const tr = new DL(Lr);
            for await (const pr of rr) yield tr.pack(pr)
          }(rr, Lr);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Lt = !1,
      tt = !0
  },
  10576: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      $changes: () => ar,
      $childType: () => er,
      $decoder: () => Rr,
      $deleteByIndex: () => qr,
      $encoder: () => Sr,
      $filter: () => Nr,
      $getByIndex: () => yr,
      $numFields: () => ur,
      $refId: () => br,
      $track: () => kr,
      $values: () => jr,
      ArraySchema: () => pp,
      Callbacks: () => ss,
      ChangeTree: () => Ft,
      CollectionSchema: () => Cp,
      Decoder: () => Qp,
      Encoder: () => Mp,
      FieldBuilder: () => Sp,
      MapSchema: () => Kp,
      Metadata: () => mL,
      OPERATION: () => sr,
      Reflection: () => rs,
      ReflectionField: () => zp,
      ReflectionType: () => Up,
      Root: () => np,
      Schema: () => Fp,
      SetSchema: () => bp,
      StateCallbackStrategy: () => ps,
      StateView: () => Pp,
      StreamSchema: () => kp,
      TypeContext: () => OL,
      createPool: () => Cs,
      decode: () => wL,
      decodeKeyValueOperation: () => Vt,
      decodeSchemaOperation: () => Qt,
      defineCustomTypes: () => cL,
      defineTypes: () => Hp,
      deprecated: () => lp,
      dumpChanges: () => Yp,
      encode: () => LL,
      encodeArray: () => ot,
      encodeIndexedEntry: () => Wt,
      encodeKeyValueOperation: () => Pt,
      encodeMapEntry: () => Jt,
      encodeSchemaOperation: () => Tt,
      nB: () => ep,
      fullStateOnly: () => xp,
      getDecoderStateCallbacks: () => Ls,
      getEncodeDescriptor: () => rt,
      getRawChangesCallback: () => ts,
      isBuilder: () => Rp,
      patchOnly: () => wp,
      registerType: () => gL,
      schema: () => Ep,
      t: () => Bp,
      type: () => jp,
      unreliable: () => vp,
      view: () => Zp
    });
    const pr = 255;
    var sr;

    function Kr(rr) {
      Object.defineProperty(rr, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(rr) {
      rr[rr.ADD = 128] = "ADD", rr[rr.REPLACE = 0] = "REPLACE", rr[rr.DELETE = 64] = "DELETE", rr[rr.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", rr[rr.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", rr[rr.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", rr[rr.CLEAR = 10] = "CLEAR", rr[rr.REVERSE = 15] = "REVERSE", rr[rr.MOVE = 32] = "MOVE", rr[rr.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", rr[rr.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(sr || (sr = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Cr = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const rr = "colyseus.symbolRegistry",
        Lr = Cr[rr] || (Cr[rr] = Object.create(null));
      Symbol.for = function(rr) {
        return Lr[rr] || (Lr[rr] = Symbol(rr))
      }, Symbol.keyFor = function(rr) {
        for (const tr in Lr)
          if (Lr[tr] === rr) return tr
      }
    }
    const br = Symbol.for("$refId"),
      kr = "~track",
      Sr = "~encoder",
      Rr = "~decoder",
      Nr = "~filter",
      yr = "~getByIndex",
      qr = "~deleteByIndex",
      Br = "~resyncPrune",
      ar = Symbol.for("$changes"),
      er = Symbol.for("$childType"),
      Zr = Symbol.for("$proxyTarget"),
      vr = "~onEncodeEnd",
      wr = "~reset",
      xr = "~onDecodeEnd",
      jr = Symbol.for("$values"),
      gr = "~builder",
      cr = "~descriptors",
      lr = "~__encodeDescriptor",
      fr = "~encoders",
      ur = "~__numFields",
      Hr = "~__refTypeFieldIndexes",
      Er = "~__viewFieldIndexes",
      Yr = "$__fieldIndexesByViewTag",
      Fr = "~__unreliableFieldIndexes",
      ir = "~__patchOnlyFieldIndexes",
      nr = "~__fullSyncSkipIndexes",
      Dr = "~__fullStateOnlyFieldIndexes",
      Tr = "~__streamFieldIndexes",
      Jr = "~__streamPriorities";
    let Wr;
    try {
      Wr = new TextEncoder
    } catch (bs) {}
    const Pr = new ArrayBuffer(8),
      or = new Int32Array(Pr),
      Or = new Float32Array(Pr),
      Ar = new Float64Array(Pr),
      dr = new BigInt64Array(Pr),
      Ir = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(rr, Lr) {
        for (var tr = 0, pr = 0, sr = 0, Kr = rr.length; sr < Kr; sr++)(tr = rr.charCodeAt(sr)) < 128 ? pr += 1 : tr < 2048 ? pr += 2 : tr < 55296 || tr >= 57344 ? pr += 3 : (sr++, pr += 4);
        return pr
      };

    function Xr(rr, Lr, tr) {
      for (var pr = 0, sr = 0, Kr = Lr.length; sr < Kr; sr++)(pr = Lr.charCodeAt(sr)) < 128 ? rr[tr.offset++] = pr : pr < 2048 ? (rr[tr.offset] = 192 | pr >> 6, rr[tr.offset + 1] = 128 | 63 & pr, tr.offset += 2) : pr < 55296 || pr >= 57344 ? (rr[tr.offset] = 224 | pr >> 12, rr[tr.offset + 1] = 128 | pr >> 6 & 63, rr[tr.offset + 2] = 128 | 63 & pr, tr.offset += 3) : (sr++, pr = 65536 + ((1023 & pr) << 10 | 1023 & Lr.charCodeAt(sr)), rr[tr.offset] = 240 | pr >> 18, rr[tr.offset + 1] = 128 | pr >> 12 & 63, rr[tr.offset + 2] = 128 | pr >> 6 & 63, rr[tr.offset + 3] = 128 | 63 & pr, tr.offset += 4)
    }

    function Mr(rr, Lr, tr) {
      rr[tr.offset++] = 255 & Lr
    }

    function hr(rr, Lr, tr) {
      rr[tr.offset++] = 255 & Lr, rr[tr.offset++] = Lr >> 8 & 255
    }

    function mr(rr, Lr, tr) {
      rr[tr.offset++] = 255 & Lr, rr[tr.offset++] = Lr >> 8 & 255
    }

    function Gr(rr, Lr, tr) {
      rr[tr.offset++] = 255 & Lr, rr[tr.offset++] = Lr >> 8 & 255, rr[tr.offset++] = Lr >> 16 & 255, rr[tr.offset++] = Lr >> 24 & 255
    }

    function Qr(rr, Lr, tr) {
      const pr = Lr >> 24,
        sr = Lr >> 16,
        Kr = Lr >> 8,
        Cr = Lr;
      rr[tr.offset++] = 255 & Cr, rr[tr.offset++] = 255 & Kr, rr[tr.offset++] = 255 & sr, rr[tr.offset++] = 255 & pr
    }

    function Vr(rr, Lr, tr) {
      const pr = Math.floor(Lr / Math.pow(2, 32));
      Qr(rr, Lr >>> 0, tr), Qr(rr, pr, tr)
    }

    function zr(rr, Lr, tr) {
      const pr = Lr / Math.pow(2, 32) | 0;
      Qr(rr, Lr >>> 0, tr), Qr(rr, pr, tr)
    }

    function Ur(rr, Lr, tr) {
      Or[0] = Lr, Gr(rr, or[0], tr)
    }

    function rL(rr, Lr, tr) {
      Ar[0] = Lr, Gr(rr, or[0], tr), Gr(rr, or[1], tr)
    }
    const LL = {
        int8: Mr,
        uint8: function(rr, Lr, tr) {
          rr[tr.offset++] = 255 & Lr
        },
        int16: hr,
        uint16: mr,
        int32: Gr,
        uint32: Qr,
        int64: Vr,
        uint64: zr,
        bigint64: function(rr, Lr, tr) {
          dr[0] = BigInt.asIntN(64, Lr), Gr(rr, or[0], tr), Gr(rr, or[1], tr)
        },
        biguint64: function(rr, Lr, tr) {
          dr[0] = BigInt.asIntN(64, Lr), Gr(rr, or[0], tr), Gr(rr, or[1], tr)
        },
        float32: Ur,
        float64: rL,
        boolean: function(rr, Lr, tr) {
          rr[tr.offset++] = Lr ? 1 : 0
        },
        string: function(rr, Lr, tr) {
          Lr || (Lr = "");
          let pr = Ir(Lr, "utf8"),
            sr = 0;
          if (pr < 32) rr[tr.offset++] = 160 | pr, sr = 1;
          else if (pr < 256) rr[tr.offset++] = 217, rr[tr.offset++] = pr, sr = 2;
          else if (pr < 65536) rr[tr.offset++] = 218, mr(rr, pr, tr), sr = 3;
          else {
            if (!(pr < 4294967296)) throw new Error("String too long");
            rr[tr.offset++] = 219, Qr(rr, pr, tr), sr = 5
          }
          return Xr(rr, Lr, tr), sr + pr
        },
        number: function rr(Lr, tr, pr) {
          return isNaN(tr) ? rr(Lr, 0, pr) : isFinite(tr) ? tr !== (0 | tr) ? Math.abs(tr) <= 34028235e31 && (Or[0] = tr, Math.abs(Math.abs(Or[0]) - Math.abs(tr)) < 1e-4) ? (Lr[pr.offset++] = 202, Ur(Lr, tr, pr), 5) : (Lr[pr.offset++] = 203, rL(Lr, tr, pr), 9) : tr >= 0 ? tr < 128 ? (Lr[pr.offset++] = 255 & tr, 1) : tr < 256 ? (Lr[pr.offset++] = 204, Lr[pr.offset++] = 255 & tr, 2) : tr < 65536 ? (Lr[pr.offset++] = 205, mr(Lr, tr, pr), 3) : tr < 4294967296 ? (Lr[pr.offset++] = 206, Qr(Lr, tr, pr), 5) : (Lr[pr.offset++] = 207, zr(Lr, tr, pr), 9) : tr >= -32 ? (Lr[pr.offset++] = 224 | tr + 32, 1) : tr >= -128 ? (Lr[pr.offset++] = 208, Mr(Lr, tr, pr), 2) : tr >= -32768 ? (Lr[pr.offset++] = 209, hr(Lr, tr, pr), 3) : tr >= -2147483648 ? (Lr[pr.offset++] = 210, Gr(Lr, tr, pr), 5) : (Lr[pr.offset++] = 211, Vr(Lr, tr, pr), 9) : rr(Lr, tr > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, pr)
        },
        utf8Write: Xr,
        utf8Length: Ir
      },
      tL = new ArrayBuffer(8),
      pL = new Int32Array(tL),
      sL = new Float32Array(tL),
      KL = new Float64Array(tL),
      CL = new BigUint64Array(tL),
      bL = new BigInt64Array(tL);

    function kL(rr, Lr, tr) {
      tr > rr.length - Lr.offset && (tr = rr.length - Lr.offset);
      for (var pr = "", sr = 0, Kr = Lr.offset, Cr = Lr.offset + tr; Kr < Cr; Kr++) {
        var br = rr[Kr];
        if (0 !== (128 & br))
          if (192 !== (224 & br))
            if (224 !== (240 & br)) {
              if (240 !== (248 & br)) {
                console.error("decode.utf8Read(): Invalid byte " + br + " at offset " + Kr + ". Skip to end of string: " + (Lr.offset + tr));
                break
              }(sr = (7 & br) << 18 | (63 & rr[++Kr]) << 12 | (63 & rr[++Kr]) << 6 | 63 & rr[++Kr]) >= 65536 ? (sr -= 65536, pr += String.fromCharCode(55296 + (sr >>> 10), 56320 + (1023 & sr))) : pr += String.fromCharCode(sr)
            } else pr += String.fromCharCode((15 & br) << 12 | (63 & rr[++Kr]) << 6 | 63 & rr[++Kr]);
        else pr += String.fromCharCode((31 & br) << 6 | 63 & rr[++Kr]);
        else pr += String.fromCharCode(br)
      }
      return Lr.offset += tr, pr
    }

    function SL(rr, Lr) {
      return RL(rr, Lr) << 24 >> 24
    }

    function RL(rr, Lr) {
      return rr[Lr.offset++]
    }

    function NL(rr, Lr) {
      return yL(rr, Lr) << 16 >> 16
    }

    function yL(rr, Lr) {
      return rr[Lr.offset++] | rr[Lr.offset++] << 8
    }

    function qL(rr, Lr) {
      return rr[Lr.offset++] | rr[Lr.offset++] << 8 | rr[Lr.offset++] << 16 | rr[Lr.offset++] << 24
    }

    function BL(rr, Lr) {
      return qL(rr, Lr) >>> 0
    }

    function aL(rr, Lr) {
      return pL[0] = qL(rr, Lr), sL[0]
    }

    function eL(rr, Lr) {
      return pL[0] = qL(rr, Lr), pL[1] = qL(rr, Lr), KL[0]
    }

    function ZL(rr, Lr) {
      const tr = BL(rr, Lr);
      return qL(rr, Lr) * Math.pow(2, 32) + tr
    }

    function vL(rr, Lr) {
      const tr = BL(rr, Lr);
      return BL(rr, Lr) * Math.pow(2, 32) + tr
    }
    const wL = {
        utf8Read: kL,
        int8: SL,
        uint8: RL,
        int16: NL,
        uint16: yL,
        int32: qL,
        uint32: BL,
        float32: aL,
        float64: eL,
        int64: ZL,
        uint64: vL,
        bigint64: function(rr, Lr) {
          return pL[0] = qL(rr, Lr), pL[1] = qL(rr, Lr), bL[0]
        },
        biguint64: function(rr, Lr) {
          return pL[0] = qL(rr, Lr), pL[1] = qL(rr, Lr), CL[0]
        },
        boolean: function(rr, Lr) {
          return RL(rr, Lr) > 0
        },
        string: function(rr, Lr) {
          const tr = rr[Lr.offset++];
          let pr;
          return tr < 192 ? pr = 31 & tr : 217 === tr ? pr = RL(rr, Lr) : 218 === tr ? pr = yL(rr, Lr) : 219 === tr && (pr = BL(rr, Lr)), kL(rr, Lr, pr)
        },
        number: function(rr, Lr) {
          const tr = rr[Lr.offset++];
          return tr < 128 ? tr : 202 === tr ? aL(rr, Lr) : 203 === tr ? eL(rr, Lr) : 204 === tr ? RL(rr, Lr) : 205 === tr ? yL(rr, Lr) : 206 === tr ? BL(rr, Lr) : 207 === tr ? vL(rr, Lr) : 208 === tr ? SL(rr, Lr) : 209 === tr ? NL(rr, Lr) : 210 === tr ? qL(rr, Lr) : 211 === tr ? ZL(rr, Lr) : tr > 223 ? -1 * (255 - tr + 1) : void 0
        },
        stringCheck: function(rr, Lr) {
          const tr = rr[Lr.offset];
          return tr < 192 && tr > 160 || 217 === tr || 218 === tr || 219 === tr
        }
      },
      xL = {},
      jL = new Map;

    function gL(rr, Lr) {
      Lr.constructor && (Object.prototype.hasOwnProperty.call(Lr, "constructor") && null == Lr.constructor[Symbol.metadata] && Kr(Lr.constructor), jL.set(Lr.constructor, rr), xL[rr] = Lr), Lr.encode && (LL[rr] = Lr.encode), Lr.decode && (wL[rr] = Lr.decode)
    }

    function cL(rr) {
      for (const Lr in rr) gL(Lr, rr[Lr]);
      return rr => jp(rr)
    }
    const lL = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function fL() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function uL(rr) {
      return rr._stream ??= fL()
    }

    function HL(rr, Lr, tr) {
      0 === Lr.activeViews.size && uL(rr).broadcastPending.add(tr)
    }

    function EL(rr, Lr, tr, pr) {
      const Kr = rr._stream;
      if (void 0 === Kr) return !0;
      let Cr = !1;
      return Kr.broadcastPending.delete(pr) ? Cr = !0 : Kr.sentBroadcast.delete(pr) && Kr.broadcastDeletes.add(pr), Lr.forEachActiveView((rr => {
        const Lr = Kr.pendingByView.get(rr.id);
        if (Lr?.has(pr)) return Lr.delete(pr), void(Cr = !0);
        const br = Kr.sentByView.get(rr.id);
        if (br?.has(pr)) {
          br.delete(pr);
          let Lr = rr.changes.get(tr);
          void 0 === Lr && (Lr = new Map, rr.changes.set(tr, Lr)), Lr.set(pr, sr.DELETE)
        }
      })), Cr
    }

    function YL(rr, Lr) {
      const tr = rr._stream?.pendingByView;
      if (void 0 === tr) return !1;
      for (const [pr, sr] of tr)
        if (sr.size > 0 && void 0 !== Lr.activeViews.get(pr)?.deref()) return !0;
      return !1
    }

    function FL(rr) {
      const Lr = rr._stream;
      return void 0 !== Lr && (Lr.broadcastPending.size > 0 || Lr.broadcastDeletes.size > 0)
    }

    function iL(rr, Lr, tr) {
      const pr = uL(rr);
      let sr = pr.pendingByView.get(Lr);
      void 0 === sr && (sr = new Set, pr.pendingByView.set(Lr, sr)), sr.add(tr)
    }

    function nL(rr, Lr) {
      const tr = rr._stream;
      void 0 !== tr && (tr.pendingByView.delete(Lr), tr.sentByView.delete(Lr), tr.priorityByView?.delete(Lr))
    }
    const DL = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function TL(rr) {
      if (null == rr || "object" !== typeof rr) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Lr,
        max: tr
      } = rr;
      if ("number" !== typeof Lr || "number" !== typeof tr || !(tr > Lr) || !Number.isFinite(Lr) || !Number.isFinite(tr)) throw new Error(`t.quantized(): require finite min < max (got min=${Lr}, max=${tr}).`);
      const pr = rr.bits ?? 16;
      if (8 !== pr && 16 !== pr && 32 !== pr) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${pr}).`);
      const sr = rr.mode ?? "clamp";
      if ("clamp" !== sr && "wrap" !== sr) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(sr)}).`);
      const Kr = "wrap" === sr,
        Cr = Math.pow(2, pr);
      return {
        min: Lr,
        max: tr,
        bits: pr,
        wrap: Kr,
        wire: DL[pr],
        range: tr - Lr,
        span: Kr ? Cr : Lr === -tr ? Cr - 2 : Cr - 1
      }
    }

    function JL(rr) {
      return null !== rr && "object" === typeof rr && void 0 !== rr.quantized
    }

    function WL(rr, Lr) {
      if (rr.wrap) {
        if (!Number.isFinite(Lr)) return 0;
        const tr = rr.range;
        let pr = (Lr - rr.min) % tr;
        pr < 0 && (pr += tr);
        const sr = rr.span;
        return Math.floor(pr / tr * sr + .5) % sr
      }
      if (Lr !== Lr) return 0;
      const tr = Lr < rr.min ? rr.min : Lr > rr.max ? rr.max : Lr;
      return Math.floor((tr - rr.min) / rr.range * rr.span + .5)
    }

    function PL(rr, Lr) {
      return rr.min + Lr / rr.span * rr.range
    }

    function oL(rr) {
      const Lr = LL[rr.wire];
      return (tr, pr, sr) => Lr(tr, WL(rr, pr), sr)
    }
    class OL {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(rr) {
        const Lr = Object.getPrototypeOf(rr);
        if (Lr !== Fp) {
          let tr = OL.inheritedTypes.get(Lr);
          tr || (tr = new Set, OL.inheritedTypes.set(Lr, tr)), tr.add(rr)
        }
      }
      static cache(rr) {
        let Lr = OL.cachedContexts.get(rr);
        return Lr || (Lr = new OL(rr), OL.cachedContexts.set(rr, Lr)), Lr
      }
      constructor(rr) {
        rr && this.discoverTypes(rr)
      }
      has(rr) {
        return this.schemas.has(rr)
      }
      get(rr) {
        return this.types[rr]
      }
      add(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(rr) && (this.types[Lr] = rr, null == rr[Symbol.metadata] && mL.initialize(rr), this.schemas.set(rr, Lr), !0)
      }
      getTypeId(rr) {
        return this.schemas.get(rr)
      }
      discoverTypes(rr) {
        if (!this.add(rr)) return;
        OL.inheritedTypes.get(rr)?.forEach((rr => {
          this.discoverTypes(rr)
        }));
        let Lr = rr;
        for (;
          (Lr = Object.getPrototypeOf(Lr)) && Lr !== Fp && Lr !== Function.prototype;) this.discoverTypes(Lr);
        const tr = rr[Symbol.metadata];
        (tr[Er] || tr[Tr]) && (this.hasFilters = !0);
        for (const pr in tr) {
          const rr = tr[pr].type;
          if ("string" !== typeof rr && !JL(rr))
            if ("function" === typeof rr) this.discoverTypes(rr);
            else {
              const Lr = Object.values(rr)[0];
              if ("string" === typeof Lr) continue;
              this.discoverTypes(Lr)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function AL(rr) {
      const Lr = IL(rr);
      return Lr ? {
        complexTypeKlass: xL[Lr],
        childType: rr[Lr]
      } : {
        complexTypeKlass: !1,
        childType: rr
      }
    }

    function dL(rr, Lr) {
      const tr = XL(rr),
        pr = IL(tr),
        sr = pr && IL(tr[pr]);
      if (sr) throw new Error(`${Lr?`${Lr}: `:""}@colyseus/schema: nested collections are not supported ("${pr}" of "${sr}"). Collections can only hold primitive types or Schema classes, wrap the inner ${sr} in a Schema class.`);
      return tr
    }

    function IL(rr) {
      return "object" === typeof rr && null !== rr ? Object.keys(rr).find((rr => void 0 !== xL[rr])) : void 0
    }

    function XL(rr) {
      if ("object" !== typeof rr || null === rr) return rr;
      if (Array.isArray(rr)) return {
        array: XL(rr[0])
      };
      const Lr = function(rr) {
        const Lr = Object.keys(rr),
          tr = Lr.filter((rr => /\d+/.test(rr)));
        if (tr.length > 0 && tr.length === Lr.length / 2 && rr[rr[tr[0]]] == tr[0]) return "number";
        if (Lr.length > 0 && Lr.every((Lr => rr[Lr] === Lr))) return "string"
      }(rr);
      if (Lr) return Lr;
      if (JL(rr)) return "string" === typeof rr.quantized.wire ? rr : {
        quantized: TL(rr.quantized)
      };
      if (void 0 !== rr.type) return XL(rr.type);
      const tr = IL(rr);
      return tr && (rr[tr] = XL(rr[tr])), rr
    }
    const ML = [Hr, Fr, ir, nr, Dr, Tr, fr];

    function hL(rr, Lr, tr) {
      rr[Lr] || Object.defineProperty(rr, Lr, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), rr[Lr].push(tr)
    }
    const mL = {
        addField(rr, Lr, tr, pr, sr) {
          if (Lr >= 63) throw new Error(`Can't define field '${tr}'.\nSchema instances may only have up to 63 fields.`);
          rr[Lr] = Object.assign(rr[Lr] || {}, {
            type: pr,
            index: Lr,
            name: tr
          }), Object.defineProperty(rr, cr, {
            value: rr[cr] || {},
            enumerable: !1,
            configurable: !0
          }), rr[cr][tr] = sr || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(rr, ur, {
            value: Lr,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(rr, tr, {
            value: Lr,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof rr[Lr].type || JL(rr[Lr].type) || (void 0 === rr[Hr] && Object.defineProperty(rr, Hr, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), rr[Hr].push(Lr));
          const Kr = rr[Lr].type;
          if (Kr && "object" === typeof Kr && void 0 !== Kr.stream) {
            if (void 0 !== Kr.array) throw new Error(lL);
            rr[Lr].stream = !0, rr[Tr] || Object.defineProperty(rr, Tr, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), rr[Tr].includes(Lr) || rr[Tr].push(Lr);
            const sr = pr?.priority;
            "function" === typeof sr && mL.setStreamPriority(rr, tr, sr)
          }
        },
        setTag(rr, Lr, tr) {
          const pr = rr[Lr];
          if (rr[pr].tag = tr, rr[Er] || (Object.defineProperty(rr, Er, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(rr, Yr, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), rr[Er].push(pr), tr < 0) rr[Yr][tr] || (rr[Yr][tr] = []), rr[Yr][tr].push(pr);
          else
            for (let sr = tr; sr > 0; sr &= sr - 1) {
              const Lr = sr & -sr;
              rr[Yr][Lr] || (rr[Yr][Lr] = []), rr[Yr][Lr].push(pr)
            }
        },
        setUnreliable(rr, Lr) {
          const tr = rr[Lr];
          if ("string" !== typeof rr[tr].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Lr}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          rr[tr].unreliable = !0, rr[Fr] || Object.defineProperty(rr, Fr, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), rr[Fr].push(tr)
        },
        setPatchOnly(rr, Lr) {
          const tr = rr[Lr];
          if (rr[tr].fullStateOnly) throw new Error(`field "${Lr}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          rr[tr].patchOnly = !0, hL(rr, ir, tr), hL(rr, nr, tr)
        },
        setDeprecated(rr, Lr) {
          const tr = rr[Lr];
          rr[tr].deprecated = !0, hL(rr, nr, tr), Object.defineProperty(rr, tr, {
            value: rr[tr],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(rr, Lr) {
          const tr = rr[Lr];
          if (rr[tr].patchOnly) throw new Error(`field "${Lr}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          rr[tr].fullStateOnly = !0, hL(rr, Dr, tr)
        },
        setStream(rr, Lr) {
          const tr = rr[Lr];
          rr[tr].stream = !0, rr[Tr] || Object.defineProperty(rr, Tr, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), rr[Tr].push(tr)
        },
        setStreamPriority(rr, Lr, tr) {
          const pr = rr[Lr];
          rr[Jr] || Object.defineProperty(rr, Jr, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), rr[Jr][pr] = tr
        },
        getStreamPriority: (rr, Lr) => rr?.[Jr]?.[Lr],
        defineField(rr, Lr, tr, pr, sr) {
          const Kr = dL(sr, `${rr.name}.${pr}`),
            {
              complexTypeKlass: Cr,
              childType: br
            } = AL(Kr);
          mL.addField(Lr, tr, pr, Kr, cp(pr, tr, br, Cr)), Lr[cr][pr] && Object.defineProperty(rr.prototype, pr, Lr[cr][pr]), ("string" === typeof Kr || JL(Kr)) && (Lr[fr] || Object.defineProperty(Lr, fr, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Lr[fr][tr] = "string" === typeof Kr ? LL[Kr] : oL(Kr.quantized))
        },
        setFields(rr, Lr) {
          const tr = rr.prototype.constructor;
          OL.register(tr);
          const pr = Object.getPrototypeOf(tr),
            sr = pr && pr[Symbol.metadata],
            Kr = mL.initialize(tr);
          tr[kr] || (tr[kr] = Fp[kr]), tr[Sr] || (tr[Sr] = Fp[Sr]), tr[Rr] || (tr[Rr] = Fp[Rr]), tr.prototype.toJSON || (tr.prototype.toJSON = Fp.prototype.toJSON);
          let Cr = Kr[ur] ?? (sr && sr[ur]) ?? -1;
          Cr++, Kr[fr] || Object.defineProperty(Kr, fr, {
            value: sr?.[fr] ? [...sr[fr]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const br in Lr) {
            if (void 0 !== Kr[br]) throw new Error(`@colyseus/schema: Duplicate '${br}' definition on '${tr.name||"(anonymous)"}'.`);
            mL.defineField(tr, Kr, Cr, br, Lr[br]), Cr++
          }
          return rr
        },
        isDeprecated: (rr, Lr) => !0 === rr[Lr].deprecated,
        initialize(rr) {
          const Lr = Object.getPrototypeOf(rr),
            tr = Lr[Symbol.metadata];
          let pr = rr[Symbol.metadata] ?? Object.create(null);
          if (Lr !== Fp && pr === tr && (pr = Object.create(null), tr)) {
            Object.setPrototypeOf(pr, tr), Object.defineProperty(pr, ur, {
              value: tr[ur],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== tr[Er] && (Object.defineProperty(pr, Er, {
              value: [...tr[Er]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(pr, Yr, {
              value: {
                ...tr[Yr]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const rr of ML) {
              const Lr = tr[rr];
              void 0 !== Lr && Object.defineProperty(pr, rr, {
                value: [...Lr],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(pr, cr, {
              value: {
                ...tr[cr]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(rr, Symbol.metadata, {
            value: pr,
            writable: !1,
            configurable: !0
          }), pr
        },
        isValidInstance: rr => rr.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(rr.constructor[Symbol.metadata], ur),
        getFields(rr) {
          const Lr = rr[Symbol.metadata],
            tr = {};
          for (let pr = 0; pr <= Lr[ur]; pr++) tr[Lr[pr].name] = Lr[pr].type;
          return tr
        },
        hasViewTagAtIndex: (rr, Lr) => rr?.[Er]?.includes(Lr),
        hasUnreliableAtIndex: (rr, Lr) => rr?.[Fr]?.includes(Lr),
        hasPatchOnlyAtIndex: (rr, Lr) => rr?.[ir]?.includes(Lr),
        hasFullStateOnlyAtIndex: (rr, Lr) => rr?.[Dr]?.includes(Lr),
        hasStreamAtIndex: (rr, Lr) => rr?.[Tr]?.includes(Lr)
      },
      GL = (rr, Lr, tr) => rr(Lr, tr);
    class QL {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(rr) {
        this.ops = new Uint8Array(Math.max(rr + 1, 1))
      }
      record(rr, Lr) {
        const tr = this.ops[rr];
        0 === tr ? this.ops[rr] = Lr : (tr === sr.DELETE || tr === sr.ADD && Lr === sr.DELETE_AND_ADD) && (this.ops[rr] = sr.DELETE_AND_ADD), rr < 32 ? this.dirtyLow |= 1 << rr : this.dirtyHigh |= 1 << rr - 32
      }
      recordDelete(rr, Lr) {
        this.ops[rr] = Lr, rr < 32 ? this.dirtyLow |= 1 << rr : this.dirtyHigh |= 1 << rr - 32
      }
      recordRaw(rr, Lr) {
        this.record(rr, Lr)
      }
      operationAt(rr) {
        const Lr = this.ops[rr];
        return 0 === Lr ? void 0 : Lr
      }
      setOperationAt(rr, Lr) {
        this.ops[rr] = Lr
      }
      forEach(rr) {
        this.forEachWithCtx(rr, GL)
      }
      forEachWithCtx(rr, Lr) {
        let tr = this.dirtyLow,
          pr = this.dirtyHigh;
        const sr = this.ops;
        for (; 0 !== tr;) {
          const pr = tr & -tr,
            Kr = 31 - Math.clz32(pr);
          tr ^= pr, Lr(rr, Kr, sr[Kr])
        }
        for (; 0 !== pr;) {
          const tr = pr & -pr,
            Kr = 31 - Math.clz32(tr) + 32;
          pr ^= tr, Lr(rr, Kr, sr[Kr])
        }
      }
      size() {
        return zL(this.dirtyLow) + zL(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class VL {
      ba = new Map;
      pureOps = [];
      record(rr, Lr) {
        const tr = this.ba.get(rr);
        void 0 === tr ? this.ba.set(rr, Lr) : (tr === sr.DELETE || tr === sr.ADD && Lr === sr.DELETE_AND_ADD) && this.ba.set(rr, sr.DELETE_AND_ADD)
      }
      recordDelete(rr, Lr) {
        this.ba.set(rr, Lr)
      }
      recordRaw(rr, Lr) {
        this.ba.set(rr, Lr)
      }
      recordPure(rr) {
        this.pureOps.push([this.ba.size, rr])
      }
      operationAt(rr) {
        return this.ba.get(rr)
      }
      setOperationAt(rr, Lr) {
        this.ba.has(rr) && this.ba.set(rr, Lr)
      }
      forEach(rr) {
        this.forEachWithCtx(rr, GL)
      }
      forEachWithCtx(rr, Lr) {
        const tr = this.pureOps;
        if (tr.length > 0) {
          let pr = 0,
            sr = 0;
          for (const [Kr, Cr] of this.ba) {
            for (; pr < tr.length && tr[pr][0] <= sr;) {
              const sr = tr[pr++][1];
              Lr(rr, -sr, sr)
            }
            Lr(rr, Kr, Cr), sr++
          }
          for (; pr < tr.length;) {
            const sr = tr[pr++][1];
            Lr(rr, -sr, sr)
          }
        } else
          for (const [pr, sr] of this.ba) Lr(rr, pr, sr)
      }
      size() {
        return this.ba.size + this.pureOps.length
      }
      has() {
        return this.ba.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.ba.clear(), this.pureOps.length = 0
      }
      shift(rr) {
        const Lr = new Map;
        for (const [tr, pr] of this.ba) Lr.set(tr + rr, pr);
        this.ba = Lr
      }
    }

    function zL(rr) {
      return 16843009 * ((rr = (858993459 & (rr -= rr >>> 1 & 1431655765)) + (rr >>> 2 & 858993459)) + (rr >>> 4) & 252645135) >>> 24
    }

    function UL(rr) {
      if (void 0 === rr) return 0;
      let Lr = 0;
      for (let tr = 0, pr = rr.length; tr < pr; tr++) {
        const pr = rr[tr];
        pr < 32 && (Lr |= 1 << pr)
      }
      return Lr
    }

    function rt(rr) {
      const Lr = rr.constructor;
      if (Object.prototype.hasOwnProperty.call(Lr, lr)) return Lr[lr];
      const tr = Lr[Symbol.metadata],
        pr = mL.isValidInstance(rr),
        sr = (tr?.[Er]?.length ?? 0) > 0,
        Kr = function(rr) {
          const Lr = [],
            tr = [],
            pr = [],
            sr = [],
            Kr = rr?.[ur];
          if (void 0 === Kr) return {
            names: Lr,
            types: tr,
            tags: pr,
            encoders: sr
          };
          const Cr = rr[fr];
          for (let br = 0; br <= Kr; br++) {
            const Kr = rr[br];
            void 0 !== Kr ? (Lr[br] = Kr.name, tr[br] = Kr.type, pr[br] = Kr.tag, sr[br] = Cr?.[br]) : (Lr[br] = void 0, tr[br] = void 0, pr[br] = void 0, sr[br] = void 0)
          }
          return {
            names: Lr,
            types: tr,
            tags: pr,
            encoders: sr
          }
        }(tr),
        Cr = pr && !sr ? void 0 : Lr[Nr],
        br = {
          encoder: Lr[Sr],
          filter: Cr,
          metadata: tr,
          isSchema: pr,
          filterBitmask: pr ? UL(tr?.[Er]) : 0,
          hasAnyFullStateOnly: (tr?.[Dr]?.length ?? 0) > 0,
          hasAnyUnreliable: (tr?.[Fr]?.length ?? 0) > 0,
          hasAnyStream: (tr?.[Tr]?.length ?? 0) > 0,
          hasAnyView: sr,
          fullStateOnlyBitmask: UL(tr?.[Dr]),
          unreliableBitmask: UL(tr?.[Fr]),
          streamBitmask: UL(tr?.[Tr]),
          names: Kr.names,
          types: Kr.types,
          tags: Kr.tags,
          encoders: Kr.encoders
        };
      return Object.defineProperty(Lr, lr, {
        value: br,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), br
    }

    function Lt(rr, Lr) {
      if (void 0 !== rr.parentRef && Lr(rr.parentRef, rr._parentIndex)) return !0;
      for (let tr = rr.extraParents; void 0 !== tr; tr = tr.next)
        if (Lr(tr.ref, tr.index)) return !0;
      return !1
    }
    const tt = (rr, Lr) => {
        rr.isFieldUnreliable(Lr) ? rr.ensureUnreliableRecorder().record(Lr, sr.ADD) : rr.record(Lr, sr.ADD)
      },
      pt = (rr, Lr) => rr(Lr);

    function st(rr, Lr, tr) {
      const pr = rr.refTarget;
      if (void 0 !== pr[er]) {
        if (rr.isPatchOnly) return;
        if (Array.isArray(pr.items)) {
          const rr = pr.items;
          for (let pr = 0, sr = rr.length; pr < sr; pr++) void 0 !== rr[pr] && tr(Lr, pr)
        } else if (void 0 !== pr.journal)
          for (const [rr, sr] of pr.journal.keyByIndex) pr.$items.has(sr) && tr(Lr, rr);
        else if (void 0 !== pr.$items)
          for (const rr of pr.$items.keys()) tr(Lr, rr)
      } else {
        const sr = rr.metadata;
        if (!sr) return;
        const Kr = sr[ur] ?? -1,
          Cr = sr[nr],
          br = rr.encDescriptor.names;
        for (let rr = 0; rr <= Kr; rr++) {
          const sr = br[rr];
          if (void 0 === sr) continue;
          if (Cr && Cr.includes(rr)) continue;
          const Kr = pr[sr];
          void 0 !== Kr && null !== Kr && tr(Lr, rr)
        }
      }
    }

    function Kt(rr, Lr, tr, pr) {
      ! function(rr, Lr, tr) {
        if (!Lr) return;
        const pr = Lr[ar],
          sr = !pr._isSchema;
        let Kr;
        sr ? (Lr = pr.parent, tr = pr.parentIndex, Kr = Lr?.[ar].metadata) : Kr = pr.metadata;
        const Cr = (Kr?.[ir]?.includes(tr) ? ft : 0) | (Kr?.[Dr]?.includes(tr) ? ut : 0),
          br = pr.flags & Yt | Cr,
          kr = rr.flags;
        rr.flags = kr | br;
        br & ~kr & ut && (rr.reset(), rr.unreliableRecorder?.reset());
        const Sr = rr.root?.types;
        if (!Sr?.hasFilters) return;
        const Rr = Kr?.[Er]?.includes(tr) ?? !1,
          Nr = Kr?.[Tr]?.includes(tr) ?? !1,
          yr = pr.isFiltered || Rr || Nr;
        if (rr.isFiltered = yr, Nr && !sr) {
          rr.isStreamCollection = !0;
          const Lr = uL(rr.ref);
          if (void 0 === Lr.priority) {
            const rr = mL.getStreamPriority(Kr, tr);
            void 0 !== rr && (Lr.priority = rr)
          }
          rr.root?.registerStream(rr.ref)
        }
        if (yr) {
          const Lr = bt(rr);
          rr.isVisibilitySharedWithParent = pr.isFiltered && Lr && !Nr && (!Rr || sr && Kr[tr].tag !== ap)
        }
      }(rr, Lr, tr), rr.isFullStateOnly || (rr.has() && rr.root?.enqueueChangeTree(rr), rr.unreliableRecorder?.has() && rr.root?.enqueueUnreliable(rr), rr.has() || rr.unreliableRecorder?.has() || rr.root?.enqueueChangeTree(rr))
    }

    function Ct(rr) {
      const Lr = rr.pendingFilterRefresh;
      for (let tr = 0; tr < Lr.length; tr++) {
        const rr = Lr[tr];
        0 !== (rr.flags & Et) && kt(rr)
      }
      Lr.length = 0
    }

    function bt(rr) {
      return rr._isSchema || "string" !== typeof rr.refTarget[er]
    }

    function kt(rr) {
      rr.flags &= ~Et;
      const Lr = rr.root;
      if (void 0 === Lr || void 0 === rr.parentRef) return;
      const tr = bt(rr);
      let pr = qt(rr, rr.parentRef, rr._parentIndex, tr);
      for (let Kr = rr.extraParents; void 0 !== Kr && pr !== yt; Kr = Kr.next) pr |= qt(rr, Kr.ref, Kr.index, tr);
      if (0 === pr) return;
      rr.isVisibilitySharedWithParent = 0 !== (pr & Nt);
      const sr = 0 === (pr & Rt);
      sr !== rr.isFiltered && (rr.isFiltered = sr, sr || rr.isFullStateOnly || (rr.forEachLiveWithCtx(rr, tt), rr.has() && Lr.enqueueChangeTree(rr), rr.unreliableRecorder?.has() && Lr.enqueueUnreliable(rr)), rr.forEachChildWithCtx(rr, Bt))
    }
    const St = 1,
      Rt = 2,
      Nt = 4,
      yt = St | Rt | Nt;

    function qt(rr, Lr, tr, pr) {
      const sr = Lr[ar];
      if (sr.root !== rr.root || ! function(rr, Lr, tr) {
          const pr = Lr.refTarget;
          if (Lr.isArray) {
            const Lr = pr.items,
              sr = Lr[tr];
            if (void 0 !== sr && sr[ar] === rr) return !0;
            for (let tr = 0, pr = Lr.length; tr < pr; tr++) {
              const pr = Lr[tr];
              if (void 0 !== pr && pr[ar] === rr) return !0
            }
            return !1
          }
          const sr = Lr.getValue(tr);
          return void 0 !== sr && sr[ar] === rr
        }(rr, sr, tr)) return 0;
      sr.flags & Et && kt(sr);
      let Kr = St;
      if (sr._isSchema) {
        void 0 !== sr.encDescriptor.tags[tr] || sr.isFieldStream(tr) || (sr.isFiltered ? pr && (Kr |= Nt) : Kr |= Rt)
      } else if (sr.isFiltered) {
        if (pr && !sr.isStreamCollection) {
          const rr = sr.parent?.[ar];
          (rr?._isSchema ? rr.encDescriptor.tags[sr.parentIndex] : void 0) !== ap && (Kr |= Nt)
        }
      } else Kr |= Rt;
      return Kr
    }
    const Bt = (rr, Lr, tr) => {
      kt(Lr)
    };

    function et(rr, Lr, tr, pr) {
      if (rr.addParent(Lr, pr), !tr) return;
      const sr = tr.add(rr);
      tr !== rr.root && (rr.root = tr, Kt(rr, Lr, pr));
      const Kr = Lr?.[ar];
      if (void 0 !== Kr && void 0 !== Kr.subscribedViews && void 0 !== Lr[er] && function(rr, Lr, tr, pr) {
          const sr = rr.subscribedViews;
          if (void 0 === sr) return;
          const Kr = rr.isStreamCollection,
            Cr = Kr ? rr.ref : void 0,
            br = Kr ? void 0 : tr[ar];
          for (let kr = 0, Sr = sr.length; kr < Sr; kr++) {
            let rr = sr[kr];
            for (; 0 !== rr;) {
              const tr = rr & -rr;
              rr ^= tr;
              const Sr = 32 * kr + (31 - Math.clz32(tr)),
                Rr = pr.activeViews.get(Sr),
                Nr = Rr?.deref();
              void 0 !== Nr ? Kr ? iL(Cr, Sr, Lr) : void 0 !== br && Nr.markVisible(br) : sr[kr] &= ~tr
            }
          }
        }(Kr, pr, rr.ref, tr), sr) {
        let Lr = xt[jt];
        void 0 === Lr && (Lr = {
          parentRef: void 0,
          root: void 0
        }, xt[jt] = Lr), Lr.parentRef = rr.ref, Lr.root = tr, jt++, vt(rr, Lr, gt), jt--
      }
    }

    function Zt(rr, Lr, tr) {
      rr(Lr, tr)
    }

    function vt(rr, Lr, tr) {
      const pr = rr.refTarget;
      if (pr[er]) {
        if ("string" !== typeof pr[er]) {
          const rr = pr.items;
          if (void 0 !== rr)
            for (let pr = 0, sr = rr.length; pr < sr; pr++) {
              const sr = rr[pr];
              sr && tr(Lr, sr[ar], pr)
            } else {
              const rr = pr.$items,
                sr = pr._collectionIndexes;
              for (const pr of rr.keys()) {
                const Kr = rr.get(pr);
                Kr && tr(Lr, Kr[ar], sr?.[pr] ?? pr)
              }
            }
        }
      } else {
        const sr = rr.metadata,
          Kr = sr?.[Hr];
        if (!Kr) return;
        const Cr = rr.encDescriptor.names;
        for (let rr = 0, br = Kr.length; rr < br; rr++) {
          const sr = Kr[rr],
            br = pr[Cr[sr]];
          br && tr(Lr, br[ar], sr)
        }
      }
    }

    function wt(rr, Lr, tr) {
      Lr.root !== rr ? Lr.setRoot(rr) : rr.add(Lr)
    }
    const xt = [];
    let jt = 0;

    function gt(rr, Lr, tr) {
      if (Lr.root === rr.root) return rr.root.add(Lr), void rr.root.moveNextToParent(Lr);
      Lr.setParent(rr.parentRef, rr.root, tr)
    }

    function ct(rr, Lr, tr) {
      const pr = (3 & tr) << 3;
      return tr < 4 ? rr >>> pr & 255 : Lr >>> pr & 255
    }
    const lt = (rr, Lr, tr) => rr(Lr, tr);
    const ft = 16,
      ut = 32,
      Ht = 128,
      Et = 256,
      Yt = ft | ut;
    class Ft {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(rr) {
        this.flags = rr ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(rr) {
        this.flags = rr ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(rr) {
        this.flags = rr ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(rr) {
        this.flags = rr ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & ft)
      }
      set isPatchOnly(rr) {
        this.flags = rr ? this.flags | ft : this.flags & ~ft
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & ut)
      }
      set isFullStateOnly(rr) {
        this.flags = rr ? this.flags | ut : this.flags & ~ut
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(rr) {
        this.flags = rr ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Ht)
      }
      set needsRestage(rr) {
        this.flags = rr ? this.flags | Ht : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new QL(this.metadata?.[ur] ?? 0) : new VL), this.unreliableRecorder
      }
      isFieldUnreliable(rr) {
        const Lr = this.encDescriptor;
        return !!Lr.hasAnyUnreliable && (rr < 32 ? 0 !== (Lr.unreliableBitmask & 1 << rr) : mL.hasUnreliableAtIndex(this.metadata, rr))
      }
      isFieldFullStateOnly(rr) {
        if (this.isFullStateOnly) return !0;
        const Lr = this.encDescriptor;
        return !!Lr.hasAnyFullStateOnly && (rr < 32 ? 0 !== (Lr.fullStateOnlyBitmask & 1 << rr) : mL.hasFullStateOnlyAtIndex(this.metadata, rr))
      }
      isFieldStream(rr) {
        const Lr = this.encDescriptor;
        return !!Lr.hasAnyStream && (rr < 32 ? 0 !== (Lr.streamBitmask & 1 << rr) : mL.hasStreamAtIndex(this.metadata, rr))
      }
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        this.ref = rr, this.refTarget = Lr;
        const tr = rt(rr);
        this.encDescriptor = tr, this.metadata = tr.metadata;
        const pr = tr.isSchema;
        if (this._isSchema = pr, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, pr) {
          const rr = this.metadata?.[ur] ?? 0;
          rr > 7 && (this.ops = new Uint8Array(rr + 1))
        } else this.collDirty = new Map
      }
      _opAt(rr) {
        const Lr = this.ops;
        if (void 0 !== Lr) return Lr[rr];
        const tr = (3 & rr) << 3;
        return rr < 4 ? this.opsLow >>> tr & 255 : this.opsHigh >>> tr & 255
      }
      _opPut(rr, Lr) {
        const tr = this.ops;
        if (void 0 !== tr) return void(tr[rr] = Lr);
        const pr = (3 & rr) << 3,
          sr = ~(255 << pr);
        rr < 4 ? this.opsLow = this.opsLow & sr | Lr << pr : this.opsHigh = this.opsHigh & sr | Lr << pr
      }
      _markDirty(rr) {
        rr < 32 ? this.dirtyLow |= 1 << rr : this.dirtyHigh |= 1 << rr - 32
      }
      record(rr, Lr) {
        if (this._isSchema) {
          const tr = this._opAt(rr);
          0 === tr ? this._opPut(rr, Lr) : (tr === sr.DELETE || tr === sr.ADD && Lr === sr.DELETE_AND_ADD) && this._opPut(rr, sr.DELETE_AND_ADD), this._markDirty(rr)
        } else {
          const tr = this.collDirty,
            pr = tr.get(rr);
          let Kr;
          Kr = void 0 === pr ? Lr : pr === sr.DELETE || pr === sr.ADD && Lr === sr.DELETE_AND_ADD ? sr.DELETE_AND_ADD : pr, tr.set(rr, Kr)
        }
      }
      recordDelete(rr, Lr) {
        this._isSchema ? (this._opPut(rr, Lr), this._markDirty(rr)) : this.collDirty.set(rr, Lr)
      }
      recordRaw(rr, Lr) {
        this._isSchema ? (this._opPut(rr, Lr), this._markDirty(rr)) : this.collDirty.set(rr, Lr)
      }
      recordPure(rr) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, rr])
      }
      operationAt(rr) {
        if (this._isSchema) {
          const Lr = this._opAt(rr);
          return 0 === Lr ? void 0 : Lr
        }
        return this.collDirty.get(rr)
      }
      setOperationAt(rr, Lr) {
        if (this._isSchema) this._opPut(rr, Lr);
        else {
          const tr = this.collDirty;
          tr.has(rr) && tr.set(rr, Lr)
        }
      }
      forEach(rr) {
        this.forEachWithCtx(rr, lt)
      }
      forEachWithCtx(rr, Lr) {
        if (this._isSchema) {
          let tr = this.dirtyLow,
            pr = this.dirtyHigh;
          const sr = this.ops;
          if (void 0 !== sr) {
            for (; 0 !== tr;) {
              const pr = tr & -tr,
                Kr = 31 - Math.clz32(pr);
              tr ^= pr, Lr(rr, Kr, sr[Kr])
            }
            for (; 0 !== pr;) {
              const tr = pr & -pr,
                Kr = 31 - Math.clz32(tr) + 32;
              pr ^= tr, Lr(rr, Kr, sr[Kr])
            }
          } else {
            const pr = this.opsLow,
              sr = this.opsHigh;
            for (; 0 !== tr;) {
              const Kr = tr & -tr,
                Cr = 31 - Math.clz32(Kr);
              tr ^= Kr, Lr(rr, Cr, ct(pr, sr, Cr))
            }
          }
          return
        }
        const tr = this.collDirty,
          pr = this.collPureOps;
        if (void 0 !== pr && pr.length > 0) {
          let sr = 0,
            Kr = 0;
          for (const [Cr, br] of tr) {
            for (; sr < pr.length && pr[sr][0] <= Kr;) {
              const tr = pr[sr++][1];
              Lr(rr, -tr, tr)
            }
            Lr(rr, Cr, br), Kr++
          }
          for (; sr < pr.length;) {
            const tr = pr[sr++][1];
            Lr(rr, -tr, tr)
          }
        } else
          for (const [sr, Kr] of tr) Lr(rr, sr, Kr)
      }
      size() {
        return this._isSchema ? zL(this.dirtyLow) + zL(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(rr, Lr) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const tr = this.collDirty,
          pr = new Map,
          Kr = !this.paused && !this.isFullStateOnly;
        if (rr > 0)
          for (const [sr, Cr] of tr) sr < rr && pr.set(sr, Cr);
        if (Kr)
          for (let Cr = 0; Cr < Lr; Cr++) pr.set(rr + Cr, sr.ADD);
        for (const [sr, Cr] of tr) sr >= rr && pr.set(sr + Lr, Cr);
        this.collDirty = pr, Kr && this.root?.enqueueChangeTree(this)
      }
      removeAt(rr, Lr) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const tr = this.collDirty,
          pr = rr + Lr;
        let sr = !1;
        for (const Cr of tr.keys())
          if (Cr >= pr) {
            sr = !0;
            break
          } if (!sr) {
          for (let Lr = rr; Lr < pr; Lr++) tr.delete(Lr);
          return
        }
        const Kr = new Map;
        for (const [Cr, br] of tr) Cr < rr ? Kr.set(Cr, br) : Cr >= pr && Kr.set(Cr - Lr, br);
        this.collDirty = Kr
      }
      unshift(rr) {
        this.insertAt(0, rr)
      }
      setRoot(rr) {
        ! function(rr, Lr) {
          rr.root = Lr;
          const tr = Lr.add(rr);
          Kt(rr, rr.parent, rr.parentIndex), tr && vt(rr, Lr, wt)
        }(this, rr)
      }
      setParent(rr, Lr, tr) {
        et(this, rr, Lr, tr)
      }
      forEachChild(rr) {
        vt(this, rr, Zt)
      }
      forEachChildWithCtx(rr, Lr) {
        vt(this, rr, Lr)
      }
      forEachLive(rr) {
        st(this, rr, pt)
      }
      forEachLiveWithCtx(rr, Lr) {
        st(this, rr, Lr)
      }
      operation(rr) {
        this.paused || this.isFullStateOnly || (this.recordPure(rr), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(rr, Lr, tr) {
        if (!this.paused && !this.isFieldFullStateOnly(rr)) {
          if (this.isFieldUnreliable(rr) && !this.isNew) {
            const pr = this.ensureUnreliableRecorder();
            return tr ? pr.recordRaw(rr, Lr) : pr.record(rr, Lr), void this.root?.enqueueUnreliable(this)
          }
          tr ? this.recordRaw(rr, Lr) : this.record(rr, Lr), this.root?.enqueueChangeTree(this)
        }
      }
      change(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr.ADD;
        this._routeAndRecord(rr, Lr, !1)
      }
      indexedOperation(rr, Lr) {
        this._routeAndRecord(rr, Lr, !0)
      }
      getChange(rr) {
        return this.operationAt(rr)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(rr) {
        const Lr = this.paused;
        this.paused = !0;
        try {
          return rr()
        } finally {
          this.paused = Lr
        }
      }
      markDirty(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr.ADD;
        const tr = this.paused;
        this.paused = !1;
        try {
          this.change(rr, Lr)
        } finally {
          this.paused = tr
        }
      }
      getValue(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[yr](rr, Lr)
      }
      delete(rr, Lr) {
        if (void 0 === rr) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${rr}'`)
          } catch (bs) {
            console.warn(bs)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(rr)) return this.getValue(rr);
        const tr = this.isFieldUnreliable(rr) && !this.isNew;
        tr ? this.ensureUnreliableRecorder().recordDelete(rr, Lr ?? sr.DELETE) : this.recordDelete(rr, Lr ?? sr.DELETE);
        const pr = this.getValue(rr);
        return pr && pr[ar] && this.root?.remove(pr[ar]), tr ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), pr
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[vr]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[vr]?.()
      }
      discard() {
        this._isSchema || this.refTarget[vr]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const rr = rr => {
          if (rr < 0) return;
          const Lr = this.getValue(rr);
          Lr && Lr[ar] && Lr[ar].discardAll()
        };
        this.forEach(rr), this.unreliableRecorder?.forEach(rr), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(rr, Lr) {
        ! function(rr, Lr, tr) {
          if (rr.parentRef) {
            if (rr.parentRef[ar] === Lr[ar]) return void(rr._parentIndex = tr);
            if (Lt(rr, ((rr, tr) => rr[ar] === Lr[ar]))) return void(rr._parentIndex = tr)
          }
          void 0 === rr.parentRef ? (rr.parentRef = Lr, rr._parentIndex = tr) : (rr.extraParents = {
            ref: rr.parentRef,
            index: rr._parentIndex,
            next: rr.extraParents
          }, rr.parentRef = Lr, rr._parentIndex = tr)
        }(this, rr, Lr)
      }
      setParentIndex(rr, Lr) {
        ! function(rr, Lr, tr) {
          if (void 0 !== rr.extraParents)
            if (rr.parentRef[ar] !== Lr[ar]) {
              for (let pr = rr.extraParents; void 0 !== pr; pr = pr.next)
                if (pr.ref[ar] === Lr[ar]) return void(pr.index = tr)
            } else rr._parentIndex = tr;
          else rr._parentIndex = tr
        }(this, rr, Lr)
      }
      removeParent() {
        return function(rr, Lr) {
          if (rr.parentRef && rr.parentRef[ar] === Lr[ar]) return rr.extraParents ? (rr.parentRef = rr.extraParents.ref, rr._parentIndex = rr.extraParents.index, rr.extraParents = rr.extraParents.next) : (rr.parentRef = void 0, rr._parentIndex = void 0), !0;
          let tr = rr.extraParents,
            pr = null;
          for (; tr;) {
            if (tr.ref[ar] === Lr[ar]) return pr ? pr.next = tr.next : rr.extraParents = tr.next, !0;
            pr = tr, tr = tr.next
          }
          return void 0 === rr.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(rr) {
        return function(rr, Lr) {
          if (void 0 !== rr.parentRef && Lr(rr.parentRef, rr._parentIndex)) return {
            ref: rr.parentRef,
            index: rr._parentIndex
          };
          for (let tr = rr.extraParents; void 0 !== tr; tr = tr.next)
            if (Lr(tr.ref, tr.index)) return {
              ref: tr.ref,
              index: tr.index
            }
        }(this, rr)
      }
      hasParent(rr) {
        return Lt(this, rr)
      }
      indexInParent(rr) {
        return function(rr, Lr) {
          if (rr.parentRef && rr.parentRef[ar] === Lr[ar]) return rr._parentIndex;
          for (let tr = rr.extraParents; void 0 !== tr; tr = tr.next)
            if (tr.ref[ar] === Lr[ar]) return tr.index
        }(this, rr)
      }
      getAllParents() {
        return function(rr) {
          const Lr = [];
          rr.parentRef && Lr.push({
            ref: rr.parentRef,
            index: rr._parentIndex
          });
          let tr = rr.extraParents;
          for (; tr;) Lr.push({
            ref: tr.ref,
            index: tr.index
          }), tr = tr.next;
          return Lr
        }(this)
      }
    }
    class it {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(rr) {
        this.ref = rr
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(rr) {
        return rr()
      }
      markDirty() {}
      forEachChild(rr) {
        const Lr = this.ref;
        if (Lr[er]) {
          if ("string" !== typeof Lr[er])
            for (const [tr, pr] of Lr.entries()) pr && rr(pr[ar], Lr._collectionIndexes?.[tr] ?? tr);
          return
        }
        const tr = Lr.constructor,
          pr = tr?.[Symbol.metadata];
        if (!pr) return;
        const sr = pr[Hr] ?? [];
        for (let Kr = 0; Kr < sr.length; Kr++) {
          const tr = sr[Kr],
            Cr = Lr[pr[tr].name];
          Cr && rr(Cr[ar], tr)
        }
      }
      forEachChildWithCtx(rr, Lr) {
        this.forEachChild(((tr, pr) => Lr(rr, tr, pr)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function nt(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
      var tr;
      Object.defineProperty(rr, ar, {
        value: (tr = Lr, new it(tr)),
        enumerable: !1,
        writable: !0
      })
    }

    function Dt(rr, Lr, tr, pr, Kr, Cr, kr) {
      void 0 !== kr ? kr(Lr, pr, Cr) : "string" === typeof tr ? LL[tr]?.(Lr, pr, Cr) : null != tr[Symbol.metadata] ? (LL.number(Lr, pr[br], Cr), (Kr & sr.ADD) === sr.ADD && rr.tryEncodeTypeId(Lr, tr, pr.constructor, Cr)) : LL.number(Lr, pr[br], Cr)
    }
    const Tt = function(rr, Lr, tr, pr, Kr, Cr, br, kr) {
        if (Lr[Cr.offset++] = 255 & (pr | Kr), Kr === sr.DELETE) return;
        const Sr = tr.encDescriptor,
          Rr = tr.ref,
          Nr = Rr[jr][pr] ?? Rr[Sr.names[pr]];
        Dt(rr, Lr, Sr.types[pr], Nr, Kr, Cr, Sr.encoders[pr])
      },
      Jt = function(rr, Lr, tr, pr, Kr, Cr) {
        if (Lr[Cr.offset++] = 255 & Kr, LL.number(Lr, pr, Cr), Kr === sr.DELETE) return;
        const br = tr.ref;
        if ((Kr & sr.ADD) === sr.ADD) {
          const rr = br.$indexes.get(pr);
          LL.string(Lr, rr, Cr)
        }
        Dt(rr, Lr, br[er], br[yr](pr), Kr, Cr)
      },
      Wt = function(rr, Lr, tr, pr, Kr, Cr) {
        if (Lr[Cr.offset++] = 255 & Kr, LL.number(Lr, pr, Cr), Kr === sr.DELETE) return;
        const br = tr.ref;
        Dt(rr, Lr, br[er], br[yr](pr), Kr, Cr)
      },
      Pt = function(rr, Lr, tr, pr, Kr, Cr) {
        const br = tr.ref;
        (Kr & sr.ADD) === sr.ADD && "function" === typeof br.set ? Jt(rr, Lr, tr, pr, Kr, Cr) : Wt(rr, Lr, tr, pr, Kr, Cr)
      },
      ot = function(rr, Lr, tr, pr, Kr, Cr, kr, Sr) {
        const Rr = tr.refTarget,
          Nr = Rr[er],
          qr = "string" !== typeof Nr;
        let Br;
        if (Sr && tr.isFiltered && qr) {
          const rr = Rr.tmpItems[pr];
          if (!rr) return;
          if (Br = rr[br], Kr === sr.DELETE) Kr = sr.DELETE_BY_REFID;
          else if ((Kr & sr.ADD) === sr.ADD) Kr = sr.ADD_BY_REFID;
          else if ((Kr & sr.MOVE) === sr.MOVE) return
        } else if (Kr === sr.DELETE && qr) {
          const rr = Rr.tmpItems[pr];
          if (!rr) return;
          Br = rr[br], Kr = sr.DELETE_BY_REFID
        } else Br = pr;
        if (Lr[Cr.offset++] = 255 & Kr, LL.number(Lr, Br, Cr), Kr === sr.DELETE || Kr === sr.DELETE_BY_REFID) return;
        Dt(rr, Lr, Nr, Rr[yr](pr, kr), Kr, Cr)
      };

    function Ot(rr, Lr, tr, pr, Kr, Cr, kr) {
      const Sr = rr.resyncVisited;
      let Rr = Sr.get(rr.currentRefId);
      if (void 0 === Rr && Sr.set(rr.currentRefId, Rr = new Set), Rr.add(pr), void 0 !== Kr && tr === sr.ADD && Kr !== Cr) {
        const tr = Kr[br];
        void 0 !== tr && (rr.root.removeRef(tr), kr?.push({
          ref: Lr,
          refId: rr.currentRefId,
          op: sr.DELETE,
          dynamicIndex: pr,
          value: void 0,
          previousValue: Kr
        }))
      }
    }

    function At(rr, Lr, tr, pr) {
      const sr = Lr[br];
      if (void 0 === sr || tr.has(sr)) return;
      tr.add(sr);
      const Kr = Lr.constructor[Symbol.metadata],
        Cr = Kr?.[Hr];
      if (void 0 === Cr) return;
      const kr = Kr[ir];
      for (let br = 0; br < Cr.length; br++) {
        const sr = Cr[br];
        if (void 0 !== kr && kr.includes(sr)) continue;
        const Sr = Kr[sr],
          Rr = Lr[Sr.name];
        Rr && (Fp.is(Sr.type) ? At(rr, Rr, tr, pr) : dt(rr, Rr, tr, pr))
      }
    }

    function dt(rr, Lr, tr, pr) {
      const Kr = Lr[Zr] ?? Lr,
        Cr = Kr[br];
      if (void 0 === Cr || tr.has(Cr)) return;
      tr.add(Cr);
      const kr = rr.resyncVisited.get(Cr);
      if (void 0 === kr) return;
      const Sr = rr.root;
      Kr[Br](kr, ((rr, tr) => {
        pr?.push({
          ref: Lr,
          refId: Cr,
          op: sr.DELETE,
          dynamicIndex: tr,
          value: void 0,
          previousValue: rr
        });
        const Kr = rr?.[br];
        void 0 !== Kr && Sr.removeRef(Kr)
      }), (Lr => {
        Fp.isSchema(Lr) && At(rr, Lr, tr, pr)
      }))
    }
    const It = 1,
      Xt = 2,
      Mt = 3,
      ht = 4,
      mt = 5;

    function Gt(rr, Lr, tr, pr, Kr, Cr, kr, Sr, Rr) {
      const Nr = rr.root;
      let yr;
      if ((Lr & sr.DELETE) === sr.DELETE) {
        const rr = Kr?.[br];
        void 0 !== rr && Nr.removeRef(rr), Lr !== sr.DELETE_AND_ADD && tr[qr](pr), yr = void 0
      }
      if (Lr === sr.DELETE);
      else if ("string" === typeof Cr) yr = wL[Cr](kr, Sr);
      else if (JL(Cr)) yr = function(rr, Lr, tr) {
        return PL(rr, (0, wL[rr.wire])(Lr, tr))
      }(Cr.quantized, kr, Sr);
      else if (Fp.is(Cr)) {
        const tr = wL.number(kr, Sr);
        if (yr = Nr.refs.get(tr), (Lr & sr.ADD) === sr.ADD) {
          const pr = rr.getInstanceType(kr, Sr, Cr);
          yr || (yr = rr.createInstanceOfType(pr)), Nr.addRef(tr, yr, yr !== Kr || Lr === sr.DELETE_AND_ADD && yr === Kr)
        }
      } else {
        const tr = (Br = Object.keys(Cr)[0], xL[Br]),
          pr = wL.number(kr, Sr);
        null !== rr.resyncVisited && function(rr, Lr) {
          const tr = rr.resyncVisited;
          tr.has(Lr) || tr.set(Lr, new Set)
        }(rr, pr);
        const qr = Nr.refs.has(pr) ? Kr || Nr.refs.get(pr) : tr.constructor.initializeForDecoder();
        if (yr = qr.clone(!0), yr[er] = Object.values(Cr)[0], Kr) {
          let rr = Kr[br];
          if (void 0 !== rr && pr !== rr) {
            (Lr & sr.DELETE) !== sr.DELETE && Nr.removeRef(rr);
            const tr = Kr.entries();
            let pr;
            for (;
              (pr = tr.next()) && !pr.done;) {
              const [Lr, tr] = pr.value;
              "object" === typeof tr && (rr = tr[br]), Rr?.push({
                ref: Kr,
                refId: rr,
                op: sr.DELETE,
                field: Lr,
                value: void 0,
                previousValue: tr
              })
            }
          }
        }
        Nr.addRef(pr, yr, qr !== Kr || Lr === sr.DELETE_AND_ADD && qr === Kr)
      }
      var Br;
      return yr
    }
    const Qt = function(rr, Lr, tr, pr, sr) {
        const Kr = Lr[tr.offset++],
          Cr = pr.constructor[Symbol.metadata],
          br = Kr >> 6 << 6,
          kr = Kr % (br || 255),
          Sr = Cr[kr];
        if (void 0 === Sr) return console.warn("@colyseus/schema: field not defined at", {
          index: kr,
          ref: pr.constructor.name,
          metadata: Cr
        }), -1;
        const Rr = !0 === Sr.deprecated,
          Nr = Rr ? void 0 : pr[yr](kr),
          qr = Gt(rr, br, pr, kr, Nr, Sr.type, Lr, tr, sr);
        Rr || (null !== qr && void 0 !== qr && (pr[Sr.name] = qr), Nr !== qr && sr?.push({
          ref: pr,
          refId: rr.currentRefId,
          op: br,
          field: Sr.name,
          value: qr,
          previousValue: Nr
        }))
      },
      Vt = function(rr, Lr, tr, pr, Kr) {
        const Cr = pr[Zr] ?? pr,
          br = Lr[tr.offset++];
        if (br === sr.CLEAR) return rr.removeChildRefs(Cr, Kr), void Cr.clear();
        const kr = wL.number(Lr, tr),
          Sr = Cr[er],
          Rr = Cr.constructor.COLLECTION_KIND;
        let Nr;
        (br & sr.ADD) === sr.ADD ? Rr === It ? (Nr = wL.string(Lr, tr), Cr.setIndex(kr, Nr)) : Nr = kr : Nr = Cr.getIndex(kr);
        const qr = Cr[yr](kr),
          Br = Gt(rr, br, pr, kr, qr, Sr, Lr, tr, Kr);
        if (null !== rr.resyncVisited && Ot(rr, pr, br, Nr, qr, Br, Kr), null !== Br && void 0 !== Br) switch (Rr) {
          case It:
            Cr.$items.set(Nr, Br);
            break;
          case Xt:
            Cr.$setAt(kr, Br, null !== rr.resyncVisited && br === sr.ADD ? sr.REPLACE : br);
            break;
          case Mt:
          case ht:
          case mt:
            Cr.$items.has(kr) || (Cr.$items.set(kr, Br), "number" === typeof Cr.$refId && kr >= Cr.$refId && (Cr.$refId = kr + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Cr.constructor?.name} \u2014 item at index ${kr} was not stored.`)
        }
        qr !== Br && Kr?.push({
          ref: pr,
          refId: rr.currentRefId,
          op: br,
          dynamicIndex: Nr,
          value: Br,
          previousValue: qr
        })
      },
      zt = function(rr, Lr, tr, pr, Kr) {
        const Cr = pr[Zr] ?? pr;
        let br, kr = Lr[tr.offset++];
        if (kr === sr.CLEAR) return rr.removeChildRefs(Cr, Kr), void Cr.clear();
        if (kr === sr.REVERSE) return void Cr.items.reverse();
        if (kr === sr.DELETE_BY_REFID) {
          const kr = wL.number(Lr, tr),
            Sr = rr.root.refs.get(kr);
          if (void 0 === Sr) return;
          if (rr.root.removeRef(kr), br = Cr.findIndex((rr => rr === Sr)), -1 === br) return;
          return Cr[qr](br), void Kr?.push({
            ref: pr,
            refId: rr.currentRefId,
            op: sr.DELETE,
            dynamicIndex: br,
            value: void 0,
            previousValue: Sr
          })
        }
        if (kr === sr.ADD_BY_REFID) {
          const pr = wL.number(Lr, tr),
            sr = rr.root.refs.get(pr);
          sr && (br = Cr.findIndex((rr => rr === sr))), -1 !== br && void 0 !== br || (br = Cr.length)
        } else br = wL.number(Lr, tr);
        const Sr = Cr[er];
        let Rr = br;
        const Nr = Cr.items[br],
          yr = Gt(rr, kr, pr, br, Nr, Sr, Lr, tr, Kr);
        null !== rr.resyncVisited && Ot(rr, pr, kr, br, Nr, yr, Kr), null !== yr && void 0 !== yr && yr !== Nr && Cr.$setAt(br, yr, null !== rr.resyncVisited && kr === sr.ADD ? sr.REPLACE : kr), Nr !== yr && Kr?.push({
          ref: pr,
          refId: rr.currentRefId,
          op: kr,
          dynamicIndex: Rr,
          value: yr,
          previousValue: Nr
        })
      };
    class Ut extends Error {}

    function rp(rr, Lr, tr, pr) {
      if (!(rr instanceof Lr)) throw new Ut(`a '${Lr.name}' was expected, but '${rr&&rr.constructor.name}' was provided in ${tr.constructor.name}#${pr}`)
    }
    const Lp = (rr, Lr) => {
        const tr = rr.toString(),
          pr = Lr.toString();
        return tr < pr ? -1 : tr > pr ? 1 : 0
      },
      tp = {
        get: (rr, Lr) => "symbol" === typeof Lr || isNaN(Lr) ? Reflect.get(rr, Lr) : rr.items[Lr],
        set: (rr, Lr, tr) => {
          if ("symbol" !== typeof Lr && !isNaN(Lr)) {
            if (void 0 === tr || null === tr) rr.$deleteAt(Lr);
            else {
              let pr;
              if (tr[ar]) {
                rp(tr, rr[er], rr, Lr);
                const Kr = rr.items[Lr];
                rr.isMovingItems ? (pr = rr.$wireIndex(Number(Lr)), void 0 !== Kr ? tr[ar].isNew ? rr[ar].indexedOperation(pr, sr.MOVE_AND_ADD) : (rr[ar].getChange(pr) & sr.DELETE) === sr.DELETE ? rr[ar].indexedOperation(pr, sr.DELETE_AND_MOVE) : rr[ar].indexedOperation(pr, sr.MOVE) : tr[ar].isNew && rr[ar].indexedOperation(pr, sr.ADD), tr[ar].setParent(rr, rr[ar].root, pr)) : pr = rr.$changeAt(Number(Lr), tr), void 0 !== Kr && Kr[ar].root?.remove(Kr[ar])
              } else pr = rr.$changeAt(Number(Lr), tr);
              rr.items[Lr] = tr, void 0 !== pr && (rr.tmpItems[pr] = tr)
            }
            return !0
          }
          return Reflect.set(rr, Lr, tr)
        },
        deleteProperty: (rr, Lr) => ("number" === typeof Lr ? rr.$deleteAt(Lr) : delete rr[Lr], !0),
        has: (rr, Lr) => "symbol" === typeof Lr || isNaN(Number(Lr)) ? Reflect.has(rr, Lr) : Reflect.has(rr.items, Lr)
      };
    class pp {
      [ar];
      [br];
      [Zr];
      [er];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Sr] = ot;
      static[Rr] = zt;
      static COLLECTION_KIND = Xt;
      static[Nr](rr, Lr, tr) {
        if (!tr) return !0;
        const pr = rr[Zr] ?? rr;
        return "string" === typeof pr[er] || tr.isChangeTreeVisible(pr.tmpItems[Lr]?.[ar])
      }
      static is(rr) {
        return Array.isArray(rr) || void 0 !== rr.array
      }
      static from(rr) {
        return new pp(...Array.from(rr))
      }
      constructor() {
        this[er] = void 0, this[Zr] = this;
        const rr = new Proxy(this, tp);
        return Object.defineProperty(this, ar, {
          value: new Ft(rr, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), rr
      }
      static initializeForDecoder() {
        const rr = Object.create(pp.prototype);
        rr.items = [], rr.isMovingItems = !1, rr._needsCompaction = !1, rr[er] = void 0, rr[Zr] = rr;
        const Lr = new Proxy(rr, tp);
        return nt(rr, Lr), Lr
      }
      set length(rr) {
        0 === rr ? this.clear() : rr < this.items.length ? this.splice(rr, this.length - rr) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[ar].pause()
      }
      resumeTracking() {
        this[ar].resume()
      }
      untracked(rr) {
        return this[ar].untracked(rr)
      }
      get isTrackingPaused() {
        return this[ar].paused
      }
      push() {
        const rr = this[Zr],
          Lr = rr.items,
          tr = rr.tmpItems,
          pr = rr[ar],
          Kr = rr[er];
        let Cr = tr.length;
        for (let br = 0, kr = arguments.length; br < kr; br++, Cr++) {
          const kr = br < 0 || arguments.length <= br ? void 0 : arguments[br];
          if (void 0 === kr || null === kr) return;
          "object" === typeof kr && Kr && rp(kr, Kr, rr, br), pr.indexedOperation(Cr, sr.ADD), Lr.push(kr), tr.push(kr), kr[ar]?.setParent(this, pr.root, Cr)
        }
        return Cr
      }
      pop() {
        const rr = this[Zr],
          Lr = rr.tmpItems,
          tr = rr.deletedIndexes;
        let pr = -1;
        for (let Kr = Lr.length - 1; Kr >= 0; Kr--)
          if (!0 !== tr[Kr]) {
            pr = Kr;
            break
          } if (pr < 0) return;
        const sr = rr.$isUnsentAdd(pr);
        return rr[ar].delete(pr), sr ? rr.$cancelAdd(pr) : tr[pr] = !0, rr.items.pop()
      }
      at(rr) {
        return rr < 0 && (rr += this.length), this.items[rr]
      }
      $wireIndex(rr) {
        const Lr = this.deletedIndexes;
        if (0 === Lr.length) return rr;
        const tr = this.tmpItems;
        let pr = 0;
        for (let sr = 0; sr < tr.length; sr++)
          if (!0 !== Lr[sr]) {
            if (pr === rr) return sr;
            pr++
          } return tr.length + (rr - pr)
      }
      $isUnsentAdd(rr) {
        const Lr = this[ar];
        return 0 === (576 & Lr.flags) && !Lr.paused && "string" !== typeof this[er] && Lr.operationAt(rr) === sr.ADD
      }
      $cancelAdd(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const tr = this[ar],
          pr = this.tmpItems[rr];
        this.tmpItems.splice(rr, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(rr, 1), tr.removeAt(rr, 1);
        const sr = pr?.[ar];
        void 0 !== sr && void 0 === sr.root && sr.removeParent(this), Lr && this.$reindexChildren(rr)
      }
      $reindexChildren(rr, Lr) {
        if (!this[ar].hasFilteredFields) return;
        if ("string" === typeof this[er]) return;
        const tr = this.tmpItems,
          pr = tr.length;
        if (void 0 !== Lr)
          for (; rr < pr && tr[rr] === Lr[rr];) rr++;
        for (let sr = rr; sr < pr; sr++) tr[sr]?.[ar]?.setParentIndex(this, sr)
      }
      $changeAt(rr, Lr) {
        if (void 0 === Lr || null === Lr) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[rr] === Lr) return;
        const tr = void 0 !== this.items[rr] ? "object" === typeof Lr ? sr.DELETE_AND_ADD : sr.REPLACE : sr.ADD,
          pr = this.$wireIndex(rr),
          Kr = this[ar];
        return Kr.change(pr, tr), Lr[ar]?.setParent(this, Kr.root, pr), pr
      }
      $deleteAt(rr, Lr) {
        this[ar].delete(this.$wireIndex(rr), Lr)
      }
      $setAt(rr, Lr, tr) {
        tr === sr.ADD && void 0 !== this.items[rr] ? this.items.splice(rr, 0, Lr) : tr === sr.DELETE_AND_MOVE ? (this.items.splice(rr, 1), this.items[rr] = Lr) : (rr > this.items.length && (this._needsCompaction = !0), this.items[rr] = Lr)
      }
      clear() {
        const rr = this[Zr];
        if (0 === rr.items.length) return;
        const Lr = rr[ar];
        Lr.forEachChild(((rr, tr) => {
          Lr.root?.remove(rr)
        })), Lr.discard(), Lr.operation(sr.CLEAR), rr.items.length = 0, rr.tmpItems.length = 0
      } [wr]() {
        const rr = this[Zr] ?? this,
          Lr = rr[ar];
        if (Lr.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const tr = rr.items;
        for (let pr = 0; pr < tr.length; pr++) tr[pr]?.[wr]?.();
        rr.items.length = 0, rr.tmpItems.length = 0, rr.deletedIndexes.length = 0, Lr.recycle(), rr[br] = void 0
      }
      concat() {
        return new pp(...this.items.concat(...arguments))
      }
      join(rr) {
        return this.items.join(rr)
      }
      reverse() {
        const rr = this[Zr],
          Lr = rr[ar];
        if (Lr.has() || rr.deletedIndexes.length > 0) {
          const Lr = rr.items.slice().reverse();
          return this.clear(), this.push(...Lr), this
        }
        return Lr.operation(sr.REVERSE), rr.items.reverse(), rr.tmpItems.reverse(), rr.$reindexChildren(0), this
      }
      shift() {
        const rr = this[Zr],
          Lr = rr.items;
        if (0 === Lr.length) return;
        const tr = rr[ar],
          pr = rr.deletedIndexes;
        let Kr = 0;
        for (; !0 === pr[Kr];) Kr++;
        const Cr = rr.$isUnsentAdd(Kr);
        return tr.delete(Kr, sr.DELETE), Cr ? rr.$cancelAdd(Kr) : pr[Kr] = !0, Lr.shift()
      }
      slice(rr, Lr) {
        const tr = new pp;
        return tr.push(...this.items.slice(rr, Lr)), tr
      }
      sort() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lp;
        const Lr = this[Zr];
        Lr.isMovingItems = !0;
        const tr = Lr[ar];
        return Lr.items.sort(rr).forEach(((rr, Lr) => tr.change(Lr, sr.REPLACE))), Lr.tmpItems.sort(rr), Lr.$reindexChildren(0), Lr.isMovingItems = !1, this
      }
      splice(rr, Lr) {
        const tr = this[Zr],
          pr = tr[ar],
          Kr = tr.items,
          Cr = tr.tmpItems,
          br = tr.deletedIndexes,
          kr = Kr.length,
          Sr = Cr.length;
        for (var Rr = arguments.length, Nr = new Array(Rr > 2 ? Rr - 2 : 0), yr = 2; yr < Rr; yr++) Nr[yr - 2] = arguments[yr];
        const qr = Nr.length,
          Br = [];
        for (let sr = 0; sr < Sr; sr++) !0 !== br[sr] && Br.push(sr);
        let er;
        if (kr > rr) {
          void 0 === Lr && (Lr = kr - rr);
          for (let Kr = rr; Kr < rr + Lr; Kr++) {
            const rr = Br[Kr],
              Lr = tr.$isUnsentAdd(rr);
            pr.delete(rr, sr.DELETE), Lr ? (er ??= []).push(rr) : br[rr] = !0
          }
        } else Lr = 0;
        if (qr > 0) {
          const Kr = Br[rr] ?? kr,
            Sr = Math.min(qr, Lr);
          for (let rr = 0; rr < Sr; rr++) {
            const Lr = Kr + rr;
            let tr;
            const kr = void 0 !== er ? er.indexOf(Lr) : -1; - 1 !== kr ? (er.splice(kr, 1), tr = sr.ADD) : tr = br[Lr] ? sr.DELETE_AND_ADD : sr.ADD, pr.indexedOperation(Lr, tr), Cr[Lr] = Nr[rr], br[Lr] = !1, Nr[rr][ar]?.setParent(this, pr.root, Lr)
          }
          const Rr = qr - Sr;
          if (Rr > 0) {
            const rr = Kr + Sr;
            pr.insertAt(rr, Rr);
            for (let Lr = 0; Lr < Rr; Lr++) Nr[Sr + Lr][ar]?.setParent(this, pr.root, rr + Lr);
            br.length > 0 && br.splice(rr, 0, ...new Array(Rr).fill(!1)), Cr.splice(rr, 0, ...Nr.slice(Sr)), tr.$reindexChildren(rr + Rr)
          }
        }
        if (void 0 !== er && er.length > 0) {
          for (let rr = er.length - 1; rr >= 0; rr--) tr.$cancelAdd(er[rr], !1);
          tr.$reindexChildren(er[0])
        }
        return pr.root?.enqueueChangeTree(pr), Kr.splice(rr, Lr, ...Nr)
      }
      unshift() {
        const rr = this[Zr],
          Lr = rr[ar];
        Lr.unshift(arguments.length);
        for (let pr = 0; pr < arguments.length; pr++)(pr < 0 || arguments.length <= pr ? void 0 : arguments[pr])?.[ar]?.setParent(this, Lr.root, pr);
        const tr = rr.deletedIndexes;
        return tr.length > 0 && tr.unshift(...new Array(arguments.length).fill(!1)), rr.tmpItems.unshift(...arguments), rr.$reindexChildren(arguments.length), rr.items.unshift(...arguments)
      }
      indexOf(rr, Lr) {
        return this.items.indexOf(rr, Lr)
      }
      lastIndexOf(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(rr, Lr)
      }
      every(rr, Lr) {
        return this.items.every(rr, Lr)
      }
      some(rr, Lr) {
        return this.items.some(rr, Lr)
      }
      forEach(rr, Lr) {
        return this.items.forEach(rr, Lr)
      }
      map(rr, Lr) {
        return this.items.map(rr, Lr)
      }
      filter(rr, Lr) {
        return this.items.filter(rr, Lr)
      }
      reduce(rr, Lr) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(rr, Lr) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(rr, Lr) {
        return this.items.find(rr, Lr)
      }
      findIndex(rr, Lr) {
        return this.items.findIndex(rr, Lr)
      }
      fill(rr, Lr, tr) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(rr, Lr, tr) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return pp
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(rr, Lr) {
        return this.items.includes(rr, Lr)
      }
      flatMap(rr, Lr) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(rr) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(rr, Lr) {
        const tr = this.items.slice();
        return rr < 0 && (rr += this.length), tr[rr] = Lr, new pp(...tr)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(rr) {
        return this.items.slice().sort(rr)
      }
      toSpliced(rr, Lr) {
        for (var tr = arguments.length, pr = new Array(tr > 2 ? tr - 2 : 0), sr = 2; sr < tr; sr++) pr[sr - 2] = arguments[sr];
        const Kr = this.items.slice();
        return Kr.splice.apply(Kr, arguments), Kr
      }
      shuffle() {
        return this.move((rr => {
          let Lr = this.items.length;
          for (; 0 != Lr;) {
            let rr = Math.floor(Math.random() * Lr);
            Lr--, [this[Lr], this[rr]] = [this[rr], this[Lr]]
          }
        }))
      }
      move(rr) {
        return this.isMovingItems = !0, rr(this), this.isMovingItems = !1, this
      } [yr](rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this[Zr] ?? this;
        return Lr || tr.deletedIndexes[rr] ? tr.items[rr] : tr.tmpItems[rr] || tr.items[rr]
      } [qr](rr) {
        const Lr = this[Zr] ?? this;
        Lr.items[rr] = void 0, Lr._needsCompaction = !0
      } [vr]() {
        const rr = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, rr), this.deletedIndexes.length = 0)
      } [xr]() {
        const rr = this[Zr] ?? this;
        rr._needsCompaction && (rr._needsCompaction = !1, rr.items = rr.items.filter((rr => void 0 !== rr)))
      } [Br](rr, Lr, tr) {
        const pr = this[Zr] ?? this,
          sr = pr.items;
        let Kr = !1;
        for (let Cr = 0; Cr < sr.length; Cr++) {
          const br = sr[Cr];
          rr.has(Cr) ? tr(br) : (Kr = !0, Lr(br, Cr), pr[qr](Cr))
        }
        Kr && pr[xr]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((rr => "function" === typeof rr.toJSON ? rr.toJSON() : rr))
      }
      clone(rr) {
        let Lr;
        return rr ? (Lr = new pp, Lr.push(...this.items)) : Lr = new pp(...this.map((rr => rr[ar] ? rr.clone() : rr))), Lr
      }
    }
    gL("array", {
      constructor: pp
    });
    class sp {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(rr) {
        const Lr = this.indexByKey[rr];
        return void 0 === Lr ? void 0 : Lr
      }
      assign(rr) {
        const Lr = this.nextIndex++;
        return this.indexByKey[rr] = Lr, this.keyByIndex.set(Lr, rr), Lr
      }
      snapshot(rr, Lr) {
        (this.snapshots ??= new Map).set(rr, Lr)
      }
      forgetSnapshot(rr) {
        this.snapshots?.delete(rr)
      }
      snapshotAt(rr) {
        return this.snapshots?.get(rr)
      }
      setIndex(rr, Lr) {
        this.keyByIndex.set(rr, Lr), this.indexByKey[Lr] = rr
      }
      keyOf(rr) {
        return this.keyByIndex.get(rr)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [rr] of this.snapshots) {
            const Lr = this.keyByIndex.get(rr);
            void 0 !== Lr && (delete this.indexByKey[Lr], this.keyByIndex.delete(rr))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Kp {
      [ar];
      [br];
      childType;
      [er];
      $items = new Map;
      journal = new sp;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(rr) {
        (this._stream ??= fL()).maxPerTick = rr
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(rr) {
        (this._stream ??= fL()).priority = rr
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Sr] = Jt;
      static[Rr] = Vt;
      static COLLECTION_KIND = It;
      static[Nr](rr, Lr, tr) {
        if (!tr || "string" === typeof rr[er]) return !0;
        const pr = rr[yr](Lr) ?? rr.journal.snapshotAt(Lr);
        return tr.isChangeTreeVisible(pr[ar])
      }
      static is(rr) {
        return void 0 !== rr.map
      }
      constructor(rr) {
        if (Object.defineProperty(this, ar, {
            value: new Ft(this),
            enumerable: !1,
            writable: !0
          }), this[er] = void 0, rr)
          if (rr instanceof Map || rr instanceof Kp) rr.forEach(((rr, Lr) => this.set(Lr, rr)));
          else
            for (const Lr in rr) this.set(Lr, rr[Lr])
      }
      static initializeForDecoder() {
        const rr = Object.create(Kp.prototype);
        return rr.$items = new Map, rr.journal = new sp, rr[er] = void 0, nt(rr), rr
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Kp
      }
      set(rr, Lr) {
        if (void 0 === Lr || null === Lr) throw new Error(`MapSchema#set('${rr}', ${Lr}): trying to set ${Lr} value on '${rr}'.`);
        "object" === typeof Lr && this[er] && rp(Lr, this[er], this, rr), rr = rr.toString();
        const tr = this[ar],
          pr = void 0 !== Lr[ar],
          Kr = this.journal;
        let Cr, br = Kr.indexOf(rr);
        if (void 0 !== br) {
          Cr = sr.REPLACE;
          const tr = this.$items.get(rr);
          if (tr === Lr) return;
          pr && (Cr = sr.DELETE_AND_ADD, void 0 !== tr && tr[ar].root?.remove(tr[ar])), void 0 !== Kr.snapshotAt(br) && Kr.forgetSnapshot(br)
        } else br = Kr.assign(rr), Cr = sr.ADD;
        return this.$items.set(rr, Lr), Cr === sr.ADD && tr.isStreamCollection ? void 0 !== tr.root && HL(this, tr.root, br) : tr.change(br, Cr), pr && Lr[ar].setParent(this, tr.root, br), this
      }
      get(rr) {
        return this.$items.get(rr)
      }
      getOrInsert(rr, Lr) {
        return this.$items.has(rr) ? this.$items.get(rr) : (this.set(rr, Lr), Lr)
      }
      getOrInsertComputed(rr, Lr) {
        if (this.$items.has(rr)) return this.$items.get(rr);
        const tr = Lr(rr);
        return this.set(rr, tr), tr
      }
      delete(rr) {
        if (!this.$items.has(rr)) return !1;
        const Lr = this.journal.indexOf(rr),
          tr = this.$items.get(rr),
          pr = this[ar];
        if (pr.isStreamCollection) {
          const sr = pr.root;
          let Kr = !1;
          return void 0 !== sr && (Kr = EL(this, sr, this[br], Lr)), void 0 !== tr?.[ar] && sr?.remove(tr[ar]), this.$items.delete(rr), Kr || this.journal.snapshot(Lr, tr), !0
        }
        return this.journal.snapshot(Lr, tr), pr.delete(Lr), this.$items.delete(rr)
      }
      clear() {
        const rr = this[ar];
        rr.discard(), rr.forEachChild(((Lr, tr) => {
          rr.root?.remove(Lr)
        })), this.journal.reset(), this.$items.clear(), rr.operation(sr.CLEAR)
      } [wr]() {
        const rr = this[ar];
        if (rr.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((rr => rr?.[wr]?.())), this.$items.clear(), this.journal.reset(), rr.recycle(), this[br] = void 0
      }
      has(rr) {
        return this.$items.has(rr)
      }
      forEach(rr) {
        this.$items.forEach(rr)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[ar].pause()
      }
      resumeTracking() {
        this[ar].resume()
      }
      untracked(rr) {
        return this[ar].untracked(rr)
      }
      get isTrackingPaused() {
        return this[ar].paused
      }
      setIndex(rr, Lr) {
        this.journal.setIndex(rr, Lr)
      }
      getIndex(rr) {
        return this.journal.keyOf(rr)
      } [yr](rr) {
        const Lr = this.journal.keyOf(rr);
        return void 0 !== Lr ? this.$items.get(Lr) : void 0
      } [qr](rr) {
        const Lr = this.journal.keyOf(rr);
        void 0 !== Lr && (this.$items.delete(Lr), this.journal.keyByIndex.delete(rr))
      } [Br](rr, Lr, tr) {
        let pr = null;
        if (this.$items.forEach(((sr, Kr) => {
            rr.has(Kr) ? tr(sr) : ((pr ??= new Set).add(Kr), Lr(sr, Kr))
          })), null !== pr) {
          pr.forEach((rr => {
            this.$items.delete(rr), delete this.journal.indexByKey[rr]
          }));
          const rr = [];
          this.journal.keyByIndex.forEach(((Lr, tr) => {
            pr.has(Lr) && rr.push(tr)
          }));
          for (let Lr = 0; Lr < rr.length; Lr++) this.journal.keyByIndex.delete(rr[Lr])
        }
      } [vr]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(rr) {
        nL(this, rr)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (rr => {
          let [Lr, tr] = rr;
          return [Lr, "function" === typeof tr.toJSON ? tr.toJSON() : tr]
        })))
      }
      clone(rr) {
        let Lr;
        return rr ? Lr = Object.assign(new Kp, this) : (Lr = new Kp, this.forEach(((rr, tr) => {
          rr[ar] ? Lr.set(tr, rr.clone()) : Lr.set(tr, rr)
        }))), Lr
      }
    }
    gL("map", {
      constructor: Kp
    });
    class Cp {
      [ar];
      [br];
      [er];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(rr) {
        (this._stream ??= fL()).maxPerTick = rr
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(rr) {
        (this._stream ??= fL()).priority = rr
      }
      static[Sr] = Wt;
      static[Rr] = Vt;
      static COLLECTION_KIND = ht;
      static[Nr](rr, Lr, tr) {
        return !tr || "string" === typeof rr[er] || tr.isChangeTreeVisible((rr[yr](Lr) ?? rr.deletedItems[Lr])[ar])
      }
      static is(rr) {
        return void 0 !== rr.collection
      }
      constructor(rr) {
        Object.defineProperty(this, ar, {
          value: new Ft(this),
          enumerable: !1,
          writable: !0
        }), this[er] = void 0, rr && rr.forEach((rr => this.add(rr)))
      }
      static initializeForDecoder() {
        const rr = Object.create(Cp.prototype);
        return rr.$items = new Map, rr.deletedItems = {}, rr.$refId = 0, rr[er] = void 0, nt(rr), rr
      }
      add(rr) {
        const Lr = this.$refId++,
          tr = this[ar];
        return this.$items.set(Lr, rr), tr.isStreamCollection ? void 0 !== tr.root && HL(this, tr.root, Lr) : tr.change(Lr), void 0 !== rr[ar] && rr[ar].setParent(this, tr.root, Lr), Lr
      }
      at(rr) {
        const Lr = Array.from(this.$items.keys())[rr];
        return this.$items.get(Lr)
      }
      entries() {
        return this.$items.entries()
      }
      delete(rr) {
        const Lr = this.$items.entries();
        let tr, pr;
        for (;
          (pr = Lr.next()) && !pr.done;)
          if (rr === pr.value[1]) {
            tr = pr.value[0];
            break
          } if (void 0 === tr) return !1;
        const sr = this[ar];
        if (sr.isStreamCollection) {
          const rr = sr.root,
            Lr = this.$items.get(tr);
          return void 0 !== rr && EL(this, rr, this[br], tr), void 0 !== Lr?.[ar] && rr?.remove(Lr[ar]), this.deletedItems[tr] = Lr, this.$items.delete(tr)
        }
        return this.deletedItems[tr] = sr.delete(tr), this.$items.delete(tr)
      }
      clear() {
        const rr = this[ar];
        rr.discard(), rr.forEachChild(((Lr, tr) => {
          rr.root?.remove(Lr)
        })), this.$items.clear(), rr.operation(sr.CLEAR)
      } [wr]() {
        const rr = this[ar];
        if (rr.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((rr => rr?.[wr]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, rr.recycle(), this[br] = void 0
      }
      has(rr) {
        return Array.from(this.$items.values()).some((Lr => Lr === rr))
      }
      forEach(rr) {
        this.$items.forEach(((Lr, tr, pr) => rr(Lr, tr, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[ar].pause()
      }
      resumeTracking() {
        this[ar].resume()
      }
      untracked(rr) {
        return this[ar].untracked(rr)
      }
      get isTrackingPaused() {
        return this[ar].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(rr, Lr) {}
      getIndex(rr) {
        return rr
      } [yr](rr) {
        return this.$items.get(rr)
      } [qr](rr) {
        this.$items.delete(rr)
      } [Br](rr, Lr, tr) {
        let pr = null;
        if (this.$items.forEach(((sr, Kr) => {
            rr.has(Kr) ? tr(sr) : ((pr ??= []).push(Kr), Lr(sr, Kr))
          })), null !== pr)
          for (let sr = 0; sr < pr.length; sr++) this[qr](pr[sr])
      } [vr]() {
        for (const rr in this.deletedItems) delete this.deletedItems[rr]
      }
      _dropView(rr) {
        nL(this, rr)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const rr = [];
        return this.forEach(((Lr, tr) => {
          rr.push("function" === typeof Lr.toJSON ? Lr.toJSON() : Lr)
        })), rr
      }
      clone(rr) {
        let Lr;
        return rr ? Lr = Object.assign(new Cp, this) : (Lr = new Cp, this.forEach((rr => {
          rr[ar] ? Lr.add(rr.clone()) : Lr.add(rr)
        }))), Lr
      }
    }
    gL("collection", {
      constructor: Cp
    });
    class bp {
      [ar];
      [br];
      [er];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(rr) {
        (this._stream ??= fL()).maxPerTick = rr
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(rr) {
        (this._stream ??= fL()).priority = rr
      }
      static[Sr] = Wt;
      static[Rr] = Vt;
      static COLLECTION_KIND = Mt;
      static[Nr](rr, Lr, tr) {
        return !tr || "string" === typeof rr[er] || tr.isVisible((rr[yr](Lr) ?? rr.deletedItems[Lr])[ar])
      }
      static is(rr) {
        return void 0 !== rr.set
      }
      constructor(rr) {
        Object.defineProperty(this, ar, {
          value: new Ft(this),
          enumerable: !1,
          writable: !0
        }), this[er] = void 0, rr && rr.forEach((rr => this.add(rr)))
      }
      static initializeForDecoder() {
        const rr = Object.create(bp.prototype);
        return rr.$items = new Map, rr.deletedItems = {}, rr.$refId = 0, rr[er] = void 0, nt(rr), rr
      }
      add(rr) {
        if (this.has(rr)) return !1;
        const Lr = this.$refId++,
          tr = this[ar];
        return this.$items.set(Lr, rr), tr.isStreamCollection ? void 0 !== tr.root && HL(this, tr.root, Lr) : tr.change(Lr, sr.ADD), void 0 !== rr[ar] && rr[ar].setParent(this, tr.root, Lr), Lr
      }
      entries() {
        return this.$items.entries()
      }
      delete(rr) {
        const Lr = this.$items.entries();
        let tr, pr;
        for (;
          (pr = Lr.next()) && !pr.done;)
          if (rr === pr.value[1]) {
            tr = pr.value[0];
            break
          } if (void 0 === tr) return !1;
        const sr = this[ar];
        if (sr.isStreamCollection) {
          const rr = sr.root,
            Lr = this.$items.get(tr);
          return void 0 !== rr && EL(this, rr, this[br], tr), void 0 !== Lr?.[ar] && rr?.remove(Lr[ar]), this.deletedItems[tr] = Lr, this.$items.delete(tr)
        }
        return this.deletedItems[tr] = sr.delete(tr), this.$items.delete(tr)
      }
      clear() {
        const rr = this[ar];
        rr.discard(), this.$items.clear(), rr.operation(sr.CLEAR)
      } [wr]() {
        const rr = this[ar];
        if (rr.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((rr => rr?.[wr]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, rr.recycle(), this[br] = void 0
      }
      has(rr) {
        const Lr = this.$items.values();
        let tr, pr = !1;
        for (;
          (tr = Lr.next()) && !tr.done;)
          if (rr === tr.value) {
            pr = !0;
            break
          } return pr
      }
      forEach(rr) {
        this.$items.forEach(((Lr, tr, pr) => rr(Lr, tr, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[ar].pause()
      }
      resumeTracking() {
        this[ar].resume()
      }
      untracked(rr) {
        return this[ar].untracked(rr)
      }
      get isTrackingPaused() {
        return this[ar].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(rr, Lr) {}
      getIndex(rr) {
        return rr
      } [yr](rr) {
        return this.$items.get(rr)
      } [qr](rr) {
        this.$items.delete(rr)
      } [Br](rr, Lr, tr) {
        let pr = null;
        if (this.$items.forEach(((sr, Kr) => {
            rr.has(Kr) ? tr(sr) : ((pr ??= []).push(Kr), Lr(sr, Kr))
          })), null !== pr)
          for (let sr = 0; sr < pr.length; sr++) this[qr](pr[sr])
      } [vr]() {
        for (const rr in this.deletedItems) delete this.deletedItems[rr]
      }
      _dropView(rr) {
        nL(this, rr)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const rr = [];
        return this.forEach(((Lr, tr) => {
          rr.push("function" === typeof Lr.toJSON ? Lr.toJSON() : Lr)
        })), rr
      }
      clone(rr) {
        let Lr;
        return rr ? Lr = Object.assign(new bp, this) : (Lr = new bp, this.forEach((rr => {
          rr[ar] ? Lr.add(rr.clone()) : Lr.add(rr)
        }))), Lr
      }
    }
    gL("set", {
      constructor: bp
    });
    class kp {
      [ar];
      [br];
      [er];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(rr) {
        (this._stream ??= fL()).maxPerTick = rr
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(rr) {
        (this._stream ??= fL()).priority = rr
      }
      static $isStream = !0;
      static[Sr] = Wt;
      static[Rr] = Vt;
      static COLLECTION_KIND = mt;
      static[Nr](rr, Lr, tr) {
        if (!tr) return !0;
        const pr = rr[yr](Lr);
        return void 0 !== pr && tr.isVisible(pr[ar])
      }
      static is(rr) {
        return rr && void 0 !== rr.stream
      }
      constructor() {
        Object.defineProperty(this, ar, {
          value: new Ft(this),
          enumerable: !1,
          writable: !0
        }), this[er] = void 0
      }
      static initializeForDecoder() {
        const rr = Object.create(kp.prototype);
        return rr.$items = new Map, rr.$nextPosition = 0, rr._itemIndex = new Map, rr[er] = void 0, nt(rr), rr
      }
      add(rr) {
        if (this._itemIndex.has(rr)) return -1;
        const Lr = this.$nextPosition++;
        this.$items.set(Lr, rr), this._itemIndex.set(rr, Lr);
        const tr = this[ar].root;
        return void 0 !== rr[ar] && rr[ar].setParent(this, tr, Lr), void 0 !== tr && HL(this, tr, Lr), Lr
      }
      remove(rr) {
        const Lr = this._itemIndex.get(rr);
        if (void 0 === Lr) return !1;
        this._itemIndex.delete(rr), this.$items.delete(Lr);
        const tr = this[ar].root;
        return void 0 !== tr && (EL(this, tr, this[br], Lr), void 0 !== rr[ar] && tr.remove(rr[ar])), !0
      }
      has(rr) {
        return this._itemIndex.has(rr)
      }
      clear() {
        const rr = this[ar].root;
        if (void 0 !== rr) {
          ! function(rr, Lr, tr) {
            const pr = rr._stream;
            if (void 0 !== pr) {
              pr.broadcastPending.clear();
              for (const rr of pr.sentBroadcast) pr.broadcastDeletes.add(rr);
              pr.sentBroadcast.clear(), Lr.forEachActiveView((rr => {
                pr.pendingByView.get(rr.id)?.clear();
                const Lr = pr.sentByView.get(rr.id);
                if (void 0 !== Lr && Lr.size > 0) {
                  let pr = rr.changes.get(tr);
                  void 0 === pr && (pr = new Map, rr.changes.set(tr, pr));
                  for (const rr of Lr) pr.set(rr, sr.DELETE);
                  Lr.clear()
                }
              }))
            }
          }(this, rr, this[br]);
          for (const Lr of this.$items.values()) void 0 !== Lr[ar] && rr.remove(Lr[ar])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(rr) {
        for (const [Lr, tr] of this.$items) rr(tr, Lr, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(rr, Lr) {}
      getIndex(rr) {
        return rr
      } [yr](rr) {
        return this.$items.get(rr)
      } [qr](rr) {
        const Lr = this.$items.get(rr);
        void 0 !== Lr && (this._itemIndex.delete(Lr), this.$items.delete(rr))
      } [Br]() {} [vr]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const rr = [];
        return this.forEach((Lr => {
          rr.push("function" === typeof Lr?.toJSON ? Lr.toJSON() : Lr)
        })), rr
      }
      clone(rr) {
        if (rr) {
          return Object.assign(new kp, this)
        }
        const Lr = new kp;
        return Lr.maxPerTick = this.maxPerTick, this.forEach((rr => {
          Lr.add("function" === typeof rr?.clone ? rr.clone() : rr)
        })), Lr
      }
      _dropView(rr) {
        nL(this, rr)
      }
      _unregister() {}
    }
    gL("stream", {
      constructor: kp
    });
    class Sp {
      [gr] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(rr) {
        this._type = rr
      }
      default (rr) {
        return this._default = rr, this._hasDefault = !0, this
      }
      view(rr) {
        return this._view = rr ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const rr = this._type;
        if (rr && "object" === typeof rr && void 0 !== rr.array) throw new Error(lL);
        return this._stream = !0, this
      }
      priority(rr) {
        return this._streamPriority = rr, this
      }
      deprecated() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = rr, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function Rp(rr) {
      return null != rr && !0 === rr[gr]
    }

    function Np(rr) {
      return () => new Sp(rr)
    }

    function yp(rr) {
      if (Rp(rr)) {
        const Lr = rr._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Lr?`use the type name instead: t.array("${Lr}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return rr
    }

    function qp(rr) {
      return new Sp({
        quantized: TL(rr)
      })
    }
    const Bp = Object.freeze({
        string: Np("string"),
        number: Np("number"),
        boolean: Np("boolean"),
        int8: Np("int8"),
        uint8: Np("uint8"),
        int16: Np("int16"),
        uint16: Np("uint16"),
        int32: Np("int32"),
        uint32: Np("uint32"),
        int64: Np("int64"),
        uint64: Np("uint64"),
        float32: Np("float32"),
        float64: Np("float64"),
        bigint64: Np("bigint64"),
        biguint64: Np("biguint64"),
        ref: rr => new Sp(rr),
        array: rr => new Sp({
          array: yp(rr)
        }),
        map: rr => new Sp({
          map: yp(rr)
        }),
        set: rr => new Sp({
          set: yp(rr)
        }),
        collection: rr => new Sp({
          collection: yp(rr)
        }),
        stream: rr => {
          const Lr = new Sp({
            stream: yp(rr)
          });
          return Lr._stream = !0, Lr
        },
        quantized: qp,
        angle: rr => qp({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: rr?.bits ?? 16
        })
      }),
      ap = -1;

    function ep(rr) {
      return OL.register(rr), rr
    }

    function Zp() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ap;
      return function(Lr, tr) {
        const pr = mL.initialize(Lr.constructor);
        mL.setTag(pr, tr, rr)
      }
    }

    function vp(rr, Lr) {
      const tr = mL.initialize(rr.constructor);
      mL.setUnreliable(tr, Lr)
    }

    function wp(rr, Lr) {
      const tr = mL.initialize(rr.constructor);
      mL.setPatchOnly(tr, Lr)
    }

    function xp(rr, Lr) {
      const tr = mL.initialize(rr.constructor);
      mL.setFullStateOnly(tr, Lr)
    }

    function jp(rr, Lr) {
      return function(tr, pr) {
        const sr = tr.constructor;
        if (!rr) throw new Error(`${sr.name}: @type() reference provided for "${pr}" is undefined. Make sure you don't have any circular dependencies.`);
        rr = dL(rr, `${sr.name}.${pr}`), OL.register(sr);
        const Kr = Object.getPrototypeOf(sr)[Symbol.metadata],
          Cr = mL.initialize(sr);
        let br = Cr[pr];
        if (void 0 !== Cr[br]) {
          if (Cr[br].deprecated) return;
          if (void 0 !== Cr[br].type) {
            const rr = new Error(`@colyseus/schema: Duplicate '${pr}' definition on '${sr.name}'.\nCheck @type() annotation`);
            throw new Error(`${rr.message} ${rr.stack.split("\n")[4].trim()}`)
          }
        } else br = Cr[ur] ?? (Kr && Kr[ur]) ?? -1, br++;
        if (Lr && Lr.manual) mL.addField(Cr, br, pr, rr, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Lr,
            childType: tr
          } = AL(rr);
          mL.addField(Cr, br, pr, rr, cp(pr, br, tr, Lr))
        }
        Cr[cr][pr] && Object.defineProperty(tr, pr, Cr[cr][pr]), ("string" === typeof rr || JL(rr)) && (Cr[fr] || Object.defineProperty(Cr, fr, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Cr[fr][br] = "string" === typeof rr ? LL[rr] : oL(rr.quantized))
      }
    }
    const gp = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function cp(rr, Lr, tr, pr) {
      let Kr;
      return Kr = pr ? function(rr, Lr, tr, pr) {
        const Kr = pr.constructor === pp,
          Cr = pr.constructor === Kp;
        return function(rr) {
          const pr = this[jr],
            br = pr[Lr];
          if (rr !== br) {
            if (void 0 !== rr && null !== rr) {
              if (!Kr || rr instanceof pp)
                if (!Cr || rr instanceof Kp) rr[er] = tr;
                else {
                  const Lr = new Kp;
                  if (Lr[er] = tr, rr instanceof Map) rr.forEach(((rr, tr) => Lr.set(tr, rr)));
                  else
                    for (const tr in rr) Lr.set(tr, rr[tr]);
                  rr = Lr
                }
              else {
                const Lr = new pp;
                Lr[er] = tr, Lr.push(...rr), rr = Lr
              }
              const pr = this[ar],
                Sr = this.constructor;
              void 0 !== br && null !== br && br[ar] ? (pr.root?.remove(br[ar]), Sr[kr](pr, Lr, sr.DELETE_AND_ADD)) : Sr[kr](pr, Lr, sr.ADD), rr[ar]?.setParent(this, pr.root, Lr)
            } else void 0 !== br && null !== br && this[ar].delete(Lr);
            pr[Lr] = rr
          }
        }
      }(0, Lr, tr, pr) : "string" === typeof tr ? function(rr, Lr, tr) {
        const pr = gp[tr],
          Kr = "string" === tr,
          Cr = "boolean" === tr;
        return function(tr) {
          const br = this[jr],
            Sr = br[Lr];
          if (tr !== Sr) {
            if (void 0 !== tr && null !== tr) {
              if (!Cr && void 0 !== pr && typeof tr !== pr && (!Kr || null !== tr)) {
                const Lr = tr && tr.constructor ? ` (${tr.constructor.name})` : "";
                throw new Ut(`a '${pr}' was expected, but '${JSON.stringify(tr)}'${Lr} was provided in ${this.constructor.name}#${rr}`)
              }
              this.constructor[kr](this[ar], Lr, sr.ADD)
            } else void 0 !== Sr && null !== Sr && this[ar].delete(Lr);
            br[Lr] = tr
          }
        }
      }(rr, Lr, tr) : JL(tr) ? function(rr, Lr, tr) {
        return function(pr) {
          const Kr = this[jr],
            Cr = Kr[Lr];
          if (void 0 !== pr && null !== pr) {
            if ("number" !== typeof pr) throw new Ut(`a 'number' was expected, but '${JSON.stringify(pr)}' was provided in ${this.constructor.name}#${rr}`);
            if ((pr = PL(tr, WL(tr, pr))) === Cr) return;
            this.constructor[kr](this[ar], Lr, sr.ADD)
          } else {
            if (pr === Cr) return;
            void 0 !== Cr && null !== Cr && this[ar].delete(Lr)
          }
          Kr[Lr] = pr
        }
      }(rr, Lr, tr.quantized) : function(rr, Lr, tr) {
        return function(pr) {
          const Kr = this[jr],
            Cr = Kr[Lr];
          if (pr !== Cr) {
            if (void 0 !== pr && null !== pr) {
              rp(pr, tr, this, rr);
              const Kr = this[ar],
                br = this.constructor;
              void 0 !== Cr && null !== Cr && Cr[ar] ? (Kr.root?.remove(Cr[ar]), br[kr](Kr, Lr, sr.DELETE_AND_ADD)) : br[kr](Kr, Lr, sr.ADD), pr[ar]?.setParent(this, Kr.root, Lr)
            } else void 0 !== Cr && null !== Cr && this[ar].delete(Lr);
            Kr[Lr] = pr
          }
        }
      }(rr, Lr, tr), {
        get: function() {
          return this[jr][Lr]
        },
        set: Kr,
        enumerable: !0,
        configurable: !0
      }
    }

    function lp() {
      let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Lr, tr) {
        const pr = mL.initialize(Lr.constructor);
        mL.setDeprecated(pr, tr), rr && (pr[cr] ??= {}, pr[cr][tr] = {
          get: function() {
            throw new Error(`${tr} is deprecated.`)
          },
          set: function(rr) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Lr, tr, pr[cr][tr]))
      }
    }
    let fp = !1;

    function Hp(rr, Lr, tr) {
      fp || (fp = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let pr in Lr) jp(Lr[pr], tr)(rr.prototype, pr);
      return rr
    }

    function Ep(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fp;
      if (null == rr || "object" !== typeof rr) throw new Error(`schema(): first argument must be a fields object (got ${typeof rr}).`);
      const pr = {},
        sr = {},
        Kr = {},
        Cr = {},
        br = (rr, Lr) => {
          if (Lr.hasDefault)((rr, Lr) => {
            "function" === typeof Lr ? Cr[rr] = Lr : Lr && "function" === typeof Lr.clone ? Cr[rr] = () => Lr.clone() : Kr[rr] = Lr
          })(rr, Lr.default);
          else if (!Lr.optional) {
            const tr = function(rr) {
              if (rr && "object" === typeof rr) {
                if (void 0 !== rr.array) return () => new pp;
                if (void 0 !== rr.map) return () => new Kp;
                if (void 0 !== rr.set) return () => new bp;
                if (void 0 !== rr.collection) return () => new Cp;
                if (void 0 !== rr.stream) return () => new kp
              } else if ("function" === typeof rr && Fp.is(rr) && (!rr.prototype.initialize || 0 === rr.prototype.initialize.length)) return () => new rr
            }(Lr.type);
            tr && (Cr[rr] = tr)
          }
        },
        kr = {},
        Sr = [],
        Rr = [],
        Nr = {},
        yr = [],
        qr = [],
        Br = {},
        ar = [];
      for (const jr in rr) {
        const tr = rr[jr],
          Kr = `schema(${Lr?`'${Lr}'`:""}): field '${jr}'`;
        if (Rp(tr)) {
          const rr = tr.toDefinition();
          if (rr.noSync) {
            if (void 0 !== rr.view || rr.unreliable || rr.patchOnly || rr.fullStateOnly || rr.stream) throw new Error(`${Kr} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            br(jr, rr);
            continue
          }
          if (rr.patchOnly && rr.fullStateOnly) throw new Error(`${Kr} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Lr = dL(rr.type, Kr);
          if ("function" === typeof Lr && !Fp.is(Lr)) throw new Error(`${Kr} is a synced ref to non-Schema class '${Lr.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          pr[jr] = Lr, void 0 !== rr.view && (kr[jr] = rr.view), rr.unreliable && Sr.push(jr), rr.patchOnly && Rr.push(jr), rr.deprecated && (Nr[jr] = rr.deprecatedThrows), rr.fullStateOnly && yr.push(jr), rr.stream && qr.push(jr), void 0 !== rr.streamPriority && (Br[jr] = rr.streamPriority), rr.optional && ar.push(jr), br(jr, rr)
        } else {
          if ("function" !== typeof tr) throw new Error(`${Kr} must be a t.* builder, Schema subclass, or method (got ${typeof tr}).`);
          Fp.is(tr) ? (pr[jr] = tr, tr.prototype.initialize && 0 !== tr.prototype.initialize.length || (Cr[jr] = () => new tr)) : sr[jr] = tr
        }
      }
      const er = rr => {
          for (const Lr in Kr) rr[Lr] = Kr[Lr];
          for (const Lr in Cr) rr[Lr] = Cr[Lr]()
        },
        Zr = () => {
          const rr = {};
          return er(rr), rr
        },
        vr = "function" === typeof sr.initialize,
        wr = sr.initialize ?? tr._initialize,
        xr = class extends tr {
          constructor() {
            for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
            const sr = Lr[0];
            void 0 === sr ? (super(), er(this)) : super(Object.assign(Zr(), vr ? (rr => {
              const Lr = Object.keys(pr),
                tr = {};
              for (const pr in rr) Lr.includes(pr) || (tr[pr] = rr[pr]);
              return tr
            })(sr) : sr)), wr && new.target === xr && wr.apply(this, Lr)
          }
        };
      Lr && Object.defineProperty(xr, "name", {
        value: Lr
      }), mL.setFields(xr, pr), xr._getDefaultValues = Zr, xr._initialize = wr, Object.assign(xr.prototype, sr);
      for (const jr in kr) Zp(kr[jr])(xr.prototype, jr);
      for (const jr of Sr) vp(xr.prototype, jr);
      for (const jr of Rr) wp(xr.prototype, jr);
      for (const jr in Nr) lp(Nr[jr])(xr.prototype, jr);
      if (yr.length > 0 || qr.length > 0) {
        const rr = xr[Symbol.metadata];
        for (const Lr of yr) mL.setFullStateOnly(rr, Lr);
        for (const Lr of qr) mL.setStream(rr, Lr);
        for (const Lr in Br) mL.setStreamPriority(rr, Lr, Br[Lr])
      }
      if (ar.length > 0) {
        const rr = xr[Symbol.metadata];
        for (const Lr of ar) rr[rr[Lr]].optional = !0
      }
      return xr.extend = (rr, Lr) => Ep(rr, Lr, xr), xr
    }

    function Yp(rr) {
      const Lr = rr[ar].root,
        tr = {
          ops: {},
          refs: []
        };
      let pr = Lr.changes.next;
      for (; pr;) {
        const rr = pr.changeTree;
        void 0 !== rr ? (tr.refs.push(`refId#${rr.ref[br]}`), rr.forEach(((rr, Lr) => {
          if (rr < 0 || !Lr) return;
          const pr = sr[Lr];
          tr.ops[pr] || (tr.ops[pr] = 0), tr.ops[pr]++
        })), pr = pr.next) : pr = pr.next
      }
      return tr
    }
    class Fp {
      static[Sr] = Tt;
      static[Rr] = Qt;
      [br];
      [jr];
      static initialize(rr) {
        Object.defineProperty(rr, ar, {
          value: new Ft(rr),
          enumerable: !1,
          writable: !0
        }), rr[jr] = []
      }
      static initializeForDecoder() {
        const rr = Object.create(this.prototype);
        return nt(rr), rr[jr] = [], rr
      }
      static reset(rr) {
        const Lr = rr?.[ar];
        if (void 0 === Lr || "function" !== typeof Lr.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Lr.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${rr.constructor.name}) with multiple parents.`);
        rr[wr]()
      } [wr]() {
        const rr = this.constructor[Symbol.metadata],
          Lr = rr?.[Hr] ?? [],
          tr = this[jr];
        for (let pr = 0; pr < Lr.length; pr++) {
          const rr = tr[Lr[pr]];
          rr?.[wr]?.()
        }
        this[ar].recycle(), this[br] = void 0
      }
      static is(rr) {
        const Lr = rr[Symbol.metadata];
        return "object" === typeof Lr && null !== Lr
      }
      static isSchema(rr) {
        return "function" === typeof rr?.assign
      }
      static[kr](rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr.ADD;
        rr.change(Lr, tr)
      }
      static[Nr](rr, Lr, tr) {
        const pr = rr.constructor[Symbol.metadata],
          sr = pr[Lr]?.tag;
        return void 0 === tr ? void 0 === sr : void 0 === sr || (sr === ap ? tr.isChangeTreeVisible(rr[ar]) : tr.hasTagOnTree(rr[ar], sr))
      }
      constructor(rr) {
        Fp.initialize(this), rr && Fp.assignProps(this, rr)
      }
      assign(rr) {
        return Fp.assignProps(this, rr), this
      }
      static assignProps(rr, Lr) {
        const tr = rr.constructor[Symbol.metadata];
        if (tr && void 0 !== tr[ur])
          for (let sr = 0; sr <= tr[ur]; sr++) {
            const pr = tr[sr];
            if (!pr) continue;
            const Kr = Lr[pr.name];
            void 0 !== Kr && (rr[pr.name] = Kr)
          }
        const pr = Object.keys(Lr);
        for (let sr = 0; sr < pr.length; sr++) {
          const Kr = pr[sr];
          tr && void 0 !== tr[Kr] || (rr[Kr] = Lr[Kr])
        }
      }
      restore(rr) {
        const Lr = this.constructor[Symbol.metadata];
        for (const tr in Lr) {
          const pr = Lr[tr],
            sr = pr.name,
            Kr = pr.type,
            Cr = rr[sr];
          if (void 0 !== Cr && null !== Cr)
            if ("string" === typeof Kr) this[sr] = Cr;
            else if (Fp.is(Kr)) {
            const rr = new Kr;
            rr.restore(Cr), this[sr] = rr
          } else if ("object" === typeof Kr) {
            const rr = Object.keys(Kr)[0],
              Lr = Kr[rr];
            if ("map" === rr) {
              const rr = this[sr];
              for (const tr in Cr)
                if (Fp.is(Lr)) {
                  const pr = new Lr;
                  pr.restore(Cr[tr]), rr.set(tr, pr)
                } else rr.set(tr, Cr[tr])
            } else if ("array" === rr) {
              const rr = this[sr];
              for (let tr = 0; tr < Cr.length; tr++)
                if (Fp.is(Lr)) {
                  const pr = new Lr;
                  pr.restore(Cr[tr]), rr.push(pr)
                } else rr.push(Cr[tr])
            }
          }
        }
        return this
      }
      setDirty(rr, Lr) {
        const tr = this.constructor[Symbol.metadata];
        this[ar].change(tr[tr[rr]].index, Lr)
      }
      pauseTracking() {
        this[ar].pause()
      }
      resumeTracking() {
        this[ar].resume()
      }
      untracked(rr) {
        return this[ar].untracked(rr)
      }
      get isTrackingPaused() {
        return this[ar].paused
      }
      clone() {
        const rr = Object.create(this.constructor.prototype);
        Fp.initialize(rr);
        const Lr = this.constructor[Symbol.metadata];
        for (const tr in Lr) {
          const pr = Lr[tr].name;
          "object" === typeof this[pr] && "function" === typeof this[pr]?.clone ? rr[pr] = this[pr].clone() : rr[pr] = this[pr]
        }
        return rr
      }
      toJSON() {
        const rr = {},
          Lr = this.constructor[Symbol.metadata];
        for (const tr in Lr) {
          const pr = Lr[tr],
            sr = pr.name;
          pr.deprecated || null === this[sr] || "undefined" === typeof this[sr] || (rr[sr] = "function" === typeof this[sr].toJSON ? this[sr].toJSON() : this[sr])
        }
        return rr
      }
      discardAllChanges() {
        this[ar].discardAll()
      } [yr](rr) {
        return this[this.constructor[Symbol.metadata][rr].name]
      } [qr](rr) {
        this[this.constructor[Symbol.metadata][rr].name] = void 0
      }
      static debugRefIds(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Kr = Lr ? ` - ${JSON.stringify(rr.toJSON())}` : "",
          Cr = rr[ar],
          kr = rr[br],
          Sr = pr ? pr.root.refCount[kr] : Cr.refCount,
          Rr = Sr > 1 ? ` [\xd7${Sr}]` : "";
        let Nr = `${function(rr){return new Array(rr).fill(0).map(((Lr,tr)=>tr===rr-1?"\u2514\u2500 ":"   ")).join("")}(tr)}${sr}${rr.constructor.name} (refId: ${kr})${Rr}${Kr}\n`;
        return Cr.forEachChild(((sr, Kr) => {
          let Cr = Kr;
          "number" === typeof Kr && rr.$indexes && (Cr = rr.$indexes.get(Kr) ?? Kr);
          const br = void 0 !== rr.forEach && void 0 !== Cr ? `["${Cr}"]: ` : "";
          Nr += this.debugRefIds(sr.ref, Lr, tr + 1, pr, br)
        })), Nr
      }
      static debugRefIdEncodingOrder(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const tr = [],
          pr = rr[ar];
        if ("changes" === Lr) {
          let rr = pr.root.changes?.next;
          for (; rr;) rr.changeTree && tr.push(rr.changeTree.ref[br]), rr = rr.next;
          return tr
        }
        const sr = "allFilteredChanges" === Lr,
          Kr = new Set,
          Cr = rr => {
            Kr.has(rr) || (Kr.add(rr), rr.isFiltered === sr && tr.push(rr.ref[br]), rr.forEachChild(((rr, Lr) => Cr(rr))))
          };
        return Cr(pr), tr
      }
      static debugRefIdsFromDecoder(rr) {
        return this.debugRefIds(rr.state, !1, 0, rr)
      }
      static debugChanges(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = rr[ar],
          pr = Lr ? "allChanges" : "changes";
        let Kr = `${rr.constructor.name} (${rr[br]}) -> .${pr}:\n`;
        return Lr ? tr.forEachLive((rr => {
          Kr += `- [${rr}]: ADD (${JSON.stringify(tr.getValue(Number(rr),!0))})\n`
        })) : tr.forEach(((rr, Lr) => {
          rr < 0 || !Lr || (Kr += `- [${rr}]: ${sr[Lr]} (${JSON.stringify(tr.getValue(Number(rr),!1))})\n`)
        })), Kr
      }
    }
    Kr(Fp);
    const ip = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class np {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const rr = {};
        for (const Lr in this.changeTrees) rr[Lr] = this.changeTrees[Lr].refCount;
        return rr
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(rr) {
        this.types.hasFilters && (rr.flags & Et || (rr.flags |= Et, this.pendingFilterRefresh.push(rr)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(rr) {
        this._freeViewIds.push(rr)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(rr) {
        this.activeViews.set(rr.id, new WeakRef(rr))
      }
      unregisterView(rr) {
        this.activeViews.delete(rr.id);
        const Lr = rr.id;
        for (const tr of this.streamTrees) tr._dropView(Lr)
      }
      forEachActiveView(rr) {
        for (const [Lr, tr] of this.activeViews) {
          const pr = tr.deref();
          if (void 0 !== pr) rr(pr);
          else {
            this.activeViews.delete(Lr);
            for (const rr of this.streamTrees) rr._dropView(Lr)
          }
        }
      }
      registerStream(rr) {
        this.streamTrees.add(rr)
      }
      unregisterStream(rr) {
        this.streamTrees.delete(rr)
      }
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = rr, this.nextUniqueId = Lr
      }
      add(rr) {
        const Lr = rr.ref;
        void 0 === Lr[br] && (ip.value = this.nextUniqueId++, Object.defineProperty(Lr, br, ip));
        const tr = Lr[br],
          pr = void 0 === this.changeTrees[tr];
        pr && (this.changeTrees[tr] = rr), rr.needsRestage && (rr.needsRestage = !1, rr.forEachLiveWithCtx(rr, tt));
        const sr = pr ? 0 : rr.refCount;
        return rr.refCount = sr + 1, sr > 0 && this.enqueueFilterRefresh(rr), pr
      }
      remove(rr) {
        const Lr = rr.refCount - 1;
        if (Lr <= 0) {
          if (rr.root = void 0, delete this.changeTrees[rr.ref[br]], rr.isStreamCollection) {
            const Lr = rr.ref;
            Lr._unregister?.(), this.unregisterStream(Lr)
          }
          this.removeFromQueue(rr), this.removeFromUnreliableQueue(rr), rr.refCount = 0, rr.needsRestage = !0, rr.forEachChild(((Lr, tr) => {
            Lr.removeParent(rr.ref) && (void 0 === Lr.parentRef || Lr.refCount > 0 ? this.remove(Lr) : this.moveNextToParent(Lr))
          }))
        } else rr.refCount = Lr, this.enqueueFilterRefresh(rr), this.recursivelyMoveNextToParent(rr);
        return Lr
      }
      recursivelyMoveNextToParent(rr) {
        this.moveNextToParent(rr), rr.forEachChild(((rr, Lr) => this.recursivelyMoveNextToParent(rr)))
      }
      moveNextToParent(rr) {
        rr.changesNode && this._moveNextToParentInList(this.changes, rr, rr.changesNode, "changesNode"), rr.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, rr, rr.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(rr, Lr, tr, pr) {
        const sr = Lr.parent;
        if (!sr || !sr[ar]) return;
        const Kr = sr[ar][pr];
        Kr && Kr !== tr && (tr.position > Kr.position || (tr.prev ? tr.prev.next = tr.next : rr.next = tr.next, tr.next ? tr.next.prev = tr.prev : rr.tail = tr.prev, tr.prev = rr.tail, tr.next = void 0, rr.tail.next = tr, rr.tail = tr, tr.position = rr.nextPosition++))
      }
      enqueueChangeTree(rr) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.changesNode) || (rr.changesNode = this._appendToList(this.changes, rr))
      }
      enqueueUnreliable(rr) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.unreliableChangesNode) || (rr.unreliableChangesNode = this._appendToList(this.unreliableChanges, rr))
      }
      _appendToList(rr, Lr) {
        const tr = this._nodePool;
        let pr;
        return tr.length > 0 ? (pr = tr.pop(), pr.changeTree = Lr, pr.next = void 0, pr.prev = void 0) : pr = {
          changeTree: Lr,
          next: void 0,
          prev: void 0,
          position: 0
        }, rr.next ? (pr.prev = rr.tail, rr.tail.next = pr, rr.tail = pr) : (rr.nextPosition = 0, rr.next = pr, rr.tail = pr), pr.position = rr.nextPosition++, pr
      }
      releaseNode(rr) {
        rr.changeTree = void 0, rr.prev = void 0, rr.next = void 0, this._nodePool.push(rr)
      }
      removeFromQueue(rr) {
        return this._removeNode(this.changes, rr, rr.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(rr) {
        return this._removeNode(this.unreliableChanges, rr, rr.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(rr, Lr, tr, pr) {
        return !(!tr || tr.changeTree !== Lr) && (tr.prev ? tr.prev.next = tr.next : rr.next = tr.next, tr.next ? tr.next.prev = tr.prev : rr.tail = tr.prev, Lr[pr] = void 0, this.releaseNode(tr), !0)
      }
    }

    function Dp(rr, Lr) {
      if (-1 === Lr || Lr >= rr.length) return !1;
      const tr = rr.length - 1;
      for (let pr = Lr; pr < tr; pr++) rr[pr] = rr[pr + 1];
      return rr.length = tr, !0
    }

    function Tp(rr, Lr, tr) {
      const pr = ~tr,
        sr = rr.changeTrees;
      for (const Kr in sr) {
        const rr = sr[Kr],
          tr = rr.visibleViews;
        void 0 !== tr && Lr < tr.length && (tr[Lr] &= pr);
        const Cr = rr.subscribedViews;
        void 0 !== Cr && Lr < Cr.length && (Cr[Lr] &= pr);
        const br = rr.tagViews;
        void 0 !== br && br.forEach((rr => {
          Lr < rr.length && (rr[Lr] &= pr)
        }))
      }
    }
    const Jp = new FinalizationRegistry((rr => {
      let {
        root: Lr,
        id: tr,
        slot: pr,
        bit: sr
      } = rr;
      Tp(Lr, pr, sr), Lr.activeViews.delete(tr);
      for (const Kr of Lr.streamTrees) Kr._dropView(tr);
      Lr.releaseViewId(tr)
    }));

    function Wp(rr) {
      if (void 0 === rr) return "undefined";
      if (null === rr) return "null";
      const Lr = typeof rr;
      return "string" === Lr ? JSON.stringify(rr.length > 30 ? `${rr.slice(0,30)}\u2026` : rr) : "object" !== Lr && "function" !== Lr ? `${Lr} ${String(rr)}` : Array.isArray(rr) ? `Array(${rr.length})` : rr.constructor?.name ?? "Object"
    }
    class Pp {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = rr, rr && (this.items = [])
      }
      _bindRoot(rr) {
        void 0 === this._root && (this._root = rr, this.id = rr.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), rr.registerView(this), Jp.register(this, {
          root: rr,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Tp(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Jp.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(rr) {
        const Lr = rr.visibleViews,
          tr = this._slot;
        return void 0 !== Lr && tr < Lr.length && 0 !== (Lr[tr] & this._bit)
      }
      markVisible(rr) {
        const Lr = this._slot;
        let tr = rr.visibleViews;
        for (void 0 === tr && (tr = rr.visibleViews = []); tr.length <= Lr;) tr.push(0);
        tr[Lr] |= this._bit
      }
      unmarkVisible(rr) {
        const Lr = rr.visibleViews;
        if (void 0 === Lr) return;
        const tr = this._slot;
        tr < Lr.length && (Lr[tr] &= ~this._bit)
      }
      isSubscribed(rr) {
        const Lr = rr.subscribedViews,
          tr = this._slot;
        return void 0 !== Lr && tr < Lr.length && 0 !== (Lr[tr] & this._bit)
      }
      _setSubscribed(rr) {
        const Lr = this._slot;
        let tr = rr.subscribedViews;
        for (void 0 === tr && (tr = rr.subscribedViews = []); tr.length <= Lr;) tr.push(0);
        tr[Lr] |= this._bit
      }
      _clearSubscribed(rr) {
        const Lr = rr.subscribedViews;
        if (void 0 === Lr) return;
        const tr = this._slot;
        tr < Lr.length && (Lr[tr] &= ~this._bit)
      }
      hasTagOnTree(rr, Lr) {
        const tr = rr.tagViews;
        if (void 0 === tr) return !1;
        const pr = this._slot,
          sr = this._bit;
        for (let Kr = Lr; 0 !== Kr; Kr &= Kr - 1) {
          const rr = tr.get(Kr & -Kr);
          if (void 0 !== rr && pr < rr.length && 0 !== (rr[pr] & sr)) return !0
        }
        return !1
      }
      addTag(rr, Lr) {
        if (Lr === ap) return;
        let tr = rr.tagViews;
        void 0 === tr && (tr = rr.tagViews = new Map);
        const pr = this._slot,
          sr = this._bit;
        for (let Kr = Lr; Kr > 0; Kr &= Kr - 1) {
          const rr = Kr & -Kr;
          let Lr = tr.get(rr);
          for (void 0 === Lr && (Lr = [], tr.set(rr, Lr)); Lr.length <= pr;) Lr.push(0);
          Lr[pr] |= sr
        }
      }
      removeTag(rr, Lr) {
        if (Lr === ap) return;
        const tr = rr.tagViews;
        if (void 0 === tr) return;
        const pr = this._slot,
          sr = ~this._bit;
        for (let Kr = Lr; Kr > 0; Kr &= Kr - 1) {
          const rr = tr.get(Kr & -Kr);
          void 0 !== rr && pr < rr.length && (rr[pr] &= sr)
        }
      }
      removeAllTagsOnTree(rr) {
        const Lr = rr.tagViews;
        if (void 0 === Lr) return;
        const tr = this._slot,
          pr = ~this._bit;
        Lr.forEach((rr => {
          tr < rr.length && (rr[tr] &= pr)
        }))
      }
      add(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap,
          tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(rr, Lr, tr, !1)
      }
      _addImmediate(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap;
        this._add(rr, Lr, !0, !0)
      }
      _add(rr, Lr, tr, pr) {
        const Kr = rr?.[ar];
        if (!Kr) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Wp(rr)}`), !1;
        const Cr = Kr.parent;
        if (!Cr && 0 !== rr[br]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Kr.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Kr.root && this._bindRoot(Kr.root);
        const kr = Cr?.[ar];
        if (!pr && kr?.isStreamCollection) return iL(Cr, this.id, Kr.parentIndex), !0;
        const Sr = rr.constructor[Symbol.metadata],
          Rr = this.isVisible(Kr);
        if (!this.iterable || !tr || Rr && -1 !== this.items.indexOf(rr) || this.items.push(rr), this.markVisible(Kr), tr && Cr && this.addParentOf(Kr, Lr), !pr && Kr.isStreamCollection) return !0;
        if (Lr === ap && Kr.isNew) return this._markSubtreeVisible(Kr, Lr), !1;
        let Nr = this.changes.get(rr[br]);
        void 0 === Nr && (Nr = new Map, this.changes.set(rr[br], Nr));
        let yr = !1;
        const qr = Kr.encDescriptor.tags;
        if (Kr.forEachChild(((rr, tr) => {
            const pr = qr[tr];
            if (void 0 !== pr) {
              if (!(pr === ap || Lr !== ap && 0 !== (pr & Lr))) return
            }
            this.add(rr.ref, Lr, !1) && (yr = !0)
          })), Lr !== ap) {
          this.addTag(Kr, Lr);
          const rr = Sr?.[Yr];
          if (void 0 !== rr)
            for (let tr = Lr; tr > 0; tr &= tr - 1) rr[tr & -tr]?.forEach((rr => {
              Kr.getChange(rr) !== sr.DELETE && Nr.set(rr, sr.ADD)
            }))
        }
        if ((Lr === ap || !Rr) && (!Kr.isNew || yr))
          if (Kr.isArray && "string" !== typeof Kr.refTarget[er]) Kr.refTarget.items.length > 0 && (Nr.set(-1, sr.ADD), yr = !0);
          else {
            const rr = Kr.encDescriptor.tags;
            Kr.forEachLive((tr => {
              const pr = rr[tr];
              (void 0 === pr || pr === ap || Lr !== ap && 0 !== (pr & Lr)) && (Nr.set(tr, sr.ADD), yr = !0)
            }))
          } return yr
      }
      _markSubtreeVisible(rr, Lr) {
        const tr = rr.encDescriptor.tags;
        rr.forEachChild(((rr, pr) => {
          const sr = tr[pr];
          if (void 0 !== sr) {
            if (!(sr === ap || Lr !== ap && 0 !== (sr & Lr))) return
          }
          rr.isNew ? (this.markVisible(rr), this._markSubtreeVisible(rr, Lr)) : this._add(rr.ref, Lr, !1, !1)
        }))
      }
      addParentOf(rr, Lr) {
        const tr = rr.parent[ar],
          pr = rr.parentIndex;
        this.isVisible(tr) || this.markVisible(tr);
        const Kr = tr.parent?.[ar];
        if (Kr && this.addParentOf(tr, Lr), tr.hasFilteredFields && tr.getChange(pr) !== sr.DELETE) {
          let Kr = this.changes.get(tr.ref[br]);
          void 0 === Kr && (Kr = new Map, this.changes.set(tr.ref[br], Kr));
          const Cr = tr.encDescriptor.tags[pr];
          void 0 !== Cr && Cr !== ap && 0 !== (Cr & Lr) && this.addTag(tr, Lr), Kr.set(tr.isArray ? rr : pr, sr.ADD)
        }
      }
      _touchAncestorsOf(rr) {
        let Lr = rr.parent?.[ar];
        if (void 0 === Lr) return;
        const tr = [];
        for (; void 0 !== Lr;) {
          if (Lr.hasFilteredFields) {
            const rr = Lr.ref[br];
            if (this.changes.has(rr)) break;
            tr.push(Lr)
          }
          Lr = Lr.parent?.[ar]
        }
        for (let pr = tr.length - 1; pr >= 0; pr--) this.changes.set(tr[pr].ref[br], new Map)
      }
      remove(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap,
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = rr?.[ar];
        if (!pr) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Wp(rr)}`), this;
        const Kr = pr.parent?.[ar];
        if (Kr?.isStreamCollection) return this.unmarkVisible(pr), this.iterable && !tr && Dp(this.items, this.items.indexOf(rr)),
          function(rr, Lr, tr, pr, Kr) {
            const Cr = rr._stream;
            if (void 0 === Cr) return !1;
            const br = Cr.pendingByView.get(Lr);
            if (br?.has(pr)) return br.delete(pr), !1;
            const kr = Cr.sentByView.get(Lr);
            if (kr?.has(pr)) {
              kr.delete(pr);
              let rr = Kr.get(tr);
              return void 0 === rr && (rr = new Map, Kr.set(tr, rr)), rr.set(pr, sr.DELETE), !0
            }
          }(pr.parent, this.id, pr.parent[br], pr.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(pr), this;
        if (pr.isStreamCollection) {
          this.unmarkVisible(pr), this.iterable && !tr && Dp(this.items, this.items.indexOf(rr));
          const Lr = pr.ref,
            Kr = Lr._stream;
          if (void 0 !== Kr) {
            Kr.pendingByView.get(this.id)?.clear();
            const rr = Kr.sentByView.get(this.id);
            if (void 0 !== rr && rr.size > 0) {
              const tr = Lr[br];
              let pr = this.changes.get(tr);
              void 0 === pr && (pr = new Map, this.changes.set(tr, pr));
              for (const Lr of rr) pr.set(Lr, sr.DELETE);
              rr.clear()
            }
          }
          return this
        }
        this.unmarkVisible(pr), this.iterable && !tr && Dp(this.items, this.items.indexOf(rr));
        const Cr = pr.ref,
          kr = Cr.constructor[Symbol.metadata],
          Sr = Cr[br];
        this._touchAncestorsOf(pr);
        let Rr = this.changes.get(Sr);
        if (void 0 === Rr && (Rr = new Map, this.changes.set(Sr, Rr)), Lr === ap) {
          const rr = pr.parent;
          if (rr && !mL.isValidInstance(rr) && pr.isFiltered) {
            const Lr = Kr.isArray ? pr : pr.parentIndex,
              tr = rr[br];
            let Cr = this.changes.get(tr);
            void 0 === Cr ? (Cr = new Map, this.changes.set(tr, Cr)) : Cr.get(Lr) === sr.ADD && this._dropPendingEntries(pr), Cr.set(Lr, sr.DELETE), this._recursiveDeleteVisibleChangeTree(pr)
          } else kr?.[Er]?.forEach((rr => this._removeViewField(pr, Rr, rr)))
        } else {
          const rr = kr?.[Yr];
          if (void 0 !== rr)
            for (let tr = Lr; tr > 0; tr &= tr - 1) rr[tr & -tr]?.forEach((rr => this._removeViewField(pr, Rr, rr)))
        }
        return void 0 === Lr ? this.removeAllTagsOnTree(pr) : this.removeTag(pr, Lr), this
      }
      has(rr) {
        return this.isVisible(rr[ar])
      }
      hasTag(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap;
        return this.hasTagOnTree(rr[ar], Lr)
      }
      subscribe(rr, Lr) {
        const tr = rr?.[ar];
        if (!tr) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Wp(rr)}`), this;
        if (void 0 === this._root && void 0 !== tr.root && this._bindRoot(tr.root), void 0 !== Lr)
          if (tr.isStreamCollection) {
            const tr = uL(rr);
            null === Lr ? tr.priorityByView?.delete(this.id) : (tr.priorityByView ??= new Map).set(this.id, Lr)
          } else {
            const Lr = rr?.constructor?.name ?? "collection",
              pr = tr.parent;
            if (void 0 === pr) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Lr} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const rr = pr?.constructor?.[Symbol.metadata]?.[tr.parentIndex]?.name,
                sr = rr ? `${pr.constructor.name}#${rr}` : Lr;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${sr} is a ${Lr}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(tr)) return this;
        const pr = void 0 !== tr.parent && !this.isVisible(tr);
        if (pr ? (this.addParentOf(tr, ap), this._add(rr, ap, !1, !1)) : this.markVisible(tr), this._setSubscribed(tr), tr.isStreamCollection) {
          const Lr = rr;
          tr.forEachChild(((rr, tr) => {
            iL(Lr, this.id, tr)
          }))
        } else pr || tr.forEachChild((rr => {
          this.markVisible(rr)
        }));
        return this
      }
      unsubscribe(rr) {
        const Lr = rr?.[ar];
        if (!Lr) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Wp(rr)}`), this;
        if (!this.isSubscribed(Lr)) return this;
        this._clearSubscribed(Lr);
        const tr = Lr.ref[br];
        if (Lr.isStreamCollection) {
          const Lr = rr._stream;
          if (void 0 !== Lr) {
            Lr.pendingByView.get(this.id)?.clear();
            const rr = Lr.sentByView.get(this.id);
            if (void 0 !== rr && rr.size > 0) {
              let Lr = this.changes.get(tr);
              void 0 === Lr && (Lr = new Map, this.changes.set(tr, Lr));
              for (const tr of rr) Lr.set(tr, sr.DELETE);
              rr.clear()
            }
          }
        } else {
          const rr = Lr.isArray;
          let pr = this.changes.get(tr);
          Lr.forEachChild(((Lr, Kr) => {
            void 0 === pr && (pr = new Map, this.changes.set(tr, pr)), pr.set(rr ? Lr : Kr, sr.DELETE), this.unmarkVisible(Lr)
          }))
        }
        return this.unmarkVisible(Lr), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let rr = 0, Lr = this.items.length; rr < Lr; rr++) this.remove(this.items[rr], ap, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(rr) {
        let Lr = this.isVisible(rr);
        if (!Lr && rr.isVisibilitySharedWithParent)
          if (this.isVisible(rr.parent[ar])) this.markVisible(rr), Lr = !0;
          else
            for (let tr = rr.extraParents; void 0 !== tr; tr = tr.next) {
              const pr = tr.ref[ar];
              if (pr.isFiltered && this.isVisible(pr)) {
                this.markVisible(rr), Lr = !0;
                break
              }
            }
        return Lr
      }
      _recursiveDeleteVisibleChangeTree(rr) {
        rr.forEachChild((rr => {
          this.unmarkVisible(rr), this._recursiveDeleteVisibleChangeTree(rr)
        }))
      }
      _dropPendingEntries(rr) {
        this.changes.delete(rr.ref[br]), rr.forEachChild((rr => this._dropPendingEntries(rr)))
      }
      _removeViewField(rr, Lr, tr) {
        const pr = Lr.get(tr) === sr.ADD;
        Lr.set(tr, sr.DELETE);
        const Kr = rr.ref[rr.encDescriptor.names[tr]],
          Cr = Kr?.[ar];
        Cr && (this.unmarkVisible(Cr), this._recursiveDeleteVisibleChangeTree(Cr), pr && this._dropPendingEntries(Cr))
      }
    }

    function op(rr) {
      rr.structSwitchEmitted || (rr.shouldEmitSwitch && (rr.buffer[rr.it.offset++] = 255, LL.number(rr.buffer, rr.ref[br], rr.it)), rr.structSwitchEmitted = !0)
    }

    function Op(rr, Lr) {
      Ip(rr, Lr, sr.ADD)
    }

    function Ap(rr, Lr) {
      if (Lr._fullSyncGen === rr.gen) return;
      Lr._fullSyncGen = rr.gen;
      if (!rr.hasView || rr.view.isChangeTreeVisible(Lr)) {
        const tr = Lr.encDescriptor;
        rr.changeTree = Lr, rr.ref = Lr.ref, rr.encoder = tr.encoder, rr.filter = tr.filter, rr.metadata = tr.metadata, rr.treeIsFiltered = Lr.isFiltered, rr.isSchema = tr.isSchema, rr.filterBitmask = tr.filterBitmask, rr.tags = tr.tags, rr.structSwitchEmitted = !1, rr.shouldEmitSwitch = rr.hasView || rr.it.offset > rr.initialOffset || Lr !== rr.rootChangeTree, Lr.isArray && Lr.collDirty.size > 0 && (Lr.flags |= 512), st(Lr, rr, Op)
      }
      vt(Lr, rr, dp)
    }

    function dp(rr, Lr, tr) {
      Ap(rr, Lr)
    }

    function Ip(rr, Lr, tr) {
      if (Lr < 0) {
        if (rr.treeIsFiltered !== rr.emitFiltered) return;
        return op(rr), void(rr.buffer[rr.it.offset++] = 255 & Math.abs(Lr))
      }
      if ((rr.isSchema ? rr.treeIsFiltered || (Lr < 32 ? 0 !== (rr.filterBitmask & 1 << Lr) : void 0 !== rr.tags[Lr]) : rr.treeIsFiltered) !== rr.emitFiltered) return;
      const pr = rr.isEncodeAll ? sr.ADD : tr;
      void 0 !== pr && (void 0 === rr.filter || rr.filter(rr.ref, Lr, rr.view)) && (op(rr), rr.encoder(rr.self, rr.buffer, rr.changeTree, Lr, pr, rr.it, rr.isEncodeAll, rr.hasView, rr.metadata))
    }

    function Xp(rr, Lr) {
      const tr = new Uint8Array(rr.length + Lr.length);
      return tr.set(rr, 0), tr.set(Lr, rr.length), tr
    }
    class Mp {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Mp.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(rr, Lr) {
        this.context = OL.cache(rr.constructor), this.root = Lr ?? new np(this.context), this.setState(rr)
      }
      setState(rr) {
        this.state = rr, this.state[ar].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.offset;
        return this._encodeChannel(rr, Lr, tr, pr, !1)
      }
      encodeUnreliable() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.offset;
        return this._encodeChannel(rr, Lr, tr, pr, !0)
      }
      _encodeChannel(rr, Lr, tr, pr, sr) {
        this.root.pendingFilterRefresh.length > 0 && Ct(this.root);
        const Kr = void 0 !== Lr,
          Cr = this.state[ar],
          br = this._encodeCtx;
        br.self = this, br.buffer = tr, br.it = rr, br.view = Lr, br.isEncodeAll = !1, br.hasView = Kr, br.emitFiltered = Kr;
        let kr = sr ? this.root.unreliableChanges : this.root.changes;
        for (; kr = kr.next;) {
          const tr = kr.changeTree;
          if (Kr && !Lr.isChangeTreeVisible(tr)) continue;
          const Sr = sr ? tr.unreliableRecorder : tr;
          if (!Sr || !Sr.has()) continue;
          const Rr = tr.encDescriptor;
          br.changeTree = tr, br.ref = tr.ref, br.encoder = Rr.encoder, br.filter = Rr.filter, br.metadata = Rr.metadata, br.treeIsFiltered = tr.isFiltered, br.isSchema = Rr.isSchema, br.filterBitmask = Rr.filterBitmask, br.tags = Rr.tags, br.structSwitchEmitted = !1, br.isRootTree = tr === Cr, br.shouldEmitSwitch = Kr || rr.offset > pr || !br.isRootTree, Sr.forEachWithCtx(br, Ip)
        }
        return sr || Kr || !this._isStreamBroadcastMode || this._emitStreamBroadcast(tr, rr), rr.offset > tr.byteLength ? (tr = this._resizeBuffer(tr, rr.offset), rr.offset = pr, this._encodeChannel(rr, Lr, tr, pr, sr)) : tr.subarray(0, rr.offset)
      }
      encodeFullSync(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.offset;
        this.root.pendingFilterRefresh.length > 0 && Ct(this.root);
        const Kr = void 0 !== pr,
          Cr = this.state[ar],
          br = this._encodeCtx;
        return br.self = this, br.buffer = Lr, br.it = rr, br.view = pr, br.isEncodeAll = !0, br.hasView = Kr, br.emitFiltered = tr, br.gen = ++this._fullSyncGen, br.initialOffset = sr, br.rootChangeTree = Cr, Ap(br, Cr), rr.offset > Lr.byteLength ? (Lr = this._resizeBuffer(Lr, rr.offset), rr.offset = sr, this.encodeFullSync(rr, Lr, tr, pr, sr)) : Lr.subarray(0, rr.offset)
      }
      _resizeBuffer(rr, Lr) {
        const tr = Math.ceil(Lr / Mp.BUFFER_SIZE) * Mp.BUFFER_SIZE,
          pr = new Uint8Array(tr);
        return pr.set(rr), rr === this.sharedBuffer && (this.sharedBuffer = pr), pr
      }
      encodeAll() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(rr, Lr, !1)
      }
      encodeAllView(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sr = tr.offset;
        return pr = this.encodeFullSync(tr, pr, !0, rr, sr), Xp(pr.subarray(0, Lr), pr.subarray(sr, tr.offset))
      }
      ensureCapacity(rr, Lr) {
        if (Lr + Mp.BUFFER_SIZE <= rr.byteLength) return rr;
        const tr = Math.ceil((Lr + Mp.BUFFER_SIZE) / Mp.BUFFER_SIZE) * Mp.BUFFER_SIZE,
          pr = new Uint8Array(tr);
        return pr.set(rr.subarray(0, Lr)), rr === this.sharedBuffer && (this.sharedBuffer = pr), pr
      }
      encodeView(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Kr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Cr = tr.offset;
        this._emitStreamPriority(rr);
        for (const kr of rr.changes.keys()) {
          const Lr = rr.changes.get(kr),
            Kr = this.root.changeTrees[kr];
          if (void 0 === Kr) {
            rr.changes.delete(kr);
            continue
          }
          if (0 === Lr.size) continue;
          const Cr = Kr.encDescriptor,
            Sr = Cr.encoder,
            Rr = Cr.metadata,
            Nr = Kr.ref,
            qr = Kr.refTarget;
          pr = this.ensureCapacity(pr, tr.offset), pr[tr.offset++] = 255, LL.number(pr, Nr[br], tr);
          for (const [kr, Br] of Lr) {
            let Lr;
            if (-1 === kr) {
              const rr = qr.tmpItems,
                Lr = qr.deletedIndexes;
              for (let Cr = 0; Cr < rr.length; Cr++) void 0 !== rr[Cr] && !0 !== Lr[Cr] && Sr(this, pr, Kr, Cr, sr.ADD, tr, !1, !0, Rr);
              continue
            }
            if ("number" === typeof kr) Lr = kr;
            else {
              const tr = kr.indexInParent(Nr);
              if (void 0 === tr) continue;
              if (Lr = tr, Br === sr.ADD && Kr.getChange(Lr) === sr.DELETE) {
                rr.changes.delete(kr.ref[br]);
                continue
              }
            }
            Sr(this, pr, Kr, Lr, void 0 !== qr[yr](Lr) && Br || sr.DELETE, tr, !1, !0, Rr)
          }
        }
        return rr.changes.clear(), pr = this.encode(tr, rr, pr), Kr ? Xp(pr.subarray(0, Lr), pr.subarray(Cr, tr.offset)) : pr.subarray(Cr, tr.offset)
      }
      encodeUnreliableView(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sr = tr.offset;
        return pr = this.encodeUnreliable(tr, rr, pr, sr), Xp(pr.subarray(0, Lr), pr.subarray(sr, tr.offset))
      }
      _emitStreamBroadcast(rr, Lr) {
        const tr = this.root.streamTrees;
        for (const pr of tr) {
          const tr = pr,
            Kr = tr[ar],
            Cr = tr[br];
          if (void 0 === Cr) continue;
          const kr = tr._stream,
            Sr = kr.broadcastDeletes,
            Rr = kr.broadcastPending,
            Nr = kr.sentBroadcast,
            qr = Sr.size > 0,
            Br = Rr.size > 0,
            er = Kr.encDescriptor,
            Zr = er.encoder,
            vr = er.metadata;
          if (qr || Br) {
            if (rr[Lr.offset++] = 255, LL.number(rr, Cr, Lr), qr) {
              for (const tr of Sr) Zr(this, rr, Kr, tr, sr.DELETE, Lr, !1, !1, vr);
              Sr.clear()
            }
            const pr = kr.maxPerTick,
              Br = [];
            let er = 0;
            const wr = [];
            for (const Cr of Rr) {
              if (er >= pr) break;
              const br = tr[yr](Cr);
              void 0 !== br ? (Zr(this, rr, Kr, Cr, sr.ADD, Lr, !1, !1, vr), Nr.add(Cr), Br.push(br), wr.push(Cr), er++) : wr.push(Cr)
            }
            for (const rr of wr) Rr.delete(rr);
            for (const tr of Br) {
              const pr = tr[ar];
              if (void 0 === pr) continue;
              const Kr = tr[br];
              if (void 0 === Kr) continue;
              rr[Lr.offset++] = 255, LL.number(rr, Kr, Lr);
              const Cr = pr.encDescriptor,
                kr = Cr.encoder,
                Sr = Cr.metadata;
              pr.forEachLive((tr => {
                mL.hasUnreliableAtIndex(Sr, tr) || kr(this, rr, pr, tr, sr.ADD, Lr, !1, !1, Sr)
              }))
            }
          }
          for (const pr of Nr) {
            const sr = tr[yr](pr);
            if (void 0 === sr) continue;
            const Kr = sr[ar];
            if (void 0 === Kr || !Kr.has()) continue;
            const Cr = sr[br];
            if (void 0 === Cr) continue;
            rr[Lr.offset++] = 255, LL.number(rr, Cr, Lr);
            const kr = Kr.encDescriptor,
              Sr = kr.encoder,
              Rr = kr.metadata;
            Kr.forEach(((tr, pr) => {
              tr < 0 || mL.hasUnreliableAtIndex(Rr, tr) || Sr(this, rr, Kr, tr, pr, Lr, !1, !1, Rr)
            }))
          }
        }
      }
      _emitStreamPriority(rr) {
        const Lr = this.root.streamTrees;
        if (0 === Lr.size) return;
        const tr = rr.id;
        for (const pr of Lr) {
          const Lr = pr,
            Kr = Lr._stream,
            Cr = Kr.pendingByView.get(tr);
          if (void 0 === Cr || 0 === Cr.size) continue;
          const kr = Kr.priorityByView?.get(tr),
            Sr = void 0 !== kr,
            Rr = Kr.priority,
            Nr = Kr.maxPerTick,
            qr = [],
            Br = [];
          if (Sr || void 0 !== Rr) {
            const tr = [],
              pr = [];
            let sr = 0;
            for (const Kr of Cr) {
              const Cr = Lr[yr](Kr);
              if (void 0 === Cr) {
                Br.push(Kr);
                continue
              }
              const br = Sr ? kr(Cr) : Rr(rr, Cr);
              if (sr < Nr) {
                let rr = sr++;
                for (; rr > 0 && pr[rr - 1] < br;) pr[rr] = pr[rr - 1], tr[rr] = tr[rr - 1], rr--;
                pr[rr] = br, tr[rr] = Kr
              } else if (br > pr[Nr - 1]) {
                let rr = Nr - 1;
                for (; rr > 0 && pr[rr - 1] < br;) pr[rr] = pr[rr - 1], tr[rr] = tr[rr - 1], rr--;
                pr[rr] = br, tr[rr] = Kr
              }
            }
            for (let rr = 0; rr < sr; rr++) qr.push(tr[rr])
          } else
            for (const rr of Cr) {
              if (qr.length >= Nr) break;
              qr.push(rr)
            }
          for (const rr of Br) Cr.delete(rr);
          const er = qr.length;
          let Zr = Kr.sentByView.get(tr);
          void 0 === Zr && (Zr = new Set, Kr.sentByView.set(tr, Zr));
          for (let tr = 0; tr < er; tr++) {
            const pr = qr[tr],
              Kr = Lr[yr](pr);
            if (void 0 === Kr) {
              Cr.delete(pr);
              continue
            }
            rr._addImmediate(Kr);
            const kr = Kr[ar];
            if (void 0 !== kr) {
              const Lr = Kr[br];
              let tr = rr.changes.get(Lr);
              void 0 === tr && (tr = new Map, rr.changes.set(Lr, tr));
              const pr = kr.metadata;
              kr.forEachLive((rr => {
                mL.hasUnreliableAtIndex(pr, rr) || tr.set(rr, sr.ADD)
              }))
            }
            Cr.delete(pr), Zr.add(pr)
          }
        }
      }
      discardChanges() {
        const rr = this.root.changes;
        let Lr = rr.next;
        const tr = this.root;
        for (; Lr;) {
          const rr = Lr.next;
          Lr.changeTree.endEncode(), tr.releaseNode(Lr), Lr = rr
        }
        rr.next = void 0, rr.tail = void 0
      }
      discardUnreliableChanges() {
        const rr = this.root.unreliableChanges;
        let Lr = rr.next;
        const tr = this.root;
        for (; Lr;) {
          const rr = Lr.next;
          Lr.changeTree.endEncodeUnreliable(), tr.releaseNode(Lr), Lr = rr
        }
        rr.next = void 0, rr.tail = void 0
      }
      tryEncodeTypeId(rr, Lr, tr, pr) {
        const sr = this.context.getTypeId(Lr),
          Kr = this.context.getTypeId(tr);
        void 0 !== Kr ? sr !== Kr && (rr[pr.offset++] = 213, LL.number(rr, Kr, pr)) : console.warn(`@colyseus/schema WARNING: Class "${tr.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const rr = this.root;
        if (0 === rr.streamTrees.size) return !1;
        const Lr = 0 === rr.activeViews.size;
        for (const tr of rr.streamTrees)
          if (Lr ? FL(tr) : YL(tr, rr)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class hp extends Error {
      constructor(rr) {
        super(rr), this.name = "DecodingWarning"
      }
    }
    const mp = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Gp {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(rr, Lr), void 0 === Lr[br] ? (mp.value = rr, Object.defineProperty(Lr, br, mp)) : Lr[br] !== rr && (Lr[br] = rr), tr && (this.refCount[rr] = (this.refCount[rr] || 0) + 1), this.deletedRefs.has(rr) && this.deletedRefs.delete(rr)
      }
      removeRef(rr) {
        const Lr = this.refCount[rr];
        if (void 0 !== Lr)
          if (0 !== Lr)(this.refCount[rr] = Lr - 1) <= 0 && this.deletedRefs.add(rr);
          else try {
            const Lr = this.refs.get(rr);
            throw new hp(`trying to remove refId '${rr}' with 0 refCount (${Lr.constructor.name}: ${JSON.stringify(Lr)})`)
          } catch (bs) {
            console.warn(bs)
          } else try {
            throw new hp("trying to remove refId that doesn't exist: " + rr)
          } catch (bs) {
            console.warn(bs)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((rr => {
          if (this.refCount[rr] > 0) return;
          const Lr = this.refs.get(rr),
            tr = Lr.constructor[Symbol.metadata];
          if (null != tr)
            for (const pr in tr) {
              const rr = Lr[tr[pr].name];
              if ("object" === typeof rr && rr) {
                const Lr = rr[br];
                void 0 === Lr || this.deletedRefs.has(Lr) || this.removeRef(Lr)
              }
            } else "function" === typeof Lr[er] && Array.from(Lr.values()).forEach((rr => {
              const Lr = rr[br];
              void 0 === Lr || this.deletedRefs.has(Lr) || this.removeRef(Lr)
            }));
          this.refs.delete(rr), delete this.refCount[rr], delete this.callbacks[rr]
        })), this.deletedRefs.clear()
      }
      addCallback(rr, Lr, tr) {
        if (void 0 === rr) {
          const rr = "number" === typeof Lr ? sr[Lr] : Lr;
          throw new Error(`Can't addCallback on '${rr}' (refId is undefined)`)
        }
        return this.callbacks[rr] || (this.callbacks[rr] = {}), this.callbacks[rr][Lr] || (this.callbacks[rr][Lr] = []), this.callbacks[rr][Lr].push(tr), () => this.removeCallback(rr, Lr, tr)
      }
      removeCallback(rr, Lr, tr) {
        const pr = this.callbacks?.[rr]?.[Lr]?.indexOf(tr);
        void 0 !== pr && -1 !== pr && Dp(this.callbacks[rr][Lr], pr)
      }
    }
    class Qp {
      context;
      state;
      root;
      currentRefId = 0;
      UW;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(rr, Lr) {
        this.setState(rr), this.context = Lr || new OL(rr.constructor)
      }
      setState(rr) {
        this.state = rr, this.root = new Gp, this.root.addRef(0, rr)
      }
      decode(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const sr = void 0 !== this.UW ? [] : null,
          Kr = this.root,
          Cr = rr.byteLength;
        let br = tr.constructor[Rr];
        for (this.currentRefId = 0; Lr.offset < Cr;) {
          if (rr[Lr.offset] == pr) {
            Lr.offset++, tr[xr]?.();
            const pr = wL.number(rr, Lr),
              sr = Kr.refs.get(pr);
            sr ? (tr = sr, br = tr.constructor[Rr], this.currentRefId = pr) : (console.error(`"refId" not found: ${pr}`, {
              previousRef: tr,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(rr, Lr, Cr));
            continue
          } - 1 !== br(this, rr, Lr, tr, sr) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(rr, Lr, Cr))
        }
        return tr[xr]?.(), null !== this.resyncVisited && function(rr, Lr) {
          rr.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : At(rr, rr.state, new Set, Lr)
        }(this, sr), null !== sr && this.UW?.(sr), Kr.garbageCollectDeletedRefs(), sr
      }
      decodeResync(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(rr, Lr)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(rr, Lr, tr) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const sr = {
          offset: Lr.offset
        };
        for (; Lr.offset < tr && (rr[Lr.offset] !== pr || (sr.offset = Lr.offset + 1, !this.root.refs.has(wL.number(rr, sr))));) Lr.offset++
      }
      getInstanceType(rr, Lr, tr) {
        let pr;
        if (213 === rr[Lr.offset]) {
          Lr.offset++;
          const tr = wL.number(rr, Lr);
          pr = this.context.get(tr)
        }
        return pr || tr
      }
      createInstanceOfType(rr) {
        return rr.initializeForDecoder()
      }
      removeChildRefs(rr, Lr) {
        const tr = "string" !== typeof rr[er],
          pr = rr[br];
        rr.forEach(((Kr, Cr) => {
          Lr?.push({
            ref: rr,
            refId: pr,
            op: sr.DELETE,
            field: Cr,
            value: void 0,
            previousValue: Kr
          }), tr && this.root.removeRef(Kr[br])
        }))
      }
    }
    const Vp = Ep({
        min: Bp.float64(),
        max: Bp.float64(),
        bits: Bp.uint8(),
        mode: Bp.uint8()
      }, "QuantizedDescriptor"),
      zp = Ep({
        name: Bp.string(),
        type: Bp.string(),
        referencedType: Bp.number(),
        childPrimitive: Bp.string(),
        quantized: Bp.ref(Vp).optional()
      }, "ReflectionField"),
      Up = Ep({
        id: Bp.number(),
        extendsId: Bp.number(),
        fields: Bp.array(zp)
      }, "ReflectionType"),
      rs = Ep({
        types: Bp.array(Up),
        rootType: Bp.number()
      }, "Reflection");

    function Ls(rr) {
      const Lr = rr.root,
        tr = Lr.callbacks,
        pr = new WeakMap;
      let Kr;

      function Cr(rr, tr) {
        let Sr = tr.instance?.constructor[Symbol.metadata] || rr,
          Rr = tr.instance && "function" === typeof tr.instance.forEach || rr && !Fp.is(rr);
        if (Sr && !Rr) {
          const rr = function(rr, sr, Cr, kr) {
            return kr && void 0 !== tr.instance[sr] && !pr.has(Kr) && Cr(tr.instance[sr], void 0), Lr.addCallback(rr[br], sr, Cr)
          };
          return new Proxy({
            listen: function(Lr, sr) {
              let Cr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (tr.instance) return rr(tr.instance, Lr, sr, Cr);
              {
                let br = () => {};
                return tr.onInstanceAvailable(((tr, kr) => {
                  br = rr(tr, Lr, sr, Cr && kr && !pr.has(Kr))
                })), () => br()
              }
            },
            onChange: function(rr) {
              return Lr.addCallback(tr.instance[br], sr.REPLACE, rr)
            },
            bindTo: function(rr, pr) {
              return pr || (pr = Object.keys(Sr).map((rr => Sr[rr].name))), Lr.addCallback(tr.instance[br], sr.REPLACE, (() => {
                pr.forEach((Lr => rr[Lr] = tr.instance[Lr]))
              }))
            }
          }, {
            get(rr, Lr) {
              const pr = Sr[Sr[Lr]];
              if (pr) {
                const rr = tr.instance?.[Lr],
                  sr = pr => {
                    const sr = kr(tr.instance).listen(Lr, ((rr, Lr) => {
                      pr(rr, !1), sr?.()
                    }), !1);
                    void 0 !== rr?.[br] && pr(rr, !0)
                  };
                return Cr(pr.type, {
                  instance: void 0 !== rr?.[br] && rr,
                  parentInstance: tr.instance,
                  onInstanceAvailable: sr
                })
              }
              return rr[Lr]
            },
            has: (rr, Lr) => void 0 !== Sr[Lr],
            set(rr, Lr, tr) {
              throw new Error("not allowed")
            },
            deleteProperty(rr, Lr) {
              throw new Error("not allowed")
            }
          })
        } {
          const rr = function(rr, tr, Cr) {
              return Cr && rr.forEach(((rr, Lr) => tr(rr, Lr))), Lr.addCallback(rr[br], sr.ADD, ((rr, Lr) => {
                pr.set(tr, !0), Kr = tr, tr(rr, Lr), pr.delete(tr), Kr = void 0
              }))
            },
            Cr = function(rr, tr) {
              return Lr.addCallback(rr[br], sr.DELETE, tr)
            },
            kr = function(rr, tr) {
              return Lr.addCallback(rr[br], sr.REPLACE, tr)
            };
          return new Proxy({
            ZY: function(Lr) {
              let sr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (tr.instance) return rr(tr.instance, Lr, sr && !pr.has(Kr));
              if (tr.onInstanceAvailable) {
                let Cr = () => {};
                return tr.onInstanceAvailable(((tr, br) => {
                  Cr = rr(tr, Lr, sr && br && !pr.has(Kr))
                })), () => Cr()
              }
            },
            FW: function(rr) {
              if (tr.instance) return Cr(tr.instance, rr);
              if (tr.onInstanceAvailable) {
                let Lr = () => {};
                return tr.onInstanceAvailable((tr => {
                  Lr = Cr(tr, rr)
                })), () => Lr()
              }
            },
            onChange: function(rr) {
              if (tr.instance) return kr(tr.instance, rr);
              if (tr.onInstanceAvailable) {
                let Lr = () => {};
                return tr.onInstanceAvailable((tr => {
                  Lr = kr(tr, rr)
                })), () => Lr()
              }
            }
          }, {
            get(rr, Lr) {
              if (!rr[Lr]) throw new Error(`Can't access '${Lr}' through callback proxy. access the instance directly.`);
              return rr[Lr]
            },
            has: (rr, Lr) => void 0 !== rr[Lr],
            set(rr, Lr, tr) {
              throw new Error("not allowed")
            },
            deleteProperty(rr, Lr) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function kr(rr) {
        return Cr(void 0, {
          instance: rr
        })
      }
      return rr.UW = function(rr) {
        const Lr = new Set;
        for (let pr = 0, Kr = rr.length; pr < Kr; pr++) {
          const Kr = rr[pr],
            Cr = Kr.refId,
            kr = Kr.ref,
            Sr = tr[Cr];
          if (Sr) {
            if ((Kr.op & sr.DELETE) === sr.DELETE && Fp.isSchema(Kr.previousValue)) {
              const rr = tr[Kr.previousValue[br]]?.[sr.DELETE];
              for (let Lr = rr?.length - 1; Lr >= 0; Lr--) rr[Lr]()
            }
            if (Fp.isSchema(kr)) {
              if (!Lr.has(Cr)) {
                const rr = Sr?.[sr.REPLACE];
                for (let Lr = rr?.length - 1; Lr >= 0; Lr--) rr[Lr]()
              }
              if (Sr.hasOwnProperty(Kr.field)) {
                const rr = Sr[Kr.field];
                for (let Lr = rr?.length - 1; Lr >= 0; Lr--) rr[Lr](Kr.value, Kr.previousValue)
              }
            } else {
              if ((Kr.op & sr.DELETE) === sr.DELETE) {
                if (void 0 !== Kr.previousValue) {
                  const rr = Sr[sr.DELETE];
                  for (let Lr = rr?.length - 1; Lr >= 0; Lr--) rr[Lr](Kr.previousValue, Kr.dynamicIndex ?? Kr.field)
                }
                if ((Kr.op & sr.ADD) === sr.ADD) {
                  const rr = Sr[sr.ADD];
                  for (let Lr = rr?.length - 1; Lr >= 0; Lr--) rr[Lr](Kr.value, Kr.dynamicIndex ?? Kr.field)
                }
              } else if ((Kr.op & sr.ADD) === sr.ADD && Kr.previousValue !== Kr.value) {
                const rr = Sr[sr.ADD];
                for (let Lr = rr?.length - 1; Lr >= 0; Lr--) rr[Lr](Kr.value, Kr.dynamicIndex ?? Kr.field)
              }
              if (Kr.value !== Kr.previousValue && (void 0 !== Kr.value || void 0 !== Kr.previousValue)) {
                const rr = Sr[sr.REPLACE];
                for (let Lr = rr?.length - 1; Lr >= 0; Lr--) rr[Lr](Kr.value, Kr.dynamicIndex ?? Kr.field)
              }
            }
            Lr.add(Cr)
          }
        }
      }, kr
    }

    function ts(rr, Lr) {
      rr.UW = Lr
    }
    rs.encode = function(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const tr = rr.context,
        pr = new rs,
        sr = new Mp(pr),
        Kr = tr.schemas.get(rr.state.constructor);
      Kr > 0 && (pr.rootType = Kr);
      const Cr = new Set,
        br = {},
        kr = rr => {
          if (void 0 === rr.extendsId || Cr.has(rr.extendsId)) {
            Cr.add(rr.id), pr.types.push(rr);
            const Lr = br[rr.id];
            void 0 !== Lr && (delete br[rr.id], Lr.forEach((rr => kr(rr))))
          } else void 0 === br[rr.extendsId] && (br[rr.extendsId] = []), br[rr.extendsId].push(rr)
        };
      tr.schemas.forEach(((rr, Lr) => {
        const pr = new Up;
        pr.id = Number(rr);
        const sr = Object.getPrototypeOf(Lr);
        sr !== Fp && (pr.extendsId = tr.schemas.get(sr));
        const Kr = Lr[Symbol.metadata];
        if (Kr !== sr[Symbol.metadata]) {
          const rr = Kr[ur] ?? -1;
          for (let Lr = 0; Lr <= rr; Lr++) {
            const rr = Kr[Lr];
            if (void 0 === rr) continue;
            const sr = rr.name;
            if (!Object.prototype.hasOwnProperty.call(Kr, sr)) continue;
            const Cr = new zp;
            let br;
            if (Cr.name = sr, "string" === typeof rr.type) br = rr.type;
            else if (JL(rr.type)) {
              const Lr = rr.type.quantized;
              br = "quantized";
              const tr = new Vp;
              tr.min = Lr.min, tr.max = Lr.max, tr.bits = Lr.bits, tr.mode = Lr.wrap ? 1 : 0, Cr.quantized = tr
            } else {
              let Lr;
              Fp.is(rr.type) ? (br = "ref", Lr = rr.type) : (br = Object.keys(rr.type)[0], "string" === typeof rr.type[br] ? Cr.childPrimitive = rr.type[br] : Lr = rr.type[br]), Cr.referencedType = Lr ? tr.getTypeId(Lr) : -1
            }
            Cr.type = br, pr.fields.push(Cr)
          }
        }
        kr(pr)
      }));
      for (const Sr in br) br[Sr].forEach((rr => pr.types.push(rr)));
      return sr.encodeAll(Lr).slice(0, Lr.offset)
    }, rs.decode = function(rr, Lr) {
      const tr = new rs;
      new Qp(tr).decode(rr, Lr);
      const pr = new OL;
      tr.types.forEach((rr => {
        const Lr = pr.get(rr.extendsId) ?? Fp,
          tr = class extends Lr {};
        OL.register(tr), pr.add(tr, rr.id)
      }), {});
      tr.types.forEach((rr => {
        const Lr = pr.get(rr.id),
          sr = mL.initialize(Lr),
          Kr = [];
        let Cr = rr;
        do {
          Kr.push(Cr), Cr = tr.types.find((rr => rr.id === Cr.extendsId))
        } while (Cr);
        let br = 0;
        Kr.reverse().forEach((rr => {
          ((rr, Lr, tr) => {
            Lr.fields.forEach(((Lr, sr) => {
              const Kr = tr + sr;
              if (void 0 !== Lr.quantized) {
                const tr = Lr.quantized;
                mL.addField(rr, Kr, Lr.name, {
                  quantized: TL({
                    min: tr.min,
                    max: tr.max,
                    bits: tr.bits,
                    mode: 1 === tr.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Lr.referencedType) {
                const tr = Lr.type,
                  sr = pr.get(Lr.referencedType) ?? Lr.childPrimitive;
                "ref" === tr ? mL.addField(rr, Kr, Lr.name, sr) : mL.addField(rr, Kr, Lr.name, {
                  [tr]: sr
                })
              } else mL.addField(rr, Kr, Lr.name, Lr.type)
            }))
          })(sr, rr, br), br += rr.fields.length
        }))
      }));
      const sr = new(pr.get(tr.rootType || 0));
      return new Qp(sr, pr)
    }, rs.makeEncodable = function(rr) {
      const Lr = rr[Symbol.metadata];
      if (!Lr) return rr;
      const tr = Lr[ur];
      if (void 0 === tr) return rr;
      for (let pr = 0; pr <= tr; pr++) {
        const tr = Lr[pr];
        tr && mL.defineField(rr, Lr, pr, tr.name, tr.type)
      }
      return Object.prototype.hasOwnProperty.call(rr, lr) && delete rr[lr], rr
    };
    class ps {
      gN;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(rr) {
        this.gN = rr, this.gN.UW = this.UW.bind(this)
      }
      get callbacks() {
        return this.gN.root.callbacks
      }
      get state() {
        return this.gN.state
      }
      addCallback(rr, Lr, tr) {
        return this.gN.root.addCallback(rr, Lr, tr)
      }
      addCallbackOrWaitCollectionAvailable(rr, Lr, tr, pr) {
        let Kr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Cr = () => {};
        const kr = () => Cr(),
          Sr = rr[Lr];
        if (Sr && void 0 !== Sr[br]) return Kr = Kr && !1 === this.isTriggering, tr === sr.ADD && Kr && Sr.forEach(((rr, Lr) => {
          pr(rr, Lr)
        })), this.addCallback(Sr[br], tr, pr);
        {
          let sr;
          return sr = this.addCallback(rr[br], Lr, ((rr, Lr) => {
            null !== rr && void 0 !== rr && (sr(), Cr = this.addCallback(rr[br], tr, pr))
          })), Cr = sr, kr
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(rr, Lr, tr) {
        let pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        pr = pr && !1 === this.isTriggering;
        const sr = rr[Lr];
        return pr && null !== sr && void 0 !== sr && tr(sr, void 0), this.addCallback(rr[br], Lr, tr)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const rr = arguments.length <= 0 ? void 0 : arguments[0],
            Lr = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(rr[br], sr.REPLACE, Lr)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sr.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sr.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      ZY() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sr.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sr.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      FW() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sr.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sr.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(rr, Lr, tr) {
        let pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Kr = rr.constructor[Symbol.metadata];
        tr || (tr = Object.keys(Kr).filter((rr => !isNaN(Number(rr)))).map((rr => Kr[rr].name)));
        const Cr = () => {
          for (const pr of tr) {
            const tr = rr[pr];
            void 0 !== tr && (Lr[pr] = tr)
          }
        };
        return pr && Cr(), this.addCallback(rr[br], sr.REPLACE, Cr)
      }
      UW(rr) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Lr = 0, tr = rr.length; Lr < tr; Lr++) {
          const tr = rr[Lr],
            pr = tr.refId,
            Kr = tr.ref,
            Cr = this.callbacks[pr];
          if (Cr) {
            if ((tr.op & sr.DELETE) === sr.DELETE && Fp.isSchema(tr.previousValue)) {
              const rr = tr.previousValue[br],
                Lr = this.callbacks[rr]?.[sr.DELETE];
              if (Lr)
                for (let tr = Lr.length - 1; tr >= 0; tr--) try {
                  Lr[tr]()
                } catch (bs) {
                  console.error(bs)
                }
            }
            if (Fp.isSchema(Kr)) {
              if (!this.uniqueRefIds.has(pr)) {
                const rr = Cr[sr.REPLACE];
                if (rr)
                  for (let Lr = rr.length - 1; Lr >= 0; Lr--) try {
                    rr[Lr]()
                  } catch (bs) {
                    console.error(bs)
                  }
              }
              const rr = Cr[tr.field];
              if (rr)
                for (let Lr = rr.length - 1; Lr >= 0; Lr--) try {
                  rr[Lr](tr.value, tr.previousValue)
                } catch (bs) {
                  console.error(bs)
                }
            } else {
              const rr = tr.dynamicIndex ?? tr.field;
              if ((tr.op & sr.DELETE) === sr.DELETE) {
                if (void 0 !== tr.previousValue) {
                  const Lr = Cr[sr.DELETE];
                  if (Lr)
                    for (let pr = Lr.length - 1; pr >= 0; pr--) try {
                      Lr[pr](tr.previousValue, rr)
                    } catch (bs) {
                      console.error(bs)
                    }
                }
                if ((tr.op & sr.ADD) === sr.ADD) {
                  const Lr = Cr[sr.ADD];
                  if (Lr)
                    for (let pr = Lr.length - 1; pr >= 0; pr--) try {
                      Lr[pr](tr.value, rr)
                    } catch (bs) {
                      console.error(bs)
                    }
                }
              } else if ((tr.op & sr.ADD) === sr.ADD && tr.previousValue !== tr.value) {
                const Lr = Cr[sr.ADD];
                if (Lr)
                  for (let pr = Lr.length - 1; pr >= 0; pr--) try {
                    Lr[pr](tr.value, rr)
                  } catch (bs) {
                    console.error(bs)
                  }
              }
              if (tr.value !== tr.previousValue) {
                const Lr = Cr[sr.REPLACE];
                if (Lr)
                  for (let pr = Lr.length - 1; pr >= 0; pr--) try {
                    Lr[pr](rr, tr.value)
                  } catch (bs) {
                    console.error(bs)
                  }
              }
            }
            this.uniqueRefIds.add(pr)
          }
        }
        this.isTriggering = !1
      }
    }
    const ss = {
      get(rr) {
        if (rr instanceof Qp) return new ps(rr);
        if ("gN" in rr.Xw) return new ps(rr.Xw.gN);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(rr) {
        if (rr instanceof Qp) return Ls(rr);
        if ("gN" in rr.Xw) return Ls(rr.Xw.gN);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (rr, Lr) => ts(rr, Lr)
    };
    class Ks {
      _free = [];
      _factory;
      _maxSize;
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = rr, this._maxSize = Lr.maxSize ?? 1 / 0;
        const tr = Lr.preallocate ?? 0;
        for (let pr = 0; pr < tr; pr++) this._free.push(rr())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(rr) {
        Fp.reset(rr), this._free.length < this._maxSize && this._free.push(rr)
      }
      get size() {
        return this._free.length
      }
    }

    function Cs(rr) {
      return new Ks((() => new rr), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    gL("map", {
      constructor: Kp
    }), gL("array", {
      constructor: pp
    }), gL("set", {
      constructor: bp
    }), gL("collection", {
      constructor: Cp
    })
  },
  10553: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      __addDisposableResource: () => Jr,
      __assign: () => Kr,
      __asyncDelegator: () => fr,
      __asyncGenerator: () => lr,
      __asyncValues: () => ur,
      __await: () => cr,
      __awaiter: () => Br,
      __classPrivateFieldGet: () => nr,
      __classPrivateFieldIn: () => Tr,
      __classPrivateFieldSet: () => Dr,
      __createBinding: () => er,
      __decorate: () => br,
      __disposeResources: () => Pr,
      __esDecorate: () => Sr,
      __exportStar: () => Zr,
      __extends: () => sr,
      __generator: () => ar,
      __importDefault: () => ir,
      __importStar: () => Fr,
      __makeTemplateObject: () => Hr,
      __metadata: () => qr,
      __param: () => kr,
      __propKey: () => Nr,
      __read: () => wr,
      __rest: () => Cr,
      __rewriteRelativeImportExtension: () => or,
      __runInitializers: () => Rr,
      __setFunctionName: () => yr,
      __spread: () => xr,
      __spreadArray: () => gr,
      __spreadArrays: () => jr,
      __values: () => vr,
      default: () => Or
    });
    var pr = function(rr, Lr) {
      return pr = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(rr, Lr) {
        rr.__proto__ = Lr
      } || function(rr, Lr) {
        for (var tr in Lr) Object.prototype.hasOwnProperty.call(Lr, tr) && (rr[tr] = Lr[tr])
      }, pr(rr, Lr)
    };

    function sr(rr, Lr) {
      if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Class extends value " + String(Lr) + " is not a constructor or null");

      function tr() {
        this.constructor = rr
      }
      pr(rr, Lr), rr.prototype = null === Lr ? Object.create(Lr) : (tr.prototype = Lr.prototype, new tr)
    }
    var Kr = function() {
      return Kr = Object.assign || function(rr) {
        for (var Lr, tr = 1, pr = arguments.length; tr < pr; tr++)
          for (var sr in Lr = arguments[tr]) Object.prototype.hasOwnProperty.call(Lr, sr) && (rr[sr] = Lr[sr]);
        return rr
      }, Kr.apply(this, arguments)
    };

    function Cr(rr, Lr) {
      var tr = {};
      for (var pr in rr) Object.prototype.hasOwnProperty.call(rr, pr) && Lr.indexOf(pr) < 0 && (tr[pr] = rr[pr]);
      if (null != rr && "function" === typeof Object.getOwnPropertySymbols) {
        var sr = 0;
        for (pr = Object.getOwnPropertySymbols(rr); sr < pr.length; sr++) Lr.indexOf(pr[sr]) < 0 && Object.prototype.propertyIsEnumerable.call(rr, pr[sr]) && (tr[pr[sr]] = rr[pr[sr]])
      }
      return tr
    }

    function br(rr, Lr, tr, pr) {
      var sr, Kr = arguments.length,
        Cr = Kr < 3 ? Lr : null === pr ? pr = Object.getOwnPropertyDescriptor(Lr, tr) : pr;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Cr = Reflect.decorate(rr, Lr, tr, pr);
      else
        for (var br = rr.length - 1; br >= 0; br--)(sr = rr[br]) && (Cr = (Kr < 3 ? sr(Cr) : Kr > 3 ? sr(Lr, tr, Cr) : sr(Lr, tr)) || Cr);
      return Kr > 3 && Cr && Object.defineProperty(Lr, tr, Cr), Cr
    }

    function kr(rr, Lr) {
      return function(tr, pr) {
        Lr(tr, pr, rr)
      }
    }

    function Sr(rr, Lr, tr, pr, sr, Kr) {
      function Cr(rr) {
        if (void 0 !== rr && "function" !== typeof rr) throw new TypeError("Function expected");
        return rr
      }
      for (var br, kr = pr.kind, Sr = "getter" === kr ? "get" : "setter" === kr ? "set" : "value", Rr = !Lr && rr ? pr.static ? rr : rr.prototype : null, Nr = Lr || (Rr ? Object.getOwnPropertyDescriptor(Rr, pr.name) : {}), yr = !1, qr = tr.length - 1; qr >= 0; qr--) {
        var Br = {};
        for (var ar in pr) Br[ar] = "access" === ar ? {} : pr[ar];
        for (var ar in pr.access) Br.access[ar] = pr.access[ar];
        Br.addInitializer = function(rr) {
          if (yr) throw new TypeError("Cannot add initializers after decoration has completed");
          Kr.push(Cr(rr || null))
        };
        var er = (0, tr[qr])("accessor" === kr ? {
          get: Nr.get,
          set: Nr.set
        } : Nr[Sr], Br);
        if ("accessor" === kr) {
          if (void 0 === er) continue;
          if (null === er || "object" !== typeof er) throw new TypeError("Object expected");
          (br = Cr(er.get)) && (Nr.get = br), (br = Cr(er.set)) && (Nr.set = br), (br = Cr(er.init)) && sr.unshift(br)
        } else(br = Cr(er)) && ("field" === kr ? sr.unshift(br) : Nr[Sr] = br)
      }
      Rr && Object.defineProperty(Rr, pr.name, Nr), yr = !0
    }

    function Rr(rr, Lr, tr) {
      for (var pr = arguments.length > 2, sr = 0; sr < Lr.length; sr++) tr = pr ? Lr[sr].call(rr, tr) : Lr[sr].call(rr);
      return pr ? tr : void 0
    }

    function Nr(rr) {
      return "symbol" === typeof rr ? rr : "".concat(rr)
    }

    function yr(rr, Lr, tr) {
      return "symbol" === typeof Lr && (Lr = Lr.description ? "[".concat(Lr.description, "]") : ""), Object.defineProperty(rr, "name", {
        configurable: !0,
        value: tr ? "".concat(tr, " ", Lr) : Lr
      })
    }

    function qr(rr, Lr) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(rr, Lr)
    }

    function Br(rr, Lr, tr, pr) {
      return new(tr || (tr = Promise))((function(sr, Kr) {
        function Cr(rr) {
          try {
            kr(pr.next(rr))
          } catch (Lr) {
            Kr(Lr)
          }
        }

        function br(rr) {
          try {
            kr(pr.throw(rr))
          } catch (Lr) {
            Kr(Lr)
          }
        }

        function kr(rr) {
          var Lr;
          rr.done ? sr(rr.value) : (Lr = rr.value, Lr instanceof tr ? Lr : new tr((function(rr) {
            rr(Lr)
          }))).then(Cr, br)
        }
        kr((pr = pr.apply(rr, Lr || [])).next())
      }))
    }

    function ar(rr, Lr) {
      var tr, pr, sr, Kr = {
          label: 0,
          sent: function() {
            if (1 & sr[0]) throw sr[1];
            return sr[1]
          },
          trys: [],
          ops: []
        },
        Cr = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Cr.next = br(0), Cr.throw = br(1), Cr.return = br(2), "function" === typeof Symbol && (Cr[Symbol.iterator] = function() {
        return this
      }), Cr;

      function br(br) {
        return function(kr) {
          return function(br) {
            if (tr) throw new TypeError("Generator is already executing.");
            for (; Cr && (Cr = 0, br[0] && (Kr = 0)), Kr;) try {
              if (tr = 1, pr && (sr = 2 & br[0] ? pr.return : br[0] ? pr.throw || ((sr = pr.return) && sr.call(pr), 0) : pr.next) && !(sr = sr.call(pr, br[1])).done) return sr;
              switch (pr = 0, sr && (br = [2 & br[0], sr.value]), br[0]) {
                case 0:
                case 1:
                  sr = br;
                  break;
                case 4:
                  return Kr.label++, {
                    value: br[1],
                    done: !1
                  };
                case 5:
                  Kr.label++, pr = br[1], br = [0];
                  continue;
                case 7:
                  br = Kr.ops.pop(), Kr.trys.pop();
                  continue;
                default:
                  if (!(sr = (sr = Kr.trys).length > 0 && sr[sr.length - 1]) && (6 === br[0] || 2 === br[0])) {
                    Kr = 0;
                    continue
                  }
                  if (3 === br[0] && (!sr || br[1] > sr[0] && br[1] < sr[3])) {
                    Kr.label = br[1];
                    break
                  }
                  if (6 === br[0] && Kr.label < sr[1]) {
                    Kr.label = sr[1], sr = br;
                    break
                  }
                  if (sr && Kr.label < sr[2]) {
                    Kr.label = sr[2], Kr.ops.push(br);
                    break
                  }
                  sr[2] && Kr.ops.pop(), Kr.trys.pop();
                  continue
              }
              br = Lr.call(rr, Kr)
            } catch (kr) {
              br = [6, kr], pr = 0
            } finally {
              tr = sr = 0
            }
            if (5 & br[0]) throw br[1];
            return {
              value: br[0] ? br[1] : void 0,
              done: !0
            }
          }([br, kr])
        }
      }
    }
    var er = Object.create ? function(rr, Lr, tr, pr) {
      void 0 === pr && (pr = tr);
      var sr = Object.getOwnPropertyDescriptor(Lr, tr);
      sr && !("get" in sr ? !Lr.__esModule : sr.writable || sr.configurable) || (sr = {
        enumerable: !0,
        get: function() {
          return Lr[tr]
        }
      }), Object.defineProperty(rr, pr, sr)
    } : function(rr, Lr, tr, pr) {
      void 0 === pr && (pr = tr), rr[pr] = Lr[tr]
    };

    function Zr(rr, Lr) {
      for (var tr in rr) "default" === tr || Object.prototype.hasOwnProperty.call(Lr, tr) || er(Lr, rr, tr)
    }

    function vr(rr) {
      var Lr = "function" === typeof Symbol && Symbol.iterator,
        tr = Lr && rr[Lr],
        pr = 0;
      if (tr) return tr.call(rr);
      if (rr && "number" === typeof rr.length) return {
        next: function() {
          return rr && pr >= rr.length && (rr = void 0), {
            value: rr && rr[pr++],
            done: !rr
          }
        }
      };
      throw new TypeError(Lr ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function wr(rr, Lr) {
      var tr = "function" === typeof Symbol && rr[Symbol.iterator];
      if (!tr) return rr;
      var pr, sr, Kr = tr.call(rr),
        Cr = [];
      try {
        for (;
          (void 0 === Lr || Lr-- > 0) && !(pr = Kr.next()).done;) Cr.push(pr.value)
      } catch (br) {
        sr = {
          error: br
        }
      } finally {
        try {
          pr && !pr.done && (tr = Kr.return) && tr.call(Kr)
        } finally {
          if (sr) throw sr.error
        }
      }
      return Cr
    }

    function xr() {
      for (var rr = [], Lr = 0; Lr < arguments.length; Lr++) rr = rr.concat(wr(arguments[Lr]));
      return rr
    }

    function jr() {
      for (var rr = 0, Lr = 0, tr = arguments.length; Lr < tr; Lr++) rr += arguments[Lr].length;
      var pr = Array(rr),
        sr = 0;
      for (Lr = 0; Lr < tr; Lr++)
        for (var Kr = arguments[Lr], Cr = 0, br = Kr.length; Cr < br; Cr++, sr++) pr[sr] = Kr[Cr];
      return pr
    }

    function gr(rr, Lr, tr) {
      if (tr || 2 === arguments.length)
        for (var pr, sr = 0, Kr = Lr.length; sr < Kr; sr++) !pr && sr in Lr || (pr || (pr = Array.prototype.slice.call(Lr, 0, sr)), pr[sr] = Lr[sr]);
      return rr.concat(pr || Array.prototype.slice.call(Lr))
    }

    function cr(rr) {
      return this instanceof cr ? (this.v = rr, this) : new cr(rr)
    }

    function lr(rr, Lr, tr) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var pr, sr = tr.apply(rr, Lr || []),
        Kr = [];
      return pr = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Cr("next"), Cr("throw"), Cr("return", (function(rr) {
        return function(Lr) {
          return Promise.resolve(Lr).then(rr, Sr)
        }
      })), pr[Symbol.asyncIterator] = function() {
        return this
      }, pr;

      function Cr(rr, Lr) {
        sr[rr] && (pr[rr] = function(Lr) {
          return new Promise((function(tr, pr) {
            Kr.push([rr, Lr, tr, pr]) > 1 || br(rr, Lr)
          }))
        }, Lr && (pr[rr] = Lr(pr[rr])))
      }

      function br(rr, Lr) {
        try {
          (tr = sr[rr](Lr)).value instanceof cr ? Promise.resolve(tr.value.v).then(kr, Sr) : Rr(Kr[0][2], tr)
        } catch (pr) {
          Rr(Kr[0][3], pr)
        }
        var tr
      }

      function kr(rr) {
        br("next", rr)
      }

      function Sr(rr) {
        br("throw", rr)
      }

      function Rr(rr, Lr) {
        rr(Lr), Kr.shift(), Kr.length && br(Kr[0][0], Kr[0][1])
      }
    }

    function fr(rr) {
      var Lr, tr;
      return Lr = {}, pr("next"), pr("throw", (function(rr) {
        throw rr
      })), pr("return"), Lr[Symbol.iterator] = function() {
        return this
      }, Lr;

      function pr(pr, sr) {
        Lr[pr] = rr[pr] ? function(Lr) {
          return (tr = !tr) ? {
            value: cr(rr[pr](Lr)),
            done: !1
          } : sr ? sr(Lr) : Lr
        } : sr
      }
    }

    function ur(rr) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Lr, tr = rr[Symbol.asyncIterator];
      return tr ? tr.call(rr) : (rr = vr(rr), Lr = {}, pr("next"), pr("throw"), pr("return"), Lr[Symbol.asyncIterator] = function() {
        return this
      }, Lr);

      function pr(tr) {
        Lr[tr] = rr[tr] && function(Lr) {
          return new Promise((function(pr, sr) {
            (function(rr, Lr, tr, pr) {
              Promise.resolve(pr).then((function(Lr) {
                rr({
                  value: Lr,
                  done: tr
                })
              }), Lr)
            })(pr, sr, (Lr = rr[tr](Lr)).done, Lr.value)
          }))
        }
      }
    }

    function Hr(rr, Lr) {
      return Object.defineProperty ? Object.defineProperty(rr, "raw", {
        value: Lr
      }) : rr.raw = Lr, rr
    }
    var Er = Object.create ? function(rr, Lr) {
        Object.defineProperty(rr, "default", {
          enumerable: !0,
          value: Lr
        })
      } : function(rr, Lr) {
        rr.default = Lr
      },
      Yr = function(rr) {
        return Yr = Object.getOwnPropertyNames || function(rr) {
          var Lr = [];
          for (var tr in rr) Object.prototype.hasOwnProperty.call(rr, tr) && (Lr[Lr.length] = tr);
          return Lr
        }, Yr(rr)
      };

    function Fr(rr) {
      if (rr && rr.__esModule) return rr;
      var Lr = {};
      if (null != rr)
        for (var tr = Yr(rr), pr = 0; pr < tr.length; pr++) "default" !== tr[pr] && er(Lr, rr, tr[pr]);
      return Er(Lr, rr), Lr
    }

    function ir(rr) {
      return rr && rr.__esModule ? rr : {
        default: rr
      }
    }

    function nr(rr, Lr, tr, pr) {
      if ("a" === tr && !pr) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Lr ? rr !== Lr || !pr : !Lr.has(rr)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === tr ? pr : "a" === tr ? pr.call(rr) : pr ? pr.value : Lr.get(rr)
    }

    function Dr(rr, Lr, tr, pr, sr) {
      if ("m" === pr) throw new TypeError("Private method is not writable");
      if ("a" === pr && !sr) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Lr ? rr !== Lr || !sr : !Lr.has(rr)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === pr ? sr.call(rr, tr) : sr ? sr.value = tr : Lr.set(rr, tr), tr
    }

    function Tr(rr, Lr) {
      if (null === Lr || "object" !== typeof Lr && "function" !== typeof Lr) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof rr ? Lr === rr : rr.has(Lr)
    }

    function Jr(rr, Lr, tr) {
      if (null !== Lr && void 0 !== Lr) {
        if ("object" !== typeof Lr && "function" !== typeof Lr) throw new TypeError("Object expected.");
        var pr, sr;
        if (tr) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          pr = Lr[Symbol.asyncDispose]
        }
        if (void 0 === pr) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          pr = Lr[Symbol.dispose], tr && (sr = pr)
        }
        if ("function" !== typeof pr) throw new TypeError("Object not disposable.");
        sr && (pr = function() {
          try {
            sr.call(this)
          } catch (rr) {
            return Promise.reject(rr)
          }
        }), rr.stack.push({
          value: Lr,
          dispose: pr,
          async: tr
        })
      } else tr && rr.stack.push({
        async: !0
      });
      return Lr
    }
    var Wr = "function" === typeof SuppressedError ? SuppressedError : function(rr, Lr, tr) {
      var pr = new Error(tr);
      return pr.name = "SuppressedError", pr.error = rr, pr.suppressed = Lr, pr
    };

    function Pr(rr) {
      function Lr(Lr) {
        rr.error = rr.hasError ? new Wr(Lr, rr.error, "An error was suppressed during disposal.") : Lr, rr.hasError = !0
      }
      var tr, pr = 0;
      return function sr() {
        for (; tr = rr.stack.pop();) try {
          if (!tr.async && 1 === pr) return pr = 0, rr.stack.push(tr), Promise.resolve().then(sr);
          if (tr.dispose) {
            var Kr = tr.dispose.call(tr.value);
            if (tr.async) return pr |= 2, Promise.resolve(Kr).then(sr, (function(rr) {
              return Lr(rr), sr()
            }))
          } else pr |= 1
        } catch (Cr) {
          Lr(Cr)
        }
        if (1 === pr) return rr.hasError ? Promise.reject(rr.error) : Promise.resolve();
        if (rr.hasError) throw rr.error
      }()
    }

    function or(rr, Lr) {
      return "string" === typeof rr && /^\.\.?\//.test(rr) ? rr.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(rr, tr, pr, sr, Kr) {
        return tr ? Lr ? ".jsx" : ".js" : !pr || sr && Kr ? pr + sr + "." + Kr.toLowerCase() + "js" : rr
      })) : rr
    }
    const Or = {
      __extends: sr,
      __assign: Kr,
      __rest: Cr,
      __decorate: br,
      __param: kr,
      __esDecorate: Sr,
      __runInitializers: Rr,
      __propKey: Nr,
      __setFunctionName: yr,
      __metadata: qr,
      __awaiter: Br,
      __generator: ar,
      __createBinding: er,
      __exportStar: Zr,
      __values: vr,
      __read: wr,
      __spread: xr,
      __spreadArrays: jr,
      __spreadArray: gr,
      __await: cr,
      __asyncGenerator: lr,
      __asyncDelegator: fr,
      __asyncValues: ur,
      __makeTemplateObject: Hr,
      __importStar: Fr,
      __importDefault: ir,
      __classPrivateFieldGet: nr,
      __classPrivateFieldSet: Dr,
      __classPrivateFieldIn: Tr,
      __addDisposableResource: Jr,
      __disposeResources: Pr,
      __rewriteRelativeImportExtension: or
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);