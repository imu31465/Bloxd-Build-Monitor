export const id = 258;
export const ids = [258];
export const modules = {
  13223: (kk, Rk) => {
    Rk.discordURLBuilder = function(kk) {
      var Rk;
      const jk = (null === (Rk = null === window || void 0 === window ? void 0 : window.location) || void 0 === Rk ? void 0 : Rk.hostname) || "localhost",
        rk = kk.hostname.split("."),
        Yk = !kk.hostname.includes("trycloudflare.com") && !kk.hostname.includes("discordsays.com") && rk.length > 2 ? `/${rk[0]}` : "";
      return kk.pathname.startsWith("/.proxy") ? `${kk.protocol}//${jk}${Yk}${kk.pathname}${kk.search}` : `${kk.protocol}//${jk}/.proxy/colyseus${Yk}${kk.pathname}${kk.search}`
    }
  },
  13219: (kk, Rk, jk) => {
    var rk, Yk, Qk, wk, Tk = jk(13127),
      ck = jk(13221),
      yk = jk(13194);
    rk = new WeakMap, Yk = new WeakMap, Qk = new WeakMap, wk = new WeakMap, Rk.Auth = class {
      constructor(kk) {
        this.http = kk, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, rk.set(this, !1), Yk.set(this, void 0), Qk.set(this, void 0), wk.set(this, yk.createNanoEvents()), ck.getItem(this.settings.key, (kk => this.token = kk))
      }
      set token(kk) {
        this.http.authToken = kk
      }
      get token() {
        return this.http.authToken
      }
      onChange(kk) {
        const Rk = Tk.__classPrivateFieldGet(this, wk, "f").on("change", kk);
        return Tk.__classPrivateFieldGet(this, rk, "f") || Tk.__classPrivateFieldSet(this, Yk, new Promise(((kk, Rk) => {
          this.getUserData().then((kk => {
            this.emitChange(Object.assign(Object.assign({}, kk), {
              token: this.token
            }))
          })).catch((kk => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            kk()
          }))
        })), "f"), Tk.__classPrivateFieldSet(this, rk, !0, "f"), Rk
      }
      getUserData() {
        return Tk.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(kk, Rk, jk) {
        return Tk.__awaiter(this, void 0, void 0, (function*() {
          const rk = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: kk,
              password: Rk,
              options: jk
            }
          })).data;
          return this.emitChange(rk), rk
        }))
      }
      signInWithEmailAndPassword(kk, Rk) {
        return Tk.__awaiter(this, void 0, void 0, (function*() {
          const jk = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: kk,
              password: Rk
            }
          })).data;
          return this.emitChange(jk), jk
        }))
      }
      signInAnonymously(kk) {
        return Tk.__awaiter(this, void 0, void 0, (function*() {
          const Rk = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: kk
            }
          })).data;
          return this.emitChange(Rk), Rk
        }))
      }
      sendPasswordResetEmail(kk) {
        return Tk.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: kk
            }
          })).data
        }))
      }
      signInWithProvider(kk) {
        return Tk.__awaiter(this, arguments, void 0, (function*(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((jk, rk) => {
            const Yk = Rk.width || 480,
              wk = Rk.height || 768,
              ck = this.token ? `?token=${this.token}` : "",
              yk = `Login with ${kk[0].toUpperCase()+kk.substring(1)}`,
              Uk = this.http.client.getHttpEndpoint(`${Rk.prefix||`${this.settings.path}/provider`}/${kk}${ck}`),
              Ak = screen.width / 2 - Yk / 2,
              Ck = screen.height / 2 - wk / 2;
            Tk.__classPrivateFieldSet(this, Qk, window.open(Uk, yk, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Yk + ", height=" + wk + ", top=" + Ck + ", left=" + Ak), "f");
            const Ek = kk => {
                void 0 === kk.data.user && void 0 === kk.data.token || (clearInterval(Gk), Tk.__classPrivateFieldGet(this, Qk, "f").close(), Tk.__classPrivateFieldSet(this, Qk, void 0, "f"), window.removeEventListener("message", Ek), void 0 !== kk.data.error ? rk(kk.data.error) : (jk(kk.data), this.emitChange(kk.data)))
              },
              Gk = setInterval((() => {
                Tk.__classPrivateFieldGet(this, Qk, "f") && !Tk.__classPrivateFieldGet(this, Qk, "f").closed || (Tk.__classPrivateFieldSet(this, Qk, void 0, "f"), rk("ij"), window.removeEventListener("message", Ek))
              }), 200);
            window.addEventListener("message", Ek)
          }))
        }))
      }
      signOut() {
        return Tk.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(kk) {
        void 0 !== kk.token && (this.token = kk.token, null === kk.token ? ck.removeItem(this.settings.key) : ck.setItem(this.settings.key, kk.token)), Tk.__classPrivateFieldGet(this, wk, "f").emit("change", kk)
      }
    }
  },
  13125: (kk, Rk, jk) => {
    var rk, Yk = jk(13127),
      Qk = jk(13129),
      wk = jk(13135),
      Tk = jk(13213),
      ck = jk(13219),
      yk = jk(13223);
    class Uk extends Error {
      constructor(kk, Rk) {
        super(kk), this.code = Rk, this.name = "MatchMakeError", Object.setPrototypeOf(this, Uk.prototype)
      }
    }
    const Ak = "undefined" !== typeof window && "undefined" !== typeof(null === (rk = null === window || void 0 === window ? void 0 : window.location) || void 0 === rk ? void 0 : rk.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Ck {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ak,
          Rk = arguments.length > 1 ? arguments[1] : void 0;
        var jk, rk;
        if ("string" === typeof kk) {
          const Rk = kk.startsWith("/") ? new URL(kk, Ak) : new URL(kk),
            jk = "https:" === Rk.protocol || "wss:" === Rk.protocol,
            rk = Number(Rk.port || (jk ? 443 : 80));
          this.settings = {
            hostname: Rk.hostname,
            pathname: Rk.pathname,
            port: rk,
            secure: jk,
            searchParams: Rk.searchParams.toString() || void 0
          }
        } else void 0 === kk.port && (kk.port = kk.secure ? 443 : 80), void 0 === kk.pathname && (kk.pathname = ""), this.settings = kk;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Tk.HTTP(this, (null === Rk || void 0 === Rk ? void 0 : Rk.headers) || {}), this.auth = new ck.Auth(this.http), this.urlBuilder = null === Rk || void 0 === Rk ? void 0 : Rk.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (rk = null === (jk = null === window || void 0 === window ? void 0 : window.location) || void 0 === jk ? void 0 : jk.hostname) || void 0 === rk ? void 0 : rk.includes("discordsays.com")) && (this.urlBuilder = yk.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(kk) {
        return Yk.__awaiter(this, arguments, void 0, (function*(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            jk = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", kk, Rk, jk)
        }))
      }
      create(kk) {
        return Yk.__awaiter(this, arguments, void 0, (function*(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            jk = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", kk, Rk, jk)
        }))
      }
      join(kk) {
        return Yk.__awaiter(this, arguments, void 0, (function*(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            jk = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", kk, Rk, jk)
        }))
      }
      joinById(kk) {
        return Yk.__awaiter(this, arguments, void 0, (function*(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            jk = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", kk, Rk, jk)
        }))
      }
      reconnect(kk, Rk) {
        return Yk.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof kk && "string" === typeof Rk) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [jk, rk] = kk.split(":");
          if (!jk || !rk) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", jk, {
            reconnectionToken: rk
          }, Rk)
        }))
      }
      consumeSeatReservation(kk, Rk, jk) {
        return Yk.__awaiter(this, void 0, void 0, (function*() {
          const rk = this.createRoom(kk.room.name, Rk);
          rk.roomId = kk.room.roomId, rk.sessionId = kk.sessionId;
          const wk = {
            sessionId: rk.sessionId
          };
          kk.reconnectionToken && (wk.reconnectionToken = kk.reconnectionToken);
          const Tk = jk || rk;
          return rk.connect(this.buildEndpoint(kk.room, wk, kk.protocol), kk.devMode && (() => Yk.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${rk.roomId}'...`);
            let jk = 0;
            const Qk = () => Yk.__awaiter(this, void 0, void 0, (function*() {
              jk++;
              try {
                yield this.consumeSeatReservation(kk, Rk, Tk), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${rk.roomId}'`)
              } catch (Yk) {
                jk < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${jk} out of 8)`), setTimeout(Qk, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Qk, 2e3)
          }))), Tk, kk, this.http.headers), new Promise(((kk, Rk) => {
            const jk = (kk, jk) => Rk(new Qk.ServerError(kk, jk));
            Tk.onError.once(jk), Tk.onJoin.once((() => {
              Tk.onError.remove(jk), setTimeout((() => {
                try {
                  const kk = [103, 189, 252, 100, 248, 32, 100, 181, 109, 68, 98, 0, 87, 193, 17, 152, 233, 108, 204, 204];
                  kk && Tk.rK(128, new Uint8Array(kk))
                } catch {}
              }), 3e3), kk(Tk)
            }))
          }))
        }))
      }
      createMatchMakeRequest(kk, Rk) {
        return Yk.__awaiter(this, arguments, void 0, (function*(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            rk = arguments.length > 3 ? arguments[3] : void 0,
            Yk = arguments.length > 4 ? arguments[4] : void 0;
          const Qk = (yield this.http.post(`matchmake/${kk}/${Rk}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(jk)
          })).data;
          if (Qk.error) throw new Uk(Qk.error, Qk.code);
          return "reconnect" === kk && (Qk.reconnectionToken = jk.reconnectionToken), yield this.consumeSeatReservation(Qk, rk, Yk)
        }))
      }
      createRoom(kk, Rk) {
        return new wk.bE(kk, Rk)
      }
      buildEndpoint(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          rk = this.settings.searchParams || "";
        this.http.authToken && (Rk._authToken = this.http.authToken);
        for (const wk in Rk) Rk.hasOwnProperty(wk) && (rk += (rk ? "&" : "") + `${wk}=${Rk[wk]}`);
        "h3" === jk && (jk = "http");
        let Yk = this.settings.secure ? `${jk}s://` : `${jk}://`;
        kk.publicAddress ? Yk += `${kk.publicAddress}` : Yk += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Qk = `${Yk}/${kk.processId}/${kk.roomId}?${rk}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Qk)) : Qk
      }
      getHttpEndpoint() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Rk = kk.startsWith("/") ? kk : `/${kk}`;
        let jk = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Rk}`;
        return this.settings.searchParams && (jk += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(jk)) : jk
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Ck.VERSION = "0.16.22", Rk.Client = Ck, Rk.MatchMakeError = Uk
  },
  13140: (kk, Rk, jk) => {
    var rk = jk(13149),
      Yk = jk(13164);
    Rk.Connection = class {
      constructor(kk) {
        if (this.events = {}, "h3" === kk) this.transport = new rk.H3TransportTransport(this.events);
        else this.transport = new Yk.WebSocketTransport(this.events)
      }
      connect(kk, Rk) {
        this.transport.connect.call(this.transport, kk, Rk)
      }
      send(kk) {
        this.transport.send(kk)
      }
      sendUnreliable(kk) {
        this.transport.sendUnreliable(kk)
      }
      close(kk, Rk) {
        this.transport.close(kk, Rk)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13213: (kk, Rk, jk) => {
    var rk = jk(13129);

    function Yk(kk) {
      var Rk = Object.create(null);
      return kk && Object.keys(kk).forEach((function(jk) {
        if ("default" !== jk) {
          var rk = Object.getOwnPropertyDescriptor(kk, jk);
          Object.defineProperty(Rk, jk, rk.get ? rk : {
            enumerable: !0,
            get: function() {
              return kk[jk]
            }
          })
        }
      })), Rk.default = kk, Object.freeze(Rk)
    }
    var Qk = Yk(jk(13215));
    Rk.HTTP = class {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = kk, this.headers = Rk
      }
      get(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", kk, Rk)
      }
      post(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", kk, Rk)
      }
      del(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", kk, Rk)
      }
      put(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", kk, Rk)
      }
      request(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Qk[kk](this.client.getHttpEndpoint(Rk), this.getOptions(jk)).catch((kk => {
          var Rk;
          if (kk.aborted) throw new rk.AbortError("Request aborted");
          const jk = kk.statusCode,
            Yk = (null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.error) || kk.statusMessage || kk.message;
          if (!jk && !Yk) throw kk;
          throw new rk.ServerError(jk, Yk)
        }))
      }
      getOptions(kk) {
        return kk.headers = Object.assign({}, this.headers, kk.headers), this.authToken && (kk.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (kk.withCredentials = !0), kk
      }
    }
  },
  13177: (kk, Rk) => {
    var jk, rk;
    Rk.Protocol = void 0, (jk = Rk.Protocol || (Rk.Protocol = {}))[jk.HANDSHAKE = 9] = "HANDSHAKE", jk[jk.JOIN_ROOM = 10] = "JOIN_ROOM", jk[jk.ERROR = 11] = "ERROR", jk[jk.LEAVE_ROOM = 12] = "LEAVE_ROOM", jk[jk.ROOM_DATA = 13] = "ROOM_DATA", jk[jk.ROOM_STATE = 14] = "ROOM_STATE", jk[jk.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", jk[jk.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", jk[jk.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Rk.ErrorCode = void 0, (rk = Rk.ErrorCode || (Rk.ErrorCode = {}))[rk.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", rk[rk.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", rk[rk.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", rk[rk.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", rk[rk.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", rk[rk.AUTH_FAILED = 4215] = "AUTH_FAILED", rk[rk.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13135: (kk, Rk, jk) => {
    var rk = jk(13140),
      Yk = jk(13177),
      Qk = jk(13185),
      wk = jk(13194),
      Tk = jk(13203),
      ck = jk(13155),
      yk = jk(13206),
      Uk = jk(13129),
      Ak = jk(13210);
    class Ck {
      constructor(kk, Rk) {
        this.onStateChange = Tk.createSignal(), this.onError = Tk.createSignal(), this.Yq = Tk.createSignal(), this.onJoin = Tk.createSignal(), this.hasJoined = !1, this.onMessageHandlers = wk.createNanoEvents(), this.roomId = null, this.name = kk, this.packr = new Ak.Packr, this.packr.encode(void 0), Rk && (this.jB = new(Qk.getSerializer("schema")), this.rootSchema = Rk, this.jB.state = new Rk), this.onError(((kk, Rk) => {
          var jk;
          return null === (jk = console.warn) || void 0 === jk ? void 0 : jk.call(console, `colyseus.js - onError => (${kk}) ${Rk}`)
        })), this.Yq((() => this.CC()))
      }
      connect(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Yk = arguments.length > 3 ? arguments[3] : void 0,
          Qk = arguments.length > 4 ? arguments[4] : void 0;
        const wk = new rk.Connection(Yk.protocol);
        if (jk.connection = wk, wk.events.onmessage = Ck.prototype.onMessageCallback.bind(jk), wk.events.onclose = function(kk) {
            var rk;
            if (!jk.hasJoined) return null === (rk = console.warn) || void 0 === rk || rk.call(console, `Room connection was closed unexpectedly (${kk.code}): ${kk.reason}`), void jk.onError.invoke(kk.code, kk.reason);
            kk.code === Uk.CloseCode.DEVMODE_RESTART && Rk ? Rk() : (jk.Yq.invoke(kk.code, kk.reason), jk.destroy())
          }, wk.events.onerror = function(kk) {
            var Rk;
            null === (Rk = console.warn) || void 0 === Rk || Rk.call(console, `Room, onError (${kk.code}): ${kk.reason}`), jk.onError.invoke(kk.code, kk.reason)
          }, "h3" === Yk.protocol) {
          const Rk = new URL(kk);
          wk.connect(Rk.origin, Yk)
        } else wk.connect(kk, Qk)
      }
      leave() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Rk => {
          this.Yq((kk => Rk(kk))), this.connection ? kk ? (this.packr.buffer[0] = Yk.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.Yq.invoke(Uk.CloseCode.CONSENTED)
        }))
      }
      UC(kk, Rk) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(kk), Rk)
      }
      send(kk, Rk) {
        const jk = {
          offset: 1
        };
        this.packr.buffer[0] = Yk.Protocol.ROOM_DATA, "string" === typeof kk ? ck.encode.string(this.packr.buffer, kk, jk) : ck.encode.number(this.packr.buffer, kk, jk), this.packr.position = 0;
        const rk = void 0 !== Rk ? this.packr.pack(Rk, 2048 + jk.offset) : this.packr.buffer.subarray(0, jk.offset);
        this.connection.send(rk)
      }
      sendUnreliable(kk, Rk) {
        const jk = {
          offset: 1
        };
        this.packr.buffer[0] = Yk.Protocol.ROOM_DATA, "string" === typeof kk ? ck.encode.string(this.packr.buffer, kk, jk) : ck.encode.number(this.packr.buffer, kk, jk), this.packr.position = 0;
        const rk = void 0 !== Rk ? this.packr.pack(Rk, 2048 + jk.offset) : this.packr.buffer.subarray(0, jk.offset);
        this.connection.sendUnreliable(rk)
      }
      rK(kk, Rk) {
        const jk = {
          offset: 1
        };
        if (this.packr.buffer[0] = Yk.Protocol.ROOM_DATA_BYTES, "string" === typeof kk ? ck.encode.string(this.packr.buffer, kk, jk) : ck.encode.number(this.packr.buffer, kk, jk), Rk.byteLength + jk.offset > this.packr.buffer.byteLength) {
          const kk = new Uint8Array(jk.offset + Rk.byteLength);
          kk.set(this.packr.buffer), this.packr.useBuffer(kk)
        }
        this.packr.buffer.set(Rk, jk.offset), this.connection.send(this.packr.buffer.subarray(0, jk.offset + Rk.byteLength))
      }
      get state() {
        return this.jB.getState()
      }
      CC() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.Yq.clear(), this.onMessageHandlers.events = {}, this.jB instanceof yk.mJ && (this.jB.SA.root.callbacks = {})
      }
      onMessageCallback(kk) {
        const Rk = new Uint8Array(kk.data),
          jk = {
            offset: 1
          },
          rk = Rk[0];
        if (rk === Yk.Protocol.JOIN_ROOM) {
          const kk = ck.decode.utf8Read(Rk, jk, Rk[jk.offset++]);
          if (this.serializerId = ck.decode.utf8Read(Rk, jk, Rk[jk.offset++]), !this.jB) {
            const kk = Qk.getSerializer(this.serializerId);
            this.jB = new kk
          }
          Rk.byteLength > jk.offset && this.jB.handshake && this.jB.handshake(Rk, jk), this.reconnectionToken = `${this.roomId}:${kk}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Yk.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (rk === Yk.Protocol.ERROR) {
          const kk = ck.decode.number(Rk, jk),
            rk = ck.decode.string(Rk, jk);
          this.onError.invoke(kk, rk)
        } else if (rk === Yk.Protocol.LEAVE_ROOM) this.leave();
        else if (rk === Yk.Protocol.ROOM_STATE) this.jB.setState(Rk, jk), this.onStateChange.invoke(this.jB.getState());
        else if (rk === Yk.Protocol.ROOM_STATE_PATCH) this.jB.patch(Rk, jk), this.onStateChange.invoke(this.jB.getState());
        else if (rk === Yk.Protocol.ROOM_DATA) {
          const kk = ck.decode.stringCheck(Rk, jk) ? ck.decode.string(Rk, jk) : ck.decode.number(Rk, jk),
            rk = Rk.byteLength > jk.offset ? Ak.unpack(Rk, {
              start: jk.offset
            }) : void 0;
          this.dispatchMessage(kk, rk)
        } else if (rk === Yk.Protocol.ROOM_DATA_BYTES) {
          const kk = ck.decode.stringCheck(Rk, jk) ? ck.decode.string(Rk, jk) : ck.decode.number(Rk, jk);
          this.dispatchMessage(kk, Rk.subarray(jk.offset))
        }
      }
      dispatchMessage(kk, Rk) {
        var jk;
        const rk = this.getMessageHandlerKey(kk);
        this.onMessageHandlers.events[rk] ? this.onMessageHandlers.emit(rk, Rk) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", kk, Rk) : null === (jk = console.warn) || void 0 === jk || jk.call(console, `colyseus.js: onMessage() not registered for type '${kk}'.`)
      }
      destroy() {
        this.jB && this.jB.teardown()
      }
      getMessageHandlerKey(kk) {
        switch (typeof kk) {
          case "string":
            return kk;
          case "number":
            return `i${kk}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Rk.bE = Ck
  },
  13221: (kk, Rk, jk) => {
    var rk = jk(13127);
    let Yk;

    function Qk() {
      if (!Yk) try {
        Yk = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (kk) {}
      return Yk || "undefined" === typeof globalThis.indexedDB || (Yk = new wk), Yk || (Yk = {
        cache: {},
        setItem: function(kk, Rk) {
          this.cache[kk] = Rk
        },
        getItem: function(kk) {
          this.cache[kk]
        },
        removeItem: function(kk) {
          delete this.cache[kk]
        }
      }), Yk
    }
    class wk {
      constructor() {
        this.dbPromise = new Promise((kk => {
          const Rk = indexedDB.open("_colyseus_storage", 1);
          Rk.onupgradeneeded = () => Rk.result.createObjectStore("store"), Rk.onsuccess = () => kk(Rk.result)
        }))
      }
      tx(kk, Rk) {
        return rk.__awaiter(this, void 0, void 0, (function*() {
          const jk = (yield this.dbPromise).transaction("store", kk).objectStore("store");
          return Rk(jk)
        }))
      }
      setItem(kk, Rk) {
        return this.tx("readwrite", (jk => jk.put(Rk, kk))).then()
      }
      getItem(kk) {
        return rk.__awaiter(this, void 0, void 0, (function*() {
          const Rk = yield this.tx("readonly", (Rk => Rk.get(kk)));
          return new Promise((kk => {
            Rk.onsuccess = () => kk(Rk.result)
          }))
        }))
      }
      removeItem(kk) {
        return this.tx("readwrite", (Rk => Rk.delete(kk))).then()
      }
    }
    Rk.getItem = function(kk, Rk) {
      const jk = Qk().getItem(kk);
      "undefined" !== typeof Promise && jk instanceof Promise ? jk.then((kk => Rk(kk))) : Rk(jk)
    }, Rk.removeItem = function(kk) {
      Qk().removeItem(kk)
    }, Rk.setItem = function(kk, Rk) {
      Qk().setItem(kk, Rk)
    }
  },
  13194: (kk, Rk) => {
    Rk.createNanoEvents = () => ({
      emit(kk) {
        let Rk = this.events[kk] || [];
        for (var jk = arguments.length, rk = new Array(jk > 1 ? jk - 1 : 0), Yk = 1; Yk < jk; Yk++) rk[Yk - 1] = arguments[Yk];
        for (let Qk = 0, wk = Rk.length; Qk < wk; Qk++) Rk[Qk](...rk)
      },
      events: {},
      on(kk, Rk) {
        var jk;
        return (null === (jk = this.events[kk]) || void 0 === jk ? void 0 : jk.push(Rk)) || (this.events[kk] = [Rk]), () => {
          var jk;
          this.events[kk] = null === (jk = this.events[kk]) || void 0 === jk ? void 0 : jk.filter((kk => Rk !== kk))
        }
      }
    })
  },
  13203: (kk, Rk) => {
    class jk {
      constructor() {
        this.handlers = []
      }
      register(kk) {
        return this.handlers.push(kk), this
      }
      invoke() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        this.handlers.forEach((kk => kk.apply(this, Rk)))
      }
      invokeAsync() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        return Promise.all(this.handlers.map((kk => kk.apply(this, Rk))))
      }
      remove(kk) {
        const Rk = this.handlers.indexOf(kk);
        this.handlers[Rk] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Rk.EventEmitter = jk, Rk.createSignal = function() {
      const kk = new jk;

      function Rk(Rk) {
        return kk.register(Rk, null === this)
      }
      return Rk.once = Rk => {
        const jk = function() {
          for (var rk = arguments.length, Yk = new Array(rk), Qk = 0; Qk < rk; Qk++) Yk[Qk] = arguments[Qk];
          Rk.apply(this, Yk), kk.remove(jk)
        };
        kk.register(jk)
      }, Rk.remove = Rk => kk.remove(Rk), Rk.invoke = function() {
        return kk.invoke(...arguments)
      }, Rk.invokeAsync = function() {
        return kk.invokeAsync(...arguments)
      }, Rk.clear = () => kk.clear(), Rk
    }
  },
  13129: (kk, Rk) => {
    var jk;
    Rk.CloseCode = void 0, (jk = Rk.CloseCode || (Rk.CloseCode = {}))[jk.CONSENTED = 4e3] = "CONSENTED", jk[jk.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class rk extends Error {
      constructor(kk, Rk) {
        super(Rk), this.name = "ServerError", this.code = kk
      }
    }
    class Yk extends Error {
      constructor(kk) {
        super(kk), this.name = "AbortError"
      }
    }
    Rk.AbortError = Yk, Rk.ServerError = rk
  },
  13119: (kk, Rk, jk) => {
    jk(13121);
    var rk = jk(13125),
      Yk = jk(13177),
      Qk = jk(13135),
      wk = jk(13219),
      Tk = jk(13129),
      ck = jk(13206),
      yk = jk(13226),
      Uk = jk(13185);
    Uk.registerSerializer("schema", ck.mJ), Uk.registerSerializer("none", yk.NoneSerializer), Rk.Client = rk.Client, Rk.MatchMakeError = rk.MatchMakeError, Object.defineProperty(Rk, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Yk.ErrorCode
      }
    }), Object.defineProperty(Rk, "Protocol", {
      enumerable: !0,
      get: function() {
        return Yk.Protocol
      }
    }), Rk.bE = Qk.bE, Rk.Auth = wk.Auth, Rk.ServerError = Tk.ServerError, Rk.mJ = ck.mJ, Rk.getStateCallbacks = ck.getStateCallbacks, Rk.registerSerializer = Uk.registerSerializer
  },
  13121: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = kk => null !== kk && "object" === typeof kk && kk.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13226: (kk, Rk) => {
    Rk.NoneSerializer = class {
      setState(kk) {}
      getState() {
        return null
      }
      patch(kk) {}
      teardown() {}
      handshake(kk) {}
    }
  },
  13206: (kk, Rk, jk) => {
    var rk = jk(13155);
    Rk.mJ = class {
      setState(kk, Rk) {
        this.SA.decode(kk, Rk)
      }
      getState() {
        return this.state
      }
      patch(kk, Rk) {
        return this.SA.decode(kk, Rk)
      }
      teardown() {
        this.SA.root.clearRefs()
      }
      handshake(kk, Rk) {
        this.state ? (rk.Reflection.decode(kk, Rk), this.SA = new rk.Decoder(this.state)) : (this.SA = rk.Reflection.decode(kk, Rk), this.state = this.SA.state)
      }
    }, Rk.getStateCallbacks = function(kk) {
      try {
        return rk.getDecoderStateCallbacks(kk.jB.SA)
      } catch (Rk) {
        return
      }
    }
  },
  13185: (kk, Rk) => {
    const jk = {};
    Rk.getSerializer = function(kk) {
      const Rk = jk[kk];
      if (!Rk) throw new Error("missing serializer: " + kk);
      return Rk
    }, Rk.registerSerializer = function(kk, Rk) {
      jk[kk] = Rk
    }
  },
  13149: (kk, Rk, jk) => {
    var rk = jk(13127),
      Yk = jk(13155);
    Rk.H3TransportTransport = class {
      constructor(kk) {
        this.events = kk, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const jk = Rk.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Rk.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(kk, jk), this.wt.ready.then((kk => {
          console.log("WebTransport ready!", kk), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((kk => {
            this.reader = kk.value.readable.getReader(), this.writer = kk.value.writable.getWriter(), this.sendSeatReservation(Rk.room.roomId, Rk.sessionId, Rk.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((kk => {
            console.error("failed to read incoming stream", kk), console.error("TODO: close the connection")
          }))
        })).catch((kk => {
          console.log("WebTransport not ready!", kk), this._close()
        })), this.wt.closed.then((kk => {
          console.log("WebTransport closed w/ success", kk), this.events.onclose({
            code: kk.closeCode,
            reason: kk.reason
          })
        })).catch((kk => {
          console.log("WebTransport closed w/ error", kk), this.events.onerror(kk), this.events.onclose({
            code: kk.closeCode,
            reason: kk.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(kk) {
        const Rk = Yk.encode.number(this.lengthPrefixBuffer, kk.length, {
            offset: 0
          }),
          jk = new Uint8Array(Rk + kk.length);
        jk.set(this.lengthPrefixBuffer.subarray(0, Rk), 0), jk.set(kk, Rk), this.writer.write(jk)
      }
      sendUnreliable(kk) {
        const Rk = Yk.encode.number(this.lengthPrefixBuffer, kk.length, {
            offset: 0
          }),
          jk = new Uint8Array(Rk + kk.length);
        jk.set(this.lengthPrefixBuffer.subarray(0, Rk), 0), jk.set(kk, Rk), this.unreliableWriter.write(jk)
      }
      close(kk, Rk) {
        try {
          this.wt.close({
            closeCode: kk,
            reason: Rk
          })
        } catch (jk) {
          console.error(jk)
        }
      }
      readIncomingData() {
        return rk.__awaiter(this, void 0, void 0, (function*() {
          let kk;
          for (; this.isOpen;) {
            try {
              kk = yield this.reader.read();
              const Rk = kk.value,
                jk = {
                  offset: 0
                };
              do {
                const kk = Yk.decode.number(Rk, jk);
                this.events.onmessage({
                  data: Rk.subarray(jk.offset, jk.offset + kk)
                }), jk.offset += kk
              } while (jk.offset < Rk.length)
            } catch (Rk) {
              -1 === Rk.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Rk);
              break
            }
            if (kk.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return rk.__awaiter(this, void 0, void 0, (function*() {
          let kk;
          for (; this.isOpen;) {
            try {
              kk = yield this.unreliableReader.read();
              const Rk = kk.value,
                jk = {
                  offset: 0
                };
              do {
                const kk = Yk.decode.number(Rk, jk);
                this.events.onmessage({
                  data: Rk.subarray(jk.offset, jk.offset + kk)
                }), jk.offset += kk
              } while (jk.offset < Rk.length)
            } catch (Rk) {
              -1 === Rk.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Rk);
              break
            }
            if (kk.done) break
          }
        }))
      }
      sendSeatReservation(kk, Rk, jk) {
        const rk = {
            offset: 0
          },
          Qk = [];
        Yk.encode.string(Qk, kk, rk), Yk.encode.string(Qk, Rk, rk), jk && Yk.encode.string(Qk, jk, rk), this.writer.write(new Uint8Array(Qk).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13164: (kk, Rk, jk) => {
    var rk = jk(13169);
    const Yk = globalThis.WebSocket || rk;
    Rk.WebSocketTransport = class {
      constructor(kk) {
        this.events = kk
      }
      send(kk) {
        this.ws.send(kk)
      }
      sendUnreliable(kk) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(kk, Rk) {
        try {
          this.ws = new Yk(kk, {
            headers: Rk,
            protocols: this.protocols
          })
        } catch (jk) {
          this.ws = new Yk(kk, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(kk, Rk) {
        this.ws.close(kk, Rk)
      }
      get isOpen() {
        return this.ws.readyState === Yk.OPEN
      }
    }
  },
  13169: kk => {
    kk.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13215: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      Rk.headers = kk.headers || {}, Rk.statusMessage = kk.statusText, Rk.statusCode = kk.status, Rk.data = kk.response
    }

    function Yk(kk, Rk, jk) {
      return new Promise((function(Yk, Qk) {
        jk = jk || {};
        var wk, Tk, ck, yk = new XMLHttpRequest,
          Uk = jk.body,
          Ak = jk.headers || {};
        for (wk in jk.timeout && (yk.timeout = jk.timeout), yk.ontimeout = yk.onerror = function(kk) {
            kk.timeout = "timeout" == kk.type, Qk(kk)
          }, yk.onabort = function(kk) {
            kk.aborted = !0, Qk(kk)
          }, yk.open(kk, Rk.href || Rk), yk.onload = function() {
            for (ck = yk.getAllResponseHeaders().trim().split(/[\r\n]+/), rk(yk, yk); Tk = ck.shift();) Tk = Tk.split(": "), yk.headers[Tk.shift().toLowerCase()] = Tk.join(": ");
            if ((Tk = yk.headers["content-type"]) && ~Tk.indexOf("application/json")) try {
              yk.data = JSON.parse(yk.data, jk.reviver)
            } catch (kk) {
              return rk(yk, kk), Qk(kk)
            }(yk.status >= 400 ? Qk : Yk)(yk)
          }, typeof FormData < "u" && Uk instanceof FormData || Uk && "object" == typeof Uk && (Ak["content-type"] = "application/json", Uk = JSON.stringify(Uk)), yk.withCredentials = !!jk.withCredentials, Ak) yk.setRequestHeader(wk, Ak[wk]);
        yk.send(Uk), jk.signal && jk.signal.addEventListener("abort", (function() {
          yk.abort()
        }))
      }))
    }
    jk.r(Rk), jk.d(Rk, {
      del: () => ck,
      get: () => Qk,
      patch: () => Tk,
      post: () => wk,
      put: () => yk,
      send: () => Yk
    });
    var Qk = Yk.bind(Yk, "GET"),
      wk = Yk.bind(Yk, "POST"),
      Tk = Yk.bind(Yk, "PATCH"),
      ck = Yk.bind(Yk, "DELETE"),
      yk = Yk.bind(Yk, "PUT")
  },
  13210: (kk, Rk, jk) => {
    var rk, Yk, Qk;
    jk.r(Rk), jk.d(Rk, {
      ALWAYS: () => hR,
      C1: () => lk,
      DECIMAL_FIT: () => eR,
      DECIMAL_ROUND: () => gR,
      Decoder: () => yR,
      Encoder: () => PR,
      FLOAT32_OPTIONS: () => GR,
      NEVER: () => mR,
      Packr: () => XR,
      RESERVE_START_SPACE: () => MR,
      RESET_BUFFER_MODE: () => OR,
      REUSE_BUFFER_MODE: () => WR,
      Unpackr: () => pk,
      addExtension: () => fR,
      clearSource: () => TR,
      decode: () => ER,
      decodeIter: () => kj,
      encode: () => uR,
      encodeIter: () => Rj,
      isNativeAccelerationEnabled: () => ik,
      mapsAsObjects: () => rj,
      pack: () => sR,
      roundFloat32: () => dR,
      unpack: () => AR,
      unpackMultiple: () => CR,
      useRecords: () => jj
    });
    try {
      rk = new TextDecoder
    } catch (Yj) {}
    var wk = 0;
    const Tk = [];
    var ck, yk, Uk, Ak, Ck, Ek = Tk,
      Gk = 0,
      Lk = {},
      Dk = 0,
      bk = 0,
      Bk = [],
      Ik = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class dk {}
    const lk = new dk;
    lk.name = "MessagePack 0xC1";
    var Sk, qk, nk, Kk = !1,
      ak = 2;
    try {
      new Function("")
    } catch (Yj) {
      ak = 1 / 0
    }
    class pk {
      constructor(kk) {
        kk && (!1 === kk.useRecords && void 0 === kk.mapsAsObjects && (kk.mapsAsObjects = !0), kk.sequential && !1 !== kk.trusted && (kk.trusted = !0, kk.structures || 0 == kk.useRecords || (kk.structures = [], kk.maxSharedStructures || (kk.maxSharedStructures = 0))), kk.structures ? kk.structures.sharedLength = kk.structures.length : kk.getStructures && ((kk.structures = []).uninitialized = !0, kk.structures.sharedLength = 0), kk.int64AsNumber && (kk.int64AsType = "number")), Object.assign(this, kk)
      }
      unpack(kk, Rk) {
        if (Yk) return wR((() => (TR(), this ? this.unpack(kk, Rk) : pk.prototype.unpack.call(Ik, kk, Rk))));
        kk.buffer || kk.constructor !== ArrayBuffer || (kk = "undefined" !== typeof Buffer ? Buffer.from(kk) : new Uint8Array(kk)), "object" === typeof Rk ? (Qk = Rk.end || kk.length, wk = Rk.start || 0) : (wk = 0, Qk = Rk > -1 ? Rk : kk.length), Gk = 0, bk = 0, yk = null, Ek = Tk, Uk = null, Yk = kk;
        try {
          Ck = kk.dataView || (kk.dataView = new DataView(kk.buffer, kk.byteOffset, kk.byteLength))
        } catch (Yj) {
          if (Yk = null, kk instanceof Uint8Array) throw Yj;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (kk && "object" == typeof kk ? kk.constructor.name : typeof kk))
        }
        if (this instanceof pk) {
          if (Lk = this, this.structures) return ck = this.structures, zk(Rk);
          (!ck || ck.length > 0) && (ck = [])
        } else Lk = Ik, (!ck || ck.length > 0) && (ck = []);
        return zk(Rk)
      }
      unpackMultiple(kk, Rk) {
        let jk, rk = 0;
        try {
          Kk = !0;
          let Yk = kk.length,
            Qk = this ? this.unpack(kk, Yk) : UR.unpack(kk, Yk);
          if (!Rk) {
            for (jk = [Qk]; wk < Yk;) rk = wk, jk.push(zk());
            return jk
          }
          if (!1 === Rk(Qk, rk, wk)) return;
          for (; wk < Yk;)
            if (rk = wk, !1 === Rk(zk(), rk, wk)) return
        } catch (Yj) {
          throw Yj.lastPosition = rk, Yj.values = jk, Yj
        } finally {
          Kk = !1, TR()
        }
      }
      _mergeStructures(kk, Rk) {
        qk && (kk = qk.call(this, kk)), kk = kk || [], Object.isFrozen(kk) && (kk = kk.map((kk => kk.slice(0))));
        for (let jk = 0, rk = kk.length; jk < rk; jk++) {
          let Rk = kk[jk];
          Rk && (Rk.isShared = !0, jk >= 32 && (Rk.highByte = jk - 32 >> 5))
        }
        kk.sharedLength = kk.length;
        for (let jk in Rk || [])
          if (jk >= 0) {
            let rk = kk[jk],
              Yk = Rk[jk];
            Yk && (rk && ((kk.restoreStructures || (kk.restoreStructures = []))[jk] = rk), kk[jk] = Yk)
          } return this.structures = kk
      }
      decode(kk, Rk) {
        return this.unpack(kk, Rk)
      }
    }

    function zk(kk) {
      try {
        if (!Lk.trusted && !Kk) {
          let kk = ck.sharedLength || 0;
          kk < ck.length && (ck.length = kk)
        }
        let Rk;
        if (Lk.randomAccessStructure && Yk[wk] < 64 && Yk[wk] >= 32 && Sk ? (Rk = Sk(Yk, wk, Qk, Lk), Yk = null, kk && kk.lazy || !Rk || (Rk = Rk.toJSON()), wk = Qk) : Rk = Hk(), Uk && (wk = Uk.postBundlePosition, Uk = null), Kk && (ck.restoreStructures = null), wk == Qk) ck && ck.restoreStructures && Fk(), ck = null, Yk = null, Ak && (Ak = null);
        else {
          if (wk > Qk) throw new Error("Unexpected end of MessagePack data");
          if (!Kk) {
            let kk;
            try {
              kk = JSON.stringify(Rk, ((kk, Rk) => "bigint" === typeof Rk ? `${Rk}n` : Rk)).slice(0, 100)
            } catch (Yj) {
              kk = "(JSON view not available " + Yj + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + kk)
          }
        }
        return Rk
      } catch (Yj) {
        throw ck && ck.restoreStructures && Fk(), TR(), (Yj instanceof RangeError || Yj.message.startsWith("Unexpected end of buffer") || wk > Qk) && (Yj.incomplete = !0), Yj
      }
    }

    function Fk() {
      for (let kk in ck.restoreStructures) ck[kk] = ck.restoreStructures[kk];
      ck.restoreStructures = null
    }

    function Hk() {
      let kk = Yk[wk++];
      if (kk < 160) {
        if (kk < 128) {
          if (kk < 64) return kk;
          {
            let Rk = ck[63 & kk] || Lk.getStructures && xk()[63 & kk];
            return Rk ? (Rk.read || (Rk.read = tk(Rk, 63 & kk)), Rk.read()) : kk
          }
        }
        if (kk < 144) {
          if (kk -= 128, Lk.mapsAsObjects) {
            let Rk = {};
            for (let jk = 0; jk < kk; jk++) {
              let kk = Mk();
              "__proto__" === kk && (kk = "__proto_"), Rk[kk] = Hk()
            }
            return Rk
          } {
            let Rk = new Map;
            for (let jk = 0; jk < kk; jk++) Rk.set(Hk(), Hk());
            return Rk
          }
        } {
          kk -= 144;
          let Rk = new Array(kk);
          for (let jk = 0; jk < kk; jk++) Rk[jk] = Hk();
          return Lk.freezeData ? Object.freeze(Rk) : Rk
        }
      }
      if (kk < 192) {
        let Rk = kk - 160;
        if (bk >= wk) return yk.slice(wk - Dk, (wk += Rk) - Dk);
        if (0 == bk && Qk < 140) {
          let kk = Rk < 16 ? hk(Rk) : mk(Rk);
          if (null != kk) return kk
        }
        return Jk(Rk)
      } {
        let Rk;
        switch (kk) {
          case 192:
            return null;
          case 193:
            return Uk ? (Rk = Hk(), Rk > 0 ? Uk[1].slice(Uk.position1, Uk.position1 += Rk) : Uk[0].slice(Uk.position0, Uk.position0 -= Rk)) : lk;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Rk = Yk[wk++], void 0 === Rk) throw new Error("Unexpected end of buffer");
            return ek(Rk);
          case 197:
            return Rk = Ck.getUint16(wk), wk += 2, ek(Rk);
          case 198:
            return Rk = Ck.getUint32(wk), wk += 4, ek(Rk);
          case 199:
            return Wk(Yk[wk++]);
          case 200:
            return Rk = Ck.getUint16(wk), wk += 2, Wk(Rk);
          case 201:
            return Rk = Ck.getUint32(wk), wk += 4, Wk(Rk);
          case 202:
            if (Rk = Ck.getFloat32(wk), Lk.useFloat32 > 2) {
              let kk = cR[(127 & Yk[wk]) << 1 | Yk[wk + 1] >> 7];
              return wk += 4, (kk * Rk + (Rk > 0 ? .5 : -.5) | 0) / kk
            }
            return wk += 4, Rk;
          case 203:
            return Rk = Ck.getFloat64(wk), wk += 8, Rk;
          case 204:
            return Yk[wk++];
          case 205:
            return Rk = Ck.getUint16(wk), wk += 2, Rk;
          case 206:
            return Rk = Ck.getUint32(wk), wk += 4, Rk;
          case 207:
            return "number" === Lk.int64AsType ? (Rk = 4294967296 * Ck.getUint32(wk), Rk += Ck.getUint32(wk + 4)) : "string" === Lk.int64AsType ? Rk = Ck.getBigUint64(wk).toString() : "auto" === Lk.int64AsType ? (Rk = Ck.getBigUint64(wk), Rk <= BigInt(2) << BigInt(52) && (Rk = Number(Rk))) : Rk = Ck.getBigUint64(wk), wk += 8, Rk;
          case 208:
            return Ck.getInt8(wk++);
          case 209:
            return Rk = Ck.getInt16(wk), wk += 2, Rk;
          case 210:
            return Rk = Ck.getInt32(wk), wk += 4, Rk;
          case 211:
            return "number" === Lk.int64AsType ? (Rk = 4294967296 * Ck.getInt32(wk), Rk += Ck.getUint32(wk + 4)) : "string" === Lk.int64AsType ? Rk = Ck.getBigInt64(wk).toString() : "auto" === Lk.int64AsType ? (Rk = Ck.getBigInt64(wk), Rk >= BigInt(-2) << BigInt(52) && Rk <= BigInt(2) << BigInt(52) && (Rk = Number(Rk))) : Rk = Ck.getBigInt64(wk), wk += 8, Rk;
          case 212:
            if (Rk = Yk[wk++], 114 == Rk) return RR(63 & Yk[wk++]);
            {
              let kk = Bk[Rk];
              if (kk) return kk.read ? (wk++, kk.read(Hk())) : kk.noBuffer ? (wk++, kk()) : kk(Yk.subarray(wk, ++wk));
              throw new Error("Unknown extension " + Rk)
            }
          case 213:
            return Rk = Yk[wk], 114 == Rk ? (wk++, RR(63 & Yk[wk++], Yk[wk++])) : Wk(2);
          case 214:
            return Wk(4);
          case 215:
            return Wk(8);
          case 216:
            return Wk(16);
          case 217:
            return Rk = Yk[wk++], bk >= wk ? yk.slice(wk - Dk, (wk += Rk) - Dk) : Nk(Rk);
          case 218:
            return Rk = Ck.getUint16(wk), bk >= (wk += 2) ? yk.slice(wk - Dk, (wk += Rk) - Dk) : vk(Rk);
          case 219:
            return Rk = Ck.getUint32(wk), bk >= (wk += 4) ? yk.slice(wk - Dk, (wk += Rk) - Dk) : fk(Rk);
          case 220:
            return Rk = Ck.getUint16(wk), wk += 2, sk(Rk);
          case 221:
            return Rk = Ck.getUint32(wk), wk += 4, sk(Rk);
          case 222:
            return Rk = Ck.getUint16(wk), wk += 2, uk(Rk);
          case 223:
            return Rk = Ck.getUint32(wk), wk += 4, uk(Rk);
          default:
            if (kk >= 224) return kk - 256;
            if (void 0 === kk) {
              let kk = new Error("Unexpected end of MessagePack data");
              throw kk.incomplete = !0, kk
            }
            throw new Error("Unknown MessagePack token " + kk)
        }
      }
    }
    const Zk = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function tk(kk, Rk) {
      function jk() {
        if (jk.count++ > ak) {
          let jk = kk.read = new Function("r", "return function(){return " + (Lk.freezeData ? "Object.freeze" : "") + "({" + kk.map((kk => "__proto__" === kk ? "__proto_:r()" : Zk.test(kk) ? kk + ":r()" : "[" + JSON.stringify(kk) + "]:r()")).join(",") + "})}")(Hk);
          return 0 === kk.highByte && (kk.read = Xk(Rk, kk.read)), jk()
        }
        let rk = {};
        for (let Rk = 0, jk = kk.length; Rk < jk; Rk++) {
          let jk = kk[Rk];
          "__proto__" === jk && (jk = "__proto_"), rk[jk] = Hk()
        }
        return Lk.freezeData ? Object.freeze(rk) : rk
      }
      return jk.count = 0, 0 === kk.highByte ? Xk(Rk, jk) : jk
    }
    const Xk = (kk, Rk) => function() {
      let jk = Yk[wk++];
      if (0 === jk) return Rk();
      let rk = kk < 32 ? -(kk + (jk << 5)) : kk + (jk << 5),
        Qk = ck[rk] || xk()[rk];
      if (!Qk) throw new Error("Record id is not defined for " + rk);
      return Qk.read || (Qk.read = tk(Qk, kk)), Qk.read()
    };

    function xk() {
      let kk = wR((() => (Yk = null, Lk.getStructures())));
      return ck = Lk._mergeStructures(kk, ck)
    }
    var Jk = Vk,
      Nk = Vk,
      vk = Vk,
      fk = Vk;
    let ik = !1;

    function Vk(kk) {
      let Rk;
      if (kk < 16 && (Rk = hk(kk))) return Rk;
      if (kk > 64 && rk) return rk.decode(Yk.subarray(wk, wk += kk));
      const jk = wk + kk,
        Qk = [];
      for (Rk = ""; wk < jk;) {
        const kk = Yk[wk++];
        if (0 === (128 & kk)) Qk.push(kk);
        else if (192 === (224 & kk)) {
          const Rk = 63 & Yk[wk++];
          Qk.push((31 & kk) << 6 | Rk)
        } else if (224 === (240 & kk)) {
          const Rk = 63 & Yk[wk++],
            jk = 63 & Yk[wk++];
          Qk.push((31 & kk) << 12 | Rk << 6 | jk)
        } else if (240 === (248 & kk)) {
          let Rk = (7 & kk) << 18 | (63 & Yk[wk++]) << 12 | (63 & Yk[wk++]) << 6 | 63 & Yk[wk++];
          Rk > 65535 && (Rk -= 65536, Qk.push(Rk >>> 10 & 1023 | 55296), Rk = 56320 | 1023 & Rk), Qk.push(Rk)
        } else Qk.push(kk);
        Qk.length >= 4096 && (Rk += Pk.apply(String, Qk), Qk.length = 0)
      }
      return Qk.length > 0 && (Rk += Pk.apply(String, Qk)), Rk
    }

    function sk(kk) {
      let Rk = new Array(kk);
      for (let jk = 0; jk < kk; jk++) Rk[jk] = Hk();
      return Lk.freezeData ? Object.freeze(Rk) : Rk
    }

    function uk(kk) {
      if (Lk.mapsAsObjects) {
        let Rk = {};
        for (let jk = 0; jk < kk; jk++) {
          let kk = Mk();
          "__proto__" === kk && (kk = "__proto_"), Rk[kk] = Hk()
        }
        return Rk
      } {
        let Rk = new Map;
        for (let jk = 0; jk < kk; jk++) Rk.set(Hk(), Hk());
        return Rk
      }
    }
    var Pk = String.fromCharCode;

    function mk(kk) {
      let Rk = wk,
        jk = new Array(kk);
      for (let rk = 0; rk < kk; rk++) {
        const kk = Yk[wk++];
        if ((128 & kk) > 0) return void(wk = Rk);
        jk[rk] = kk
      }
      return Pk.apply(String, jk)
    }

    function hk(kk) {
      if (kk < 4) {
        if (kk < 2) {
          if (0 === kk) return "";
          {
            let kk = Yk[wk++];
            return (128 & kk) > 1 ? void(wk -= 1) : Pk(kk)
          }
        } {
          let Rk = Yk[wk++],
            jk = Yk[wk++];
          if ((128 & Rk) > 0 || (128 & jk) > 0) return void(wk -= 2);
          if (kk < 3) return Pk(Rk, jk);
          let rk = Yk[wk++];
          return (128 & rk) > 0 ? void(wk -= 3) : Pk(Rk, jk, rk)
        }
      } {
        let Rk = Yk[wk++],
          jk = Yk[wk++],
          rk = Yk[wk++],
          Qk = Yk[wk++];
        if ((128 & Rk) > 0 || (128 & jk) > 0 || (128 & rk) > 0 || (128 & Qk) > 0) return void(wk -= 4);
        if (kk < 6) {
          if (4 === kk) return Pk(Rk, jk, rk, Qk);
          {
            let kk = Yk[wk++];
            return (128 & kk) > 0 ? void(wk -= 5) : Pk(Rk, jk, rk, Qk, kk)
          }
        }
        if (kk < 8) {
          let Tk = Yk[wk++],
            ck = Yk[wk++];
          if ((128 & Tk) > 0 || (128 & ck) > 0) return void(wk -= 6);
          if (kk < 7) return Pk(Rk, jk, rk, Qk, Tk, ck);
          let yk = Yk[wk++];
          return (128 & yk) > 0 ? void(wk -= 7) : Pk(Rk, jk, rk, Qk, Tk, ck, yk)
        } {
          let Tk = Yk[wk++],
            ck = Yk[wk++],
            yk = Yk[wk++],
            Uk = Yk[wk++];
          if ((128 & Tk) > 0 || (128 & ck) > 0 || (128 & yk) > 0 || (128 & Uk) > 0) return void(wk -= 8);
          if (kk < 10) {
            if (8 === kk) return Pk(Rk, jk, rk, Qk, Tk, ck, yk, Uk);
            {
              let kk = Yk[wk++];
              return (128 & kk) > 0 ? void(wk -= 9) : Pk(Rk, jk, rk, Qk, Tk, ck, yk, Uk, kk)
            }
          }
          if (kk < 12) {
            let Ak = Yk[wk++],
              Ck = Yk[wk++];
            if ((128 & Ak) > 0 || (128 & Ck) > 0) return void(wk -= 10);
            if (kk < 11) return Pk(Rk, jk, rk, Qk, Tk, ck, yk, Uk, Ak, Ck);
            let Ek = Yk[wk++];
            return (128 & Ek) > 0 ? void(wk -= 11) : Pk(Rk, jk, rk, Qk, Tk, ck, yk, Uk, Ak, Ck, Ek)
          } {
            let Ak = Yk[wk++],
              Ck = Yk[wk++],
              Ek = Yk[wk++],
              Gk = Yk[wk++];
            if ((128 & Ak) > 0 || (128 & Ck) > 0 || (128 & Ek) > 0 || (128 & Gk) > 0) return void(wk -= 12);
            if (kk < 14) {
              if (12 === kk) return Pk(Rk, jk, rk, Qk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk);
              {
                let kk = Yk[wk++];
                return (128 & kk) > 0 ? void(wk -= 13) : Pk(Rk, jk, rk, Qk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, kk)
              }
            } {
              let Lk = Yk[wk++],
                Dk = Yk[wk++];
              if ((128 & Lk) > 0 || (128 & Dk) > 0) return void(wk -= 14);
              if (kk < 15) return Pk(Rk, jk, rk, Qk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk);
              let bk = Yk[wk++];
              return (128 & bk) > 0 ? void(wk -= 15) : Pk(Rk, jk, rk, Qk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk)
            }
          }
        }
      }
    }

    function gk() {
      let kk, Rk = Yk[wk++];
      if (Rk < 192) kk = Rk - 160;
      else switch (Rk) {
        case 217:
          kk = Yk[wk++];
          break;
        case 218:
          kk = Ck.getUint16(wk), wk += 2;
          break;
        case 219:
          kk = Ck.getUint32(wk), wk += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Vk(kk)
    }

    function ek(kk) {
      return Lk.copyBuffers ? Uint8Array.prototype.slice.call(Yk, wk, wk += kk) : Yk.subarray(wk, wk += kk)
    }

    function Wk(kk) {
      let Rk = Yk[wk++];
      if (Bk[Rk]) {
        let jk;
        return Bk[Rk](Yk.subarray(wk, jk = wk += kk), (kk => {
          wk = kk;
          try {
            return Hk()
          } finally {
            wk = jk
          }
        }))
      }
      throw new Error("Unknown extension type " + Rk)
    }
    var Ok = new Array(4096);

    function Mk() {
      let kk = Yk[wk++];
      if (!(kk >= 160 && kk < 192)) return wk--, kR(Hk());
      if (kk -= 160, bk >= wk) return yk.slice(wk - Dk, (wk += kk) - Dk);
      if (!(0 == bk && Qk < 180)) return Jk(kk);
      let Rk, jk = 4095 & (kk << 5 ^ (kk > 1 ? Ck.getUint16(wk) : kk > 0 ? Yk[wk] : 0)),
        rk = Ok[jk],
        Tk = wk,
        ck = wk + kk - 3,
        Uk = 0;
      if (rk && rk.bytes == kk) {
        for (; Tk < ck;) {
          if (Rk = Ck.getUint32(Tk), Rk != rk[Uk++]) {
            Tk = 1879048192;
            break
          }
          Tk += 4
        }
        for (ck += 3; Tk < ck;)
          if (Rk = Yk[Tk++], Rk != rk[Uk++]) {
            Tk = 1879048192;
            break
          } if (Tk === ck) return wk = Tk, rk.string;
        ck -= 3, Tk = wk
      }
      for (rk = [], Ok[jk] = rk, rk.bytes = kk; Tk < ck;) Rk = Ck.getUint32(Tk), rk.push(Rk), Tk += 4;
      for (ck += 3; Tk < ck;) Rk = Yk[Tk++], rk.push(Rk);
      let Ak = kk < 16 ? hk(kk) : mk(kk);
      return rk.string = null != Ak ? Ak : Jk(kk)
    }

    function kR(kk) {
      if ("string" === typeof kk) return kk;
      if ("number" === typeof kk || "boolean" === typeof kk || "bigint" === typeof kk) return kk.toString();
      if (null == kk) return kk + "";
      if (Lk.allowArraysInMapKeys && Array.isArray(kk) && kk.flat().every((kk => ["string", "number", "boolean", "bigint"].includes(typeof kk)))) return kk.flat().toString();
      throw new Error("Invalid property type for record: " + typeof kk)
    }
    const RR = (kk, Rk) => {
      let jk = Hk().map(kR),
        rk = kk;
      void 0 !== Rk && (kk = kk < 32 ? -((Rk << 5) + kk) : (Rk << 5) + kk, jk.highByte = Rk);
      let Yk = ck[kk];
      return Yk && (Yk.isShared || Kk) && ((ck.restoreStructures || (ck.restoreStructures = []))[kk] = Yk), ck[kk] = jk, jk.read = tk(jk, rk), jk.read()
    };
    Bk[0] = () => {}, Bk[0].noBuffer = !0, Bk[66] = kk => {
      let Rk = kk.length,
        jk = BigInt(128 & kk[0] ? kk[0] - 256 : kk[0]);
      for (let rk = 1; rk < Rk; rk++) jk <<= BigInt(8), jk += BigInt(kk[rk]);
      return jk
    };
    let jR = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Bk[101] = () => {
      let kk = Hk();
      return (jR[kk[0]] || Error)(kk[1], {
        cause: kk[2]
      })
    }, Bk[105] = kk => {
      if (!1 === Lk.structuredClone) throw new Error("Structured clone extension is disabled");
      let Rk = Ck.getUint32(wk - 4);
      Ak || (Ak = new Map);
      let jk, rk = Yk[wk];
      jk = rk >= 144 && rk < 160 || 220 == rk || 221 == rk ? [] : {};
      let Qk = {
        target: jk
      };
      Ak.set(Rk, Qk);
      let Tk = Hk();
      return Qk.used ? Object.assign(jk, Tk) : (Qk.target = Tk, Tk)
    }, Bk[112] = kk => {
      if (!1 === Lk.structuredClone) throw new Error("Structured clone extension is disabled");
      let Rk = Ck.getUint32(wk - 4),
        jk = Ak.get(Rk);
      return jk.used = !0, jk.target
    }, Bk[115] = () => new Set(Hk());
    const rR = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((kk => kk + "Array"));
    let YR = "object" === typeof globalThis ? globalThis : window;
    Bk[116] = kk => {
      let Rk = kk[0],
        jk = rR[Rk];
      if (!jk) {
        if (16 === Rk) {
          let Rk = new ArrayBuffer(kk.length - 1);
          return new Uint8Array(Rk).set(kk.subarray(1)), Rk
        }
        throw new Error("Could not find typed array for code " + Rk)
      }
      return new YR[jk](Uint8Array.prototype.slice.call(kk, 1).buffer)
    }, Bk[120] = () => {
      let kk = Hk();
      return new RegExp(kk[0], kk[1])
    };
    const QR = [];

    function wR(kk) {
      nk && nk();
      let Rk = Qk,
        jk = wk,
        rk = Gk,
        Tk = Dk,
        Bk = bk,
        Ik = yk,
        dk = Ek,
        lk = Ak,
        Sk = Uk,
        qk = new Uint8Array(Yk.slice(0, Qk)),
        ak = ck,
        pk = ck.slice(0, ck.length),
        zk = Lk,
        Fk = Kk,
        Hk = kk();
      return Qk = Rk, wk = jk, Gk = rk, Dk = Tk, bk = Bk, yk = Ik, Ek = dk, Ak = lk, Uk = Sk, Yk = qk, Kk = Fk, (ck = ak).splice(0, ck.length, ...pk), Lk = zk, Ck = new DataView(Yk.buffer, Yk.byteOffset, Yk.byteLength), Hk
    }

    function TR() {
      Yk = null, Ak = null, ck = null
    }
    Bk[98] = kk => {
      let Rk = (kk[0] << 24) + (kk[1] << 16) + (kk[2] << 8) + kk[3],
        jk = wk;
      return wk += Rk - kk.length, Uk = QR, (Uk = [gk(), gk()]).position0 = 0, Uk.position1 = 0, Uk.postBundlePosition = wk, wk = jk, Hk()
    }, Bk[255] = kk => 4 == kk.length ? new Date(1e3 * (16777216 * kk[0] + (kk[1] << 16) + (kk[2] << 8) + kk[3])) : 8 == kk.length ? new Date(((kk[0] << 22) + (kk[1] << 14) + (kk[2] << 6) + (kk[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & kk[3]) + 16777216 * kk[4] + (kk[5] << 16) + (kk[6] << 8) + kk[7])) : 12 == kk.length ? new Date(((kk[0] << 24) + (kk[1] << 16) + (kk[2] << 8) + kk[3]) / 1e6 + 1e3 * ((128 & kk[4] ? -281474976710656 : 0) + 1099511627776 * kk[6] + 4294967296 * kk[7] + 16777216 * kk[8] + (kk[9] << 16) + (kk[10] << 8) + kk[11])) : new Date("invalid");
    const cR = new Array(147);
    for (let Qj = 0; Qj < 256; Qj++) cR[Qj] = +("1e" + Math.floor(45.15 - .30103 * Qj));
    const yR = pk;
    var UR = new pk({
      useRecords: !1
    });
    const AR = UR.unpack,
      CR = UR.unpackMultiple,
      ER = UR.unpack,
      GR = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let LR, DR, bR, BR = new Float32Array(1),
      IR = new Uint8Array(BR.buffer, 0, 4);

    function dR(kk) {
      BR[0] = kk;
      let Rk = cR[(127 & IR[3]) << 1 | IR[2] >> 7];
      return (Rk * kk + (kk > 0 ? .5 : -.5) | 0) / Rk
    }
    try {
      LR = new TextEncoder
    } catch (Yj) {}
    const lR = "undefined" !== typeof Buffer,
      SR = lR ? function(kk) {
        return Buffer.allocUnsafeSlow(kk)
      } : Uint8Array,
      qR = lR ? Buffer : Uint8Array,
      nR = lR ? 4294967296 : 2144337920;
    let KR, aR, pR, zR, FR, HR = 0,
      ZR = null;
    const oR = /[\u0080-\uFFFF]/,
      tR = Symbol("record-id");
    class XR extends pk {
      constructor(kk) {
        let Rk, jk, rk, Yk;
        super(kk), this.offset = 0;
        let Qk = qR.prototype.utf8Write ? function(kk, Rk) {
            return KR.utf8Write(kk, Rk, KR.byteLength - Rk)
          } : !(!LR || !LR.encodeInto) && function(kk, Rk) {
            return LR.encodeInto(kk, KR.subarray(Rk)).written
          },
          wk = this;
        kk || (kk = {});
        let Tk = kk && kk.sequential,
          ck = kk.structures || kk.saveStructures,
          yk = kk.maxSharedStructures;
        if (null == yk && (yk = ck ? 32 : 0), yk > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        kk.structuredClone && void 0 == kk.moreTypes && (this.moreTypes = !0);
        let Uk = kk.maxOwnStructures;
        null == Uk && (Uk = ck ? 32 : 64), this.structures || 0 == kk.useRecords || (this.structures = []);
        let Ak = yk > 32 || Uk + yk > 64,
          Ck = yk + 64,
          Ek = yk + Uk + 64;
        if (Ek > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Gk = [],
          Lk = 0,
          Dk = 0;
        this.pack = this.encode = function(kk, Qk) {
          if (KR || (KR = new SR(8192), pR = KR.dataView || (KR.dataView = new DataView(KR.buffer, 0, 8192)), HR = 0), zR = KR.length - 10, zR - HR < 2048 ? (KR = new SR(KR.length), pR = KR.dataView || (KR.dataView = new DataView(KR.buffer, 0, KR.length)), zR = KR.length - 10, HR = 0) : HR = HR + 7 & 2147483640, Rk = HR, Qk & MR && (HR += 255 & Qk), Yk = wk.structuredClone ? new Map : null, wk.bundleStrings && "string" !== typeof kk ? (ZR = [], ZR.size = 1 / 0) : ZR = null, rk = wk.structures, rk) {
            rk.uninitialized && (rk = wk._mergeStructures(wk.getStructures()));
            let kk = rk.sharedLength || 0;
            if (kk > yk) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + rk.sharedLength);
            if (!rk.transitions) {
              rk.transitions = Object.create(null);
              for (let Rk = 0; Rk < kk; Rk++) {
                let kk = rk[Rk];
                if (!kk) continue;
                let jk, Yk = rk.transitions;
                for (let Rk = 0, rk = kk.length; Rk < rk; Rk++) {
                  let rk = kk[Rk];
                  jk = Yk[rk], jk || (jk = Yk[rk] = Object.create(null)), Yk = jk
                }
                Yk[tR] = Rk + 64
              }
              this.lastNamedStructuresLength = kk
            }
            Tk || (rk.nextId = kk + 64)
          }
          let ck;
          jk && (jk = !1);
          try {
            wk.randomAccessStructure && kk && kk.constructor && kk.constructor === Object ? pk(kk) : Ik(kk);
            let jk = ZR;
            if (ZR && vR(Rk, Ik, 0), Yk && Yk.idsToInsert) {
              let kk = Yk.idsToInsert.sort(((kk, Rk) => kk.offset > Rk.offset ? 1 : -1)),
                rk = kk.length,
                Qk = -1;
              for (; jk && rk > 0;) {
                let Yk = kk[--rk].offset + Rk;
                Yk < jk.stringsPosition + Rk && -1 === Qk && (Qk = 0), Yk > jk.position + Rk ? Qk >= 0 && (Qk += 6) : (Qk >= 0 && (pR.setUint32(jk.position + Rk, pR.getUint32(jk.position + Rk) + Qk), Qk = -1), jk = jk.previous, rk++)
              }
              Qk >= 0 && jk && pR.setUint32(jk.position + Rk, pR.getUint32(jk.position + Rk) + Qk), HR += 6 * kk.length, HR > zR && nk(HR), wk.offset = HR;
              let Tk = function(kk, Rk) {
                let jk, rk = 6 * Rk.length,
                  Yk = kk.length - rk;
                for (; jk = Rk.pop();) {
                  let Rk = jk.offset,
                    Qk = jk.id;
                  kk.copyWithin(Rk + rk, Rk, Yk), rk -= 6;
                  let wk = Rk + rk;
                  kk[wk++] = 214, kk[wk++] = 105, kk[wk++] = Qk >> 24, kk[wk++] = Qk >> 16 & 255, kk[wk++] = Qk >> 8 & 255, kk[wk++] = 255 & Qk, Yk = Rk
                }
                return kk
              }(KR.subarray(Rk, HR), kk);
              return Yk = null, Tk
            }
            return wk.offset = HR, Qk & WR ? (KR.start = Rk, KR.end = HR, KR) : KR.subarray(Rk, HR)
          } catch (Yj) {
            throw ck = Yj, Yj
          } finally {
            if (rk && (bk(), jk && wk.saveStructures)) {
              let jk = rk.sharedLength || 0,
                Yk = KR.subarray(Rk, HR),
                Tk = iR(rk, wk);
              if (!ck) return !1 === wk.saveStructures(Tk, Tk.isCompatible) ? wk.pack(kk, Qk) : (wk.lastNamedStructuresLength = jk, KR.length > 1073741824 && (KR = null), Yk)
            }
            KR.length > 1073741824 && (KR = null), Qk & OR && (HR = Rk)
          }
        };
        const bk = () => {
            Dk < 10 && Dk++;
            let kk = rk.sharedLength || 0;
            if (rk.length > kk && !Tk && (rk.length = kk), Lk > 1e4) rk.transitions = null, Dk = 0, Lk = 0, Gk.length > 0 && (Gk = []);
            else if (Gk.length > 0 && !Tk) {
              for (let kk = 0, Rk = Gk.length; kk < Rk; kk++) Gk[kk][tR] = 0;
              Gk = []
            }
          },
          Bk = kk => {
            var Rk = kk.length;
            Rk < 16 ? KR[HR++] = 144 | Rk : Rk < 65536 ? (KR[HR++] = 220, KR[HR++] = Rk >> 8, KR[HR++] = 255 & Rk) : (KR[HR++] = 221, pR.setUint32(HR, Rk), HR += 4);
            for (let jk = 0; jk < Rk; jk++) Ik(kk[jk])
          },
          Ik = kk => {
            HR > zR && (KR = nk(HR));
            var jk, rk = typeof kk;
            if ("string" === rk) {
              let rk, Yk = kk.length;
              if (ZR && Yk >= 4 && Yk < 4096) {
                if ((ZR.size += Yk) > 21760) {
                  let kk, jk, rk = (ZR[0] ? 3 * ZR[0].length + ZR[1].length : 0) + 10;
                  HR + rk > zR && (KR = nk(HR + rk)), ZR.position ? (jk = ZR, KR[HR] = 200, HR += 3, KR[HR++] = 98, kk = HR - Rk, HR += 4, vR(Rk, Ik, 0), pR.setUint16(kk + Rk - 3, HR - Rk - kk)) : (KR[HR++] = 214, KR[HR++] = 98, kk = HR - Rk, HR += 4), ZR = ["", ""], ZR.previous = jk, ZR.size = 0, ZR.position = kk
                }
                let jk = oR.test(kk);
                return ZR[jk ? 0 : 1] += kk, KR[HR++] = 193, void Ik(jk ? -Yk : Yk)
              }
              rk = Yk < 32 ? 1 : Yk < 256 ? 2 : Yk < 65536 ? 3 : 5;
              let wk = 3 * Yk;
              if (HR + wk > zR && (KR = nk(HR + wk)), Yk < 64 || !Qk) {
                let Rk, Qk, wk, Tk = HR + rk;
                for (Rk = 0; Rk < Yk; Rk++) Qk = kk.charCodeAt(Rk), Qk < 128 ? KR[Tk++] = Qk : Qk < 2048 ? (KR[Tk++] = Qk >> 6 | 192, KR[Tk++] = 63 & Qk | 128) : 55296 === (64512 & Qk) && 56320 === (64512 & (wk = kk.charCodeAt(Rk + 1))) ? (Qk = 65536 + ((1023 & Qk) << 10) + (1023 & wk), Rk++, KR[Tk++] = Qk >> 18 | 240, KR[Tk++] = Qk >> 12 & 63 | 128, KR[Tk++] = Qk >> 6 & 63 | 128, KR[Tk++] = 63 & Qk | 128) : (KR[Tk++] = Qk >> 12 | 224, KR[Tk++] = Qk >> 6 & 63 | 128, KR[Tk++] = 63 & Qk | 128);
                jk = Tk - HR - rk
              } else jk = Qk(kk, HR + rk);
              jk < 32 ? KR[HR++] = 160 | jk : jk < 256 ? (rk < 2 && KR.copyWithin(HR + 2, HR + 1, HR + 1 + jk), KR[HR++] = 217, KR[HR++] = jk) : jk < 65536 ? (rk < 3 && KR.copyWithin(HR + 3, HR + 2, HR + 2 + jk), KR[HR++] = 218, KR[HR++] = jk >> 8, KR[HR++] = 255 & jk) : (rk < 5 && KR.copyWithin(HR + 5, HR + 3, HR + 3 + jk), KR[HR++] = 219, pR.setUint32(HR, jk), HR += 4), HR += jk
            } else if ("number" === rk)
              if (kk >>> 0 === kk) kk < 32 || kk < 128 && !1 === this.useRecords || kk < 64 && !this.randomAccessStructure ? KR[HR++] = kk : kk < 256 ? (KR[HR++] = 204, KR[HR++] = kk) : kk < 65536 ? (KR[HR++] = 205, KR[HR++] = kk >> 8, KR[HR++] = 255 & kk) : (KR[HR++] = 206, pR.setUint32(HR, kk), HR += 4);
              else if ((kk | 0) === kk) kk >= -32 ? KR[HR++] = 256 + kk : kk >= -128 ? (KR[HR++] = 208, KR[HR++] = kk + 256) : kk >= -32768 ? (KR[HR++] = 209, pR.setInt16(HR, kk), HR += 2) : (KR[HR++] = 210, pR.setInt32(HR, kk), HR += 4);
            else {
              let Rk;
              if ((Rk = this.useFloat32) > 0 && kk < 4294967296 && kk >= -2147483648) {
                let jk;
                if (KR[HR++] = 202, pR.setFloat32(HR, kk), Rk < 4 || ((jk = kk * cR[(127 & KR[HR]) << 1 | KR[HR + 1] >> 7]) | 0) === jk) return void(HR += 4);
                HR--
              }
              KR[HR++] = 203, pR.setFloat64(HR, kk), HR += 8
            } else if ("object" === rk || "function" === rk)
              if (kk) {
                if (Yk) {
                  let jk = Yk.get(kk);
                  if (jk) {
                    if (!jk.id) {
                      let kk = Yk.idsToInsert || (Yk.idsToInsert = []);
                      jk.id = kk.push(jk)
                    }
                    return KR[HR++] = 214, KR[HR++] = 112, pR.setUint32(HR, jk.id), void(HR += 4)
                  }
                  Yk.set(kk, {
                    offset: HR - Rk
                  })
                }
                let Qk = kk.constructor;
                if (Qk === Object) qk(kk);
                else if (Qk === Array) Bk(kk);
                else if (Qk === Map)
                  if (this.mapAsEmptyObject) KR[HR++] = 128;
                  else {
                    (jk = kk.size) < 16 ? KR[HR++] = 128 | jk : jk < 65536 ? (KR[HR++] = 222, KR[HR++] = jk >> 8, KR[HR++] = 255 & jk) : (KR[HR++] = 223, pR.setUint32(HR, jk), HR += 4);
                    for (let [Rk, jk] of kk) Ik(Rk), Ik(jk)
                  }
                else {
                  for (let Rk = 0, jk = DR.length; Rk < jk; Rk++) {
                    if (kk instanceof bR[Rk]) {
                      let jk = DR[Rk];
                      if (jk.write) {
                        jk.type && (KR[HR++] = 212, KR[HR++] = jk.type, KR[HR++] = 0);
                        let Rk = jk.write.call(this, kk);
                        return void(Rk === kk ? Array.isArray(kk) ? Bk(kk) : qk(kk) : Ik(Rk))
                      }
                      let rk, Yk = KR,
                        Qk = pR,
                        wk = HR;
                      KR = null;
                      try {
                        rk = jk.pack.call(this, kk, (kk => (KR = Yk, Yk = null, HR += kk, HR > zR && nk(HR), {
                          target: KR,
                          targetView: pR,
                          position: HR - kk
                        })), Ik)
                      } finally {
                        Yk && (KR = Yk, pR = Qk, HR = wk, zR = KR.length - 10)
                      }
                      return void(rk && (rk.length + HR > zR && nk(rk.length + HR), HR = NR(rk, KR, HR, jk.type)))
                    }
                  }
                  if (Array.isArray(kk)) Bk(kk);
                  else {
                    if (kk.toJSON) {
                      const Rk = kk.toJSON();
                      if (Rk !== kk) return Ik(Rk)
                    }
                    if ("function" === rk) return Ik(this.writeFunction && this.writeFunction(kk));
                    qk(kk)
                  }
                }
              } else KR[HR++] = 192;
            else if ("boolean" === rk) KR[HR++] = kk ? 195 : 194;
            else if ("bigint" === rk) {
              if (kk < BigInt(1) << BigInt(63) && kk >= -(BigInt(1) << BigInt(63))) KR[HR++] = 211, pR.setBigInt64(HR, kk);
              else if (kk < BigInt(1) << BigInt(64) && kk > 0) KR[HR++] = 207, pR.setBigUint64(HR, kk);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Ik(kk.toString());
                  if (this.useBigIntExtension && kk < BigInt(2) ** BigInt(1023) && kk > -(BigInt(2) ** BigInt(1023))) {
                    KR[HR++] = 199, HR++, KR[HR++] = 66;
                    let Rk, jk = [];
                    do {
                      let rk = kk & BigInt(255);
                      Rk = (rk & BigInt(128)) === (kk < BigInt(0) ? BigInt(128) : BigInt(0)), jk.push(rk), kk >>= BigInt(8)
                    } while (kk !== BigInt(0) && kk !== BigInt(-1) || !Rk);
                    KR[HR - 2] = jk.length;
                    for (let kk = jk.length; kk > 0;) KR[HR++] = Number(jk[--kk]);
                    return
                  }
                  throw new RangeError(kk + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                KR[HR++] = 203, pR.setFloat64(HR, Number(kk))
              }
              HR += 8
            } else {
              if ("undefined" !== rk) throw new Error("Unknown type: " + rk);
              this.encodeUndefinedAsNil ? KR[HR++] = 192 : (KR[HR++] = 212, KR[HR++] = 0, KR[HR++] = 0)
            }
          },
          dk = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? kk => {
            let Rk;
            if (this.skipValues) {
              Rk = [];
              for (let jk in kk) "function" === typeof kk.hasOwnProperty && !kk.hasOwnProperty(jk) || this.skipValues.includes(kk[jk]) || Rk.push(jk)
            } else Rk = Object.keys(kk);
            let jk, rk = Rk.length;
            if (rk < 16 ? KR[HR++] = 128 | rk : rk < 65536 ? (KR[HR++] = 222, KR[HR++] = rk >> 8, KR[HR++] = 255 & rk) : (KR[HR++] = 223, pR.setUint32(HR, rk), HR += 4), this.coercibleKeyAsNumber)
              for (let Yk = 0; Yk < rk; Yk++) {
                jk = Rk[Yk];
                let rk = Number(jk);
                Ik(isNaN(rk) ? jk : rk), Ik(kk[jk])
              } else
                for (let Yk = 0; Yk < rk; Yk++) Ik(jk = Rk[Yk]), Ik(kk[jk])
          } : kk => {
            KR[HR++] = 222;
            let jk = HR - Rk;
            HR += 2;
            let rk = 0;
            for (let Rk in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(Rk)) && (Ik(Rk), Ik(kk[Rk]), rk++);
            if (rk > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            KR[jk++ + Rk] = rk >> 8, KR[jk + Rk] = 255 & rk
          },
          lk = !1 === this.useRecords ? dk : kk.progressiveRecords && !Ak ? kk => {
            let jk, Yk, Qk = rk.transitions || (rk.transitions = Object.create(null)),
              wk = HR++ - Rk;
            for (let Tk in kk)
              if ("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(Tk)) {
                if (jk = Qk[Tk], jk) Qk = jk;
                else {
                  let ck = Object.keys(kk),
                    yk = Qk;
                  Qk = rk.transitions;
                  let Uk = 0;
                  for (let kk = 0, Rk = ck.length; kk < Rk; kk++) {
                    let Rk = ck[kk];
                    jk = Qk[Rk], jk || (jk = Qk[Rk] = Object.create(null), Uk++), Qk = jk
                  }
                  wk + Rk + 1 == HR ? (HR--, Kk(Qk, ck, Uk)) : ak(Qk, ck, wk, Uk), Yk = !0, Qk = yk[Tk]
                }
                Ik(kk[Tk])
              } if (!Yk) {
              let jk = Qk[tR];
              jk ? KR[wk + Rk] = jk : ak(Qk, Object.keys(kk), wk, 0)
            }
          } : kk => {
            let Rk, jk = rk.transitions || (rk.transitions = Object.create(null)),
              Yk = 0;
            for (let rk in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(rk)) && (Rk = jk[rk], Rk || (Rk = jk[rk] = Object.create(null), Yk++), jk = Rk);
            let Qk = jk[tR];
            Qk ? Qk >= 96 && Ak ? (KR[HR++] = 96 + (31 & (Qk -= 96)), KR[HR++] = Qk >> 5) : KR[HR++] = Qk : Kk(jk, jk.__keys__ || Object.keys(kk), Yk);
            for (let rk in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(rk)) && Ik(kk[rk])
          },
          Sk = "function" == typeof this.useRecords && this.useRecords,
          qk = Sk ? kk => {
            Sk(kk) ? lk(kk) : dk(kk)
          } : lk,
          nk = kk => {
            let jk;
            if (kk > 16777216) {
              if (kk - Rk > nR) throw new Error("Packed buffer would be larger than maximum buffer size");
              jk = Math.min(nR, 4096 * Math.round(Math.max((kk - Rk) * (kk > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else jk = 1 + (Math.max(kk - Rk << 2, KR.length - 1) >> 12) << 12;
            let rk = new SR(jk);
            return pR = rk.dataView || (rk.dataView = new DataView(rk.buffer, 0, jk)), kk = Math.min(kk, KR.length), KR.copy ? KR.copy(rk, 0, Rk, kk) : rk.set(KR.slice(Rk, kk)), HR -= Rk, Rk = 0, zR = rk.length - 10, KR = rk
          },
          Kk = (kk, Rk, Yk) => {
            let Qk = rk.nextId;
            Qk || (Qk = 64), Qk < Ck && this.shouldShareStructure && !this.shouldShareStructure(Rk) ? (Qk = rk.nextOwnId, Qk < Ek || (Qk = Ck), rk.nextOwnId = Qk + 1) : (Qk >= Ek && (Qk = Ck), rk.nextId = Qk + 1);
            let wk = Rk.highByte = Qk >= 96 && Ak ? Qk - 96 >> 5 : -1;
            kk[tR] = Qk, kk.__keys__ = Rk, rk[Qk - 64] = Rk, Qk < Ck ? (Rk.isShared = !0, rk.sharedLength = Qk - 63, jk = !0, wk >= 0 ? (KR[HR++] = 96 + (31 & Qk), KR[HR++] = wk) : KR[HR++] = Qk) : (wk >= 0 ? (KR[HR++] = 213, KR[HR++] = 114, KR[HR++] = 96 + (31 & Qk), KR[HR++] = wk) : (KR[HR++] = 212, KR[HR++] = 114, KR[HR++] = Qk), Yk && (Lk += Dk * Yk), Gk.length >= Uk && (Gk.shift()[tR] = 0), Gk.push(kk), Ik(Rk))
          },
          ak = (kk, jk, rk, Yk) => {
            let Qk = KR,
              wk = HR,
              Tk = zR,
              ck = Rk;
            KR = aR, HR = 0, Rk = 0, KR || (aR = KR = new SR(8192)), zR = KR.length - 10, Kk(kk, jk, Yk), aR = KR;
            let yk = HR;
            if (KR = Qk, HR = wk, zR = Tk, Rk = ck, yk > 1) {
              let kk = HR + yk - 1;
              kk > zR && nk(kk);
              let jk = rk + Rk;
              KR.copyWithin(jk + yk, jk + 1, HR), KR.set(aR.slice(0, yk), jk), HR = kk
            } else KR[rk + Rk] = aR[0]
          },
          pk = kk => {
            let Yk = FR(kk, KR, Rk, HR, rk, nk, ((kk, Rk, rk) => {
              if (rk) return jk = !0;
              HR = Rk;
              let Yk = KR;
              return Ik(kk), bk(), Yk !== KR ? {
                position: HR,
                targetView: pR,
                target: KR
              } : HR
            }), this);
            if (0 === Yk) return qk(kk);
            HR = Yk
          }
      }
      useBuffer(kk) {
        KR = kk, pR = KR.dataView || (KR.dataView = new DataView(KR.buffer, KR.byteOffset, KR.byteLength)), HR = 0
      }
      set position(kk) {
        HR = kk
      }
      get position() {
        return HR
      }
      set buffer(kk) {
        KR = kk
      }
      get buffer() {
        return KR
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function xR(kk, Rk, jk, rk) {
      let Yk = kk.byteLength;
      if (Yk + 1 < 256) {
        var {
          target: Qk,
          position: wk
        } = jk(4 + Yk);
        Qk[wk++] = 199, Qk[wk++] = Yk + 1
      } else if (Yk + 1 < 65536) {
        var {
          target: Qk,
          position: wk
        } = jk(5 + Yk);
        Qk[wk++] = 200, Qk[wk++] = Yk + 1 >> 8, Qk[wk++] = Yk + 1 & 255
      } else {
        var {
          target: Qk,
          position: wk,
          targetView: Tk
        } = jk(7 + Yk);
        Qk[wk++] = 201, Tk.setUint32(wk, Yk + 1), wk += 4
      }
      Qk[wk++] = 116, Qk[wk++] = Rk, kk.buffer || (kk = new Uint8Array(kk)), Qk.set(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength), wk)
    }

    function JR(kk, Rk) {
      let jk = kk.byteLength;
      var rk, Yk;
      if (jk < 256) {
        var {
          target: rk,
          position: Yk
        } = Rk(jk + 2);
        rk[Yk++] = 196, rk[Yk++] = jk
      } else if (jk < 65536) {
        var {
          target: rk,
          position: Yk
        } = Rk(jk + 3);
        rk[Yk++] = 197, rk[Yk++] = jk >> 8, rk[Yk++] = 255 & jk
      } else {
        var {
          target: rk,
          position: Yk,
          targetView: Qk
        } = Rk(jk + 5);
        rk[Yk++] = 198, Qk.setUint32(Yk, jk), Yk += 4
      }
      rk.set(kk, Yk)
    }

    function NR(kk, Rk, jk, rk) {
      let Yk = kk.length;
      switch (Yk) {
        case 1:
          Rk[jk++] = 212;
          break;
        case 2:
          Rk[jk++] = 213;
          break;
        case 4:
          Rk[jk++] = 214;
          break;
        case 8:
          Rk[jk++] = 215;
          break;
        case 16:
          Rk[jk++] = 216;
          break;
        default:
          Yk < 256 ? (Rk[jk++] = 199, Rk[jk++] = Yk) : Yk < 65536 ? (Rk[jk++] = 200, Rk[jk++] = Yk >> 8, Rk[jk++] = 255 & Yk) : (Rk[jk++] = 201, Rk[jk++] = Yk >> 24, Rk[jk++] = Yk >> 16 & 255, Rk[jk++] = Yk >> 8 & 255, Rk[jk++] = 255 & Yk)
      }
      return Rk[jk++] = rk, Rk.set(kk, jk), jk += Yk
    }

    function vR(kk, Rk, jk) {
      if (ZR.length > 0) {
        pR.setUint32(ZR.position + kk, HR + jk - ZR.position - kk), ZR.stringsPosition = HR - kk;
        let rk = ZR;
        ZR = null, Rk(rk[0]), Rk(rk[1])
      }
    }

    function fR(kk) {
      if (kk.Class) {
        if (!kk.pack && !kk.write) throw new Error("Extension has no pack or write function");
        if (kk.pack && !kk.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        bR.unshift(kk.Class), DR.unshift(kk)
      }! function(kk) {
        kk.unpack ? Bk[kk.type] = kk.unpack : Bk[kk.type] = kk
      }(kk)
    }

    function iR(kk, Rk) {
      return kk.isCompatible = kk => {
        let jk = !kk || (Rk.lastNamedStructuresLength || 0) === kk.length;
        return jk || Rk._mergeStructures(kk), jk
      }, kk
    }
    bR = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, dk], DR = [{
      pack(kk, Rk, jk) {
        let rk = kk.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === kk.getMilliseconds()) && rk >= 0 && rk < 4294967296) {
          let {
            target: kk,
            targetView: jk,
            position: Yk
          } = Rk(6);
          kk[Yk++] = 214, kk[Yk++] = 255, jk.setUint32(Yk, rk)
        } else if (rk > 0 && rk < 4294967296) {
          let {
            target: jk,
            targetView: Yk,
            position: Qk
          } = Rk(10);
          jk[Qk++] = 215, jk[Qk++] = 255, Yk.setUint32(Qk, 4e6 * kk.getMilliseconds() + (rk / 1e3 / 4294967296 | 0)), Yk.setUint32(Qk + 4, rk)
        } else if (isNaN(rk)) {
          if (this.onInvalidDate) return Rk(0), jk(this.onInvalidDate());
          let {
            target: kk,
            targetView: rk,
            position: Yk
          } = Rk(3);
          kk[Yk++] = 212, kk[Yk++] = 255, kk[Yk++] = 255
        } else {
          let {
            target: jk,
            targetView: Yk,
            position: Qk
          } = Rk(15);
          jk[Qk++] = 199, jk[Qk++] = 12, jk[Qk++] = 255, Yk.setUint32(Qk, 1e6 * kk.getMilliseconds()), Yk.setBigInt64(Qk + 4, BigInt(Math.floor(rk)))
        }
      }
    }, {
      pack(kk, Rk, jk) {
        if (this.setAsEmptyObject) return Rk(0), jk({});
        let rk = Array.from(kk),
          {
            target: Yk,
            position: Qk
          } = Rk(this.moreTypes ? 3 : 0);
        this.moreTypes && (Yk[Qk++] = 212, Yk[Qk++] = 115, Yk[Qk++] = 0), jk(rk)
      }
    }, {
      pack(kk, Rk, jk) {
        let {
          target: rk,
          position: Yk
        } = Rk(this.moreTypes ? 3 : 0);
        this.moreTypes && (rk[Yk++] = 212, rk[Yk++] = 101, rk[Yk++] = 0), jk([kk.name, kk.message, kk.cause])
      }
    }, {
      pack(kk, Rk, jk) {
        let {
          target: rk,
          position: Yk
        } = Rk(this.moreTypes ? 3 : 0);
        this.moreTypes && (rk[Yk++] = 212, rk[Yk++] = 120, rk[Yk++] = 0), jk([kk.source, kk.flags])
      }
    }, {
      pack(kk, Rk) {
        this.moreTypes ? xR(kk, 16, Rk) : JR(lR ? Buffer.from(kk) : new Uint8Array(kk), Rk)
      }
    }, {
      pack(kk, Rk) {
        let jk = kk.constructor;
        jk !== qR && this.moreTypes ? xR(kk, rR.indexOf(jk.name), Rk) : JR(kk, Rk)
      }
    }, {
      pack(kk, Rk) {
        let {
          target: jk,
          position: rk
        } = Rk(1);
        jk[rk] = 193
      }
    }];
    let VR = new XR({
      useRecords: !1
    });
    const sR = VR.pack,
      uR = VR.pack,
      PR = XR,
      {
        NEVER: mR,
        ALWAYS: hR,
        DECIMAL_ROUND: gR,
        DECIMAL_FIT: eR
      } = GR,
      WR = 512,
      OR = 1024,
      MR = 2048;
    const kj = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!kk || "object" !== typeof kk) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const jk = new pk(Rk);
        let rk;
        const Yk = kk => {
          let Rk;
          rk && (kk = Buffer.concat([rk, kk]), rk = void 0);
          try {
            Rk = jk.unpackMultiple(kk)
          } catch (Yk) {
            if (!Yk.incomplete) throw Yk;
            rk = kk.slice(Yk.lastPosition), Rk = Yk.values
          }
          return Rk
        };
        return "function" === typeof kk[Symbol.iterator] ? function*() {
          for (const Rk of kk) yield* Yk(Rk)
        }() : "function" === typeof kk[Symbol.asyncIterator] ? async function*() {
          for await (const Rk of kk) yield* Yk(Rk)
        }(): void 0
      },
      Rj = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (kk && "object" === typeof kk) {
          if ("function" === typeof kk[Symbol.iterator]) return function*(kk, Rk) {
            const jk = new XR(Rk);
            for (const rk of kk) yield jk.pack(rk)
          }(kk, Rk);
          if ("function" === typeof kk.then || "function" === typeof kk[Symbol.asyncIterator]) return async function*(kk, Rk) {
            const jk = new XR(Rk);
            for await (const rk of kk) yield jk.pack(rk)
          }(kk, Rk);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      jj = !1,
      rj = !0
  },
  13155: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      $changes: () => Lk,
      $childType: () => Dk,
      $decoder: () => Uk,
      $deleteByIndex: () => Ek,
      $encoder: () => yk,
      $filter: () => Ak,
      $getByIndex: () => Ck,
      $numFields: () => ak,
      $refId: () => Tk,
      $track: () => ck,
      $values: () => lk,
      ArraySchema: () => rr,
      Callbacks: () => rY,
      ChangeTree: () => Hj,
      CollectionSchema: () => wr,
      Decoder: () => gr,
      Encoder: () => ur,
      FieldBuilder: () => yr,
      MapSchema: () => Qr,
      Metadata: () => gR,
      OPERATION: () => Yk,
      Reflection: () => Mr,
      ReflectionField: () => Wr,
      ReflectionType: () => Or,
      Root: () => Zr,
      Schema: () => Fr,
      SetSchema: () => Tr,
      StateCallbackStrategy: () => jY,
      StateView: () => Jr,
      StreamSchema: () => cr,
      TypeContext: () => iR,
      createPool: () => QY,
      decode: () => dR,
      decodeKeyValueOperation: () => Wj,
      decodeSchemaOperation: () => ej,
      defineCustomTypes: () => nR,
      defineTypes: () => ar,
      deprecated: () => nr,
      dumpChanges: () => zr,
      encode: () => jR,
      encodeArray: () => vj,
      encodeIndexedEntry: () => Jj,
      encodeKeyValueOperation: () => Nj,
      encodeMapEntry: () => xj,
      encodeSchemaOperation: () => Xj,
      EC: () => Dr,
      fullStateOnly: () => dr,
      getDecoderStateCallbacks: () => kY,
      getEncodeDescriptor: () => Rj,
      getRawChangesCallback: () => RY,
      isBuilder: () => Ur,
      patchOnly: () => Ir,
      registerType: () => qR,
      schema: () => pr,
      t: () => Gr,
      type: () => lr,
      unreliable: () => Br,
      view: () => br
    });
    const rk = 255;
    var Yk;

    function Qk(kk) {
      Object.defineProperty(kk, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(kk) {
      kk[kk.ADD = 128] = "ADD", kk[kk.REPLACE = 0] = "REPLACE", kk[kk.DELETE = 64] = "DELETE", kk[kk.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", kk[kk.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", kk[kk.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", kk[kk.CLEAR = 10] = "CLEAR", kk[kk.REVERSE = 15] = "REVERSE", kk[kk.MOVE = 32] = "MOVE", kk[kk.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", kk[kk.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Yk || (Yk = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const wk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const kk = "colyseus.symbolRegistry",
        Rk = wk[kk] || (wk[kk] = Object.create(null));
      Symbol.for = function(kk) {
        return Rk[kk] || (Rk[kk] = Symbol(kk))
      }, Symbol.keyFor = function(kk) {
        for (const jk in Rk)
          if (Rk[jk] === kk) return jk
      }
    }
    const Tk = Symbol.for("$refId"),
      ck = "~track",
      yk = "~encoder",
      Uk = "~decoder",
      Ak = "~filter",
      Ck = "~getByIndex",
      Ek = "~deleteByIndex",
      Gk = "~resyncPrune",
      Lk = Symbol.for("$changes"),
      Dk = Symbol.for("$childType"),
      bk = Symbol.for("$proxyTarget"),
      Bk = "~onEncodeEnd",
      Ik = "~reset",
      dk = "~onDecodeEnd",
      lk = Symbol.for("$values"),
      Sk = "~builder",
      qk = "~descriptors",
      nk = "~__encodeDescriptor",
      Kk = "~encoders",
      ak = "~__numFields",
      pk = "~__refTypeFieldIndexes",
      zk = "~__viewFieldIndexes",
      Fk = "$__fieldIndexesByViewTag",
      Hk = "~__unreliableFieldIndexes",
      Zk = "~__patchOnlyFieldIndexes",
      tk = "~__fullSyncSkipIndexes",
      Xk = "~__fullStateOnlyFieldIndexes",
      xk = "~__streamFieldIndexes",
      Jk = "~__streamPriorities";
    let Nk;
    try {
      Nk = new TextEncoder
    } catch (wY) {}
    const vk = new ArrayBuffer(8),
      fk = new Int32Array(vk),
      ik = new Float32Array(vk),
      Vk = new Float64Array(vk),
      sk = new BigInt64Array(vk),
      uk = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(kk, Rk) {
        for (var jk = 0, rk = 0, Yk = 0, Qk = kk.length; Yk < Qk; Yk++)(jk = kk.charCodeAt(Yk)) < 128 ? rk += 1 : jk < 2048 ? rk += 2 : jk < 55296 || jk >= 57344 ? rk += 3 : (Yk++, rk += 4);
        return rk
      };

    function Pk(kk, Rk, jk) {
      for (var rk = 0, Yk = 0, Qk = Rk.length; Yk < Qk; Yk++)(rk = Rk.charCodeAt(Yk)) < 128 ? kk[jk.offset++] = rk : rk < 2048 ? (kk[jk.offset] = 192 | rk >> 6, kk[jk.offset + 1] = 128 | 63 & rk, jk.offset += 2) : rk < 55296 || rk >= 57344 ? (kk[jk.offset] = 224 | rk >> 12, kk[jk.offset + 1] = 128 | rk >> 6 & 63, kk[jk.offset + 2] = 128 | 63 & rk, jk.offset += 3) : (Yk++, rk = 65536 + ((1023 & rk) << 10 | 1023 & Rk.charCodeAt(Yk)), kk[jk.offset] = 240 | rk >> 18, kk[jk.offset + 1] = 128 | rk >> 12 & 63, kk[jk.offset + 2] = 128 | rk >> 6 & 63, kk[jk.offset + 3] = 128 | 63 & rk, jk.offset += 4)
    }

    function mk(kk, Rk, jk) {
      kk[jk.offset++] = 255 & Rk
    }

    function hk(kk, Rk, jk) {
      kk[jk.offset++] = 255 & Rk, kk[jk.offset++] = Rk >> 8 & 255
    }

    function gk(kk, Rk, jk) {
      kk[jk.offset++] = 255 & Rk, kk[jk.offset++] = Rk >> 8 & 255
    }

    function ek(kk, Rk, jk) {
      kk[jk.offset++] = 255 & Rk, kk[jk.offset++] = Rk >> 8 & 255, kk[jk.offset++] = Rk >> 16 & 255, kk[jk.offset++] = Rk >> 24 & 255
    }

    function Wk(kk, Rk, jk) {
      const rk = Rk >> 24,
        Yk = Rk >> 16,
        Qk = Rk >> 8,
        wk = Rk;
      kk[jk.offset++] = 255 & wk, kk[jk.offset++] = 255 & Qk, kk[jk.offset++] = 255 & Yk, kk[jk.offset++] = 255 & rk
    }

    function Ok(kk, Rk, jk) {
      const rk = Math.floor(Rk / Math.pow(2, 32));
      Wk(kk, Rk >>> 0, jk), Wk(kk, rk, jk)
    }

    function Mk(kk, Rk, jk) {
      const rk = Rk / Math.pow(2, 32) | 0;
      Wk(kk, Rk >>> 0, jk), Wk(kk, rk, jk)
    }

    function kR(kk, Rk, jk) {
      ik[0] = Rk, ek(kk, fk[0], jk)
    }

    function RR(kk, Rk, jk) {
      Vk[0] = Rk, ek(kk, fk[0], jk), ek(kk, fk[1], jk)
    }
    const jR = {
        int8: mk,
        uint8: function(kk, Rk, jk) {
          kk[jk.offset++] = 255 & Rk
        },
        int16: hk,
        uint16: gk,
        int32: ek,
        uint32: Wk,
        int64: Ok,
        uint64: Mk,
        bigint64: function(kk, Rk, jk) {
          sk[0] = BigInt.asIntN(64, Rk), ek(kk, fk[0], jk), ek(kk, fk[1], jk)
        },
        biguint64: function(kk, Rk, jk) {
          sk[0] = BigInt.asIntN(64, Rk), ek(kk, fk[0], jk), ek(kk, fk[1], jk)
        },
        float32: kR,
        float64: RR,
        boolean: function(kk, Rk, jk) {
          kk[jk.offset++] = Rk ? 1 : 0
        },
        string: function(kk, Rk, jk) {
          Rk || (Rk = "");
          let rk = uk(Rk, "utf8"),
            Yk = 0;
          if (rk < 32) kk[jk.offset++] = 160 | rk, Yk = 1;
          else if (rk < 256) kk[jk.offset++] = 217, kk[jk.offset++] = rk, Yk = 2;
          else if (rk < 65536) kk[jk.offset++] = 218, gk(kk, rk, jk), Yk = 3;
          else {
            if (!(rk < 4294967296)) throw new Error("String too long");
            kk[jk.offset++] = 219, Wk(kk, rk, jk), Yk = 5
          }
          return Pk(kk, Rk, jk), Yk + rk
        },
        number: function kk(Rk, jk, rk) {
          return isNaN(jk) ? kk(Rk, 0, rk) : isFinite(jk) ? jk !== (0 | jk) ? Math.abs(jk) <= 34028235e31 && (ik[0] = jk, Math.abs(Math.abs(ik[0]) - Math.abs(jk)) < 1e-4) ? (Rk[rk.offset++] = 202, kR(Rk, jk, rk), 5) : (Rk[rk.offset++] = 203, RR(Rk, jk, rk), 9) : jk >= 0 ? jk < 128 ? (Rk[rk.offset++] = 255 & jk, 1) : jk < 256 ? (Rk[rk.offset++] = 204, Rk[rk.offset++] = 255 & jk, 2) : jk < 65536 ? (Rk[rk.offset++] = 205, gk(Rk, jk, rk), 3) : jk < 4294967296 ? (Rk[rk.offset++] = 206, Wk(Rk, jk, rk), 5) : (Rk[rk.offset++] = 207, Mk(Rk, jk, rk), 9) : jk >= -32 ? (Rk[rk.offset++] = 224 | jk + 32, 1) : jk >= -128 ? (Rk[rk.offset++] = 208, mk(Rk, jk, rk), 2) : jk >= -32768 ? (Rk[rk.offset++] = 209, hk(Rk, jk, rk), 3) : jk >= -2147483648 ? (Rk[rk.offset++] = 210, ek(Rk, jk, rk), 5) : (Rk[rk.offset++] = 211, Ok(Rk, jk, rk), 9) : kk(Rk, jk > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, rk)
        },
        utf8Write: Pk,
        utf8Length: uk
      },
      rR = new ArrayBuffer(8),
      YR = new Int32Array(rR),
      QR = new Float32Array(rR),
      wR = new Float64Array(rR),
      TR = new BigUint64Array(rR),
      cR = new BigInt64Array(rR);

    function yR(kk, Rk, jk) {
      jk > kk.length - Rk.offset && (jk = kk.length - Rk.offset);
      for (var rk = "", Yk = 0, Qk = Rk.offset, wk = Rk.offset + jk; Qk < wk; Qk++) {
        var Tk = kk[Qk];
        if (0 !== (128 & Tk))
          if (192 !== (224 & Tk))
            if (224 !== (240 & Tk)) {
              if (240 !== (248 & Tk)) {
                console.error("decode.utf8Read(): Invalid byte " + Tk + " at offset " + Qk + ". Skip to end of string: " + (Rk.offset + jk));
                break
              }(Yk = (7 & Tk) << 18 | (63 & kk[++Qk]) << 12 | (63 & kk[++Qk]) << 6 | 63 & kk[++Qk]) >= 65536 ? (Yk -= 65536, rk += String.fromCharCode(55296 + (Yk >>> 10), 56320 + (1023 & Yk))) : rk += String.fromCharCode(Yk)
            } else rk += String.fromCharCode((15 & Tk) << 12 | (63 & kk[++Qk]) << 6 | 63 & kk[++Qk]);
        else rk += String.fromCharCode((31 & Tk) << 6 | 63 & kk[++Qk]);
        else rk += String.fromCharCode(Tk)
      }
      return Rk.offset += jk, rk
    }

    function UR(kk, Rk) {
      return AR(kk, Rk) << 24 >> 24
    }

    function AR(kk, Rk) {
      return kk[Rk.offset++]
    }

    function CR(kk, Rk) {
      return ER(kk, Rk) << 16 >> 16
    }

    function ER(kk, Rk) {
      return kk[Rk.offset++] | kk[Rk.offset++] << 8
    }

    function GR(kk, Rk) {
      return kk[Rk.offset++] | kk[Rk.offset++] << 8 | kk[Rk.offset++] << 16 | kk[Rk.offset++] << 24
    }

    function LR(kk, Rk) {
      return GR(kk, Rk) >>> 0
    }

    function DR(kk, Rk) {
      return YR[0] = GR(kk, Rk), QR[0]
    }

    function bR(kk, Rk) {
      return YR[0] = GR(kk, Rk), YR[1] = GR(kk, Rk), wR[0]
    }

    function BR(kk, Rk) {
      const jk = LR(kk, Rk);
      return GR(kk, Rk) * Math.pow(2, 32) + jk
    }

    function IR(kk, Rk) {
      const jk = LR(kk, Rk);
      return LR(kk, Rk) * Math.pow(2, 32) + jk
    }
    const dR = {
        utf8Read: yR,
        int8: UR,
        uint8: AR,
        int16: CR,
        uint16: ER,
        int32: GR,
        uint32: LR,
        float32: DR,
        float64: bR,
        int64: BR,
        uint64: IR,
        bigint64: function(kk, Rk) {
          return YR[0] = GR(kk, Rk), YR[1] = GR(kk, Rk), cR[0]
        },
        biguint64: function(kk, Rk) {
          return YR[0] = GR(kk, Rk), YR[1] = GR(kk, Rk), TR[0]
        },
        boolean: function(kk, Rk) {
          return AR(kk, Rk) > 0
        },
        string: function(kk, Rk) {
          const jk = kk[Rk.offset++];
          let rk;
          return jk < 192 ? rk = 31 & jk : 217 === jk ? rk = AR(kk, Rk) : 218 === jk ? rk = ER(kk, Rk) : 219 === jk && (rk = LR(kk, Rk)), yR(kk, Rk, rk)
        },
        number: function(kk, Rk) {
          const jk = kk[Rk.offset++];
          return jk < 128 ? jk : 202 === jk ? DR(kk, Rk) : 203 === jk ? bR(kk, Rk) : 204 === jk ? AR(kk, Rk) : 205 === jk ? ER(kk, Rk) : 206 === jk ? LR(kk, Rk) : 207 === jk ? IR(kk, Rk) : 208 === jk ? UR(kk, Rk) : 209 === jk ? CR(kk, Rk) : 210 === jk ? GR(kk, Rk) : 211 === jk ? BR(kk, Rk) : jk > 223 ? -1 * (255 - jk + 1) : void 0
        },
        stringCheck: function(kk, Rk) {
          const jk = kk[Rk.offset];
          return jk < 192 && jk > 160 || 217 === jk || 218 === jk || 219 === jk
        }
      },
      lR = {},
      SR = new Map;

    function qR(kk, Rk) {
      Rk.constructor && (Object.prototype.hasOwnProperty.call(Rk, "constructor") && null == Rk.constructor[Symbol.metadata] && Qk(Rk.constructor), SR.set(Rk.constructor, kk), lR[kk] = Rk), Rk.encode && (jR[kk] = Rk.encode), Rk.decode && (dR[kk] = Rk.decode)
    }

    function nR(kk) {
      for (const Rk in kk) qR(Rk, kk[Rk]);
      return kk => lr(kk)
    }
    const KR = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function aR() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function pR(kk) {
      return kk._stream ??= aR()
    }

    function zR(kk, Rk, jk) {
      0 === Rk.activeViews.size && pR(kk).broadcastPending.add(jk)
    }

    function FR(kk, Rk, jk, rk) {
      const Qk = kk._stream;
      if (void 0 === Qk) return !0;
      let wk = !1;
      return Qk.broadcastPending.delete(rk) ? wk = !0 : Qk.sentBroadcast.delete(rk) && Qk.broadcastDeletes.add(rk), Rk.forEachActiveView((kk => {
        const Rk = Qk.pendingByView.get(kk.id);
        if (Rk?.has(rk)) return Rk.delete(rk), void(wk = !0);
        const Tk = Qk.sentByView.get(kk.id);
        if (Tk?.has(rk)) {
          Tk.delete(rk);
          let Rk = kk.changes.get(jk);
          void 0 === Rk && (Rk = new Map, kk.changes.set(jk, Rk)), Rk.set(rk, Yk.DELETE)
        }
      })), wk
    }

    function HR(kk, Rk) {
      const jk = kk._stream?.pendingByView;
      if (void 0 === jk) return !1;
      for (const [rk, Yk] of jk)
        if (Yk.size > 0 && void 0 !== Rk.activeViews.get(rk)?.deref()) return !0;
      return !1
    }

    function ZR(kk) {
      const Rk = kk._stream;
      return void 0 !== Rk && (Rk.broadcastPending.size > 0 || Rk.broadcastDeletes.size > 0)
    }

    function oR(kk, Rk, jk) {
      const rk = pR(kk);
      let Yk = rk.pendingByView.get(Rk);
      void 0 === Yk && (Yk = new Set, rk.pendingByView.set(Rk, Yk)), Yk.add(jk)
    }

    function tR(kk, Rk) {
      const jk = kk._stream;
      void 0 !== jk && (jk.pendingByView.delete(Rk), jk.sentByView.delete(Rk), jk.priorityByView?.delete(Rk))
    }
    const XR = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function xR(kk) {
      if (null == kk || "object" !== typeof kk) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Rk,
        max: jk
      } = kk;
      if ("number" !== typeof Rk || "number" !== typeof jk || !(jk > Rk) || !Number.isFinite(Rk) || !Number.isFinite(jk)) throw new Error(`t.quantized(): require finite min < max (got min=${Rk}, max=${jk}).`);
      const rk = kk.bits ?? 16;
      if (8 !== rk && 16 !== rk && 32 !== rk) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${rk}).`);
      const Yk = kk.mode ?? "clamp";
      if ("clamp" !== Yk && "wrap" !== Yk) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Yk)}).`);
      const Qk = "wrap" === Yk,
        wk = Math.pow(2, rk);
      return {
        min: Rk,
        max: jk,
        bits: rk,
        wrap: Qk,
        wire: XR[rk],
        range: jk - Rk,
        span: Qk ? wk : Rk === -jk ? wk - 2 : wk - 1
      }
    }

    function JR(kk) {
      return null !== kk && "object" === typeof kk && void 0 !== kk.quantized
    }

    function NR(kk, Rk) {
      if (kk.wrap) {
        if (!Number.isFinite(Rk)) return 0;
        const jk = kk.range;
        let rk = (Rk - kk.min) % jk;
        rk < 0 && (rk += jk);
        const Yk = kk.span;
        return Math.floor(rk / jk * Yk + .5) % Yk
      }
      if (Rk !== Rk) return 0;
      const jk = Rk < kk.min ? kk.min : Rk > kk.max ? kk.max : Rk;
      return Math.floor((jk - kk.min) / kk.range * kk.span + .5)
    }

    function vR(kk, Rk) {
      return kk.min + Rk / kk.span * kk.range
    }

    function fR(kk) {
      const Rk = jR[kk.wire];
      return (jk, rk, Yk) => Rk(jk, NR(kk, rk), Yk)
    }
    class iR {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(kk) {
        const Rk = Object.getPrototypeOf(kk);
        if (Rk !== Fr) {
          let jk = iR.inheritedTypes.get(Rk);
          jk || (jk = new Set, iR.inheritedTypes.set(Rk, jk)), jk.add(kk)
        }
      }
      static cache(kk) {
        let Rk = iR.cachedContexts.get(kk);
        return Rk || (Rk = new iR(kk), iR.cachedContexts.set(kk, Rk)), Rk
      }
      constructor(kk) {
        kk && this.discoverTypes(kk)
      }
      has(kk) {
        return this.schemas.has(kk)
      }
      get(kk) {
        return this.types[kk]
      }
      add(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(kk) && (this.types[Rk] = kk, null == kk[Symbol.metadata] && gR.initialize(kk), this.schemas.set(kk, Rk), !0)
      }
      getTypeId(kk) {
        return this.schemas.get(kk)
      }
      discoverTypes(kk) {
        if (!this.add(kk)) return;
        iR.inheritedTypes.get(kk)?.forEach((kk => {
          this.discoverTypes(kk)
        }));
        let Rk = kk;
        for (;
          (Rk = Object.getPrototypeOf(Rk)) && Rk !== Fr && Rk !== Function.prototype;) this.discoverTypes(Rk);
        const jk = kk[Symbol.metadata];
        (jk[zk] || jk[xk]) && (this.hasFilters = !0);
        for (const rk in jk) {
          const kk = jk[rk].type;
          if ("string" !== typeof kk && !JR(kk))
            if ("function" === typeof kk) this.discoverTypes(kk);
            else {
              const Rk = Object.values(kk)[0];
              if ("string" === typeof Rk) continue;
              this.discoverTypes(Rk)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function VR(kk) {
      const Rk = uR(kk);
      return Rk ? {
        complexTypeKlass: lR[Rk],
        childType: kk[Rk]
      } : {
        complexTypeKlass: !1,
        childType: kk
      }
    }

    function sR(kk, Rk) {
      const jk = PR(kk),
        rk = uR(jk),
        Yk = rk && uR(jk[rk]);
      if (Yk) throw new Error(`${Rk?`${Rk}: `:""}@colyseus/schema: nested collections are not supported ("${rk}" of "${Yk}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Yk} in a Schema class.`);
      return jk
    }

    function uR(kk) {
      return "object" === typeof kk && null !== kk ? Object.keys(kk).find((kk => void 0 !== lR[kk])) : void 0
    }

    function PR(kk) {
      if ("object" !== typeof kk || null === kk) return kk;
      if (Array.isArray(kk)) return {
        array: PR(kk[0])
      };
      const Rk = function(kk) {
        const Rk = Object.keys(kk),
          jk = Rk.filter((kk => /\d+/.test(kk)));
        if (jk.length > 0 && jk.length === Rk.length / 2 && kk[kk[jk[0]]] == jk[0]) return "number";
        if (Rk.length > 0 && Rk.every((Rk => kk[Rk] === Rk))) return "string"
      }(kk);
      if (Rk) return Rk;
      if (JR(kk)) return "string" === typeof kk.quantized.wire ? kk : {
        quantized: xR(kk.quantized)
      };
      if (void 0 !== kk.type) return PR(kk.type);
      const jk = uR(kk);
      return jk && (kk[jk] = PR(kk[jk])), kk
    }
    const mR = [pk, Hk, Zk, tk, Xk, xk, Kk];

    function hR(kk, Rk, jk) {
      kk[Rk] || Object.defineProperty(kk, Rk, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), kk[Rk].push(jk)
    }
    const gR = {
        addField(kk, Rk, jk, rk, Yk) {
          if (Rk >= 63) throw new Error(`Can't define field '${jk}'.\nSchema instances may only have up to 63 fields.`);
          kk[Rk] = Object.assign(kk[Rk] || {}, {
            type: rk,
            index: Rk,
            name: jk
          }), Object.defineProperty(kk, qk, {
            value: kk[qk] || {},
            enumerable: !1,
            configurable: !0
          }), kk[qk][jk] = Yk || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(kk, ak, {
            value: Rk,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(kk, jk, {
            value: Rk,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof kk[Rk].type || JR(kk[Rk].type) || (void 0 === kk[pk] && Object.defineProperty(kk, pk, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), kk[pk].push(Rk));
          const Qk = kk[Rk].type;
          if (Qk && "object" === typeof Qk && void 0 !== Qk.stream) {
            if (void 0 !== Qk.array) throw new Error(KR);
            kk[Rk].stream = !0, kk[xk] || Object.defineProperty(kk, xk, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), kk[xk].includes(Rk) || kk[xk].push(Rk);
            const Yk = rk?.priority;
            "function" === typeof Yk && gR.setStreamPriority(kk, jk, Yk)
          }
        },
        setTag(kk, Rk, jk) {
          const rk = kk[Rk];
          if (kk[rk].tag = jk, kk[zk] || (Object.defineProperty(kk, zk, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(kk, Fk, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), kk[zk].push(rk), jk < 0) kk[Fk][jk] || (kk[Fk][jk] = []), kk[Fk][jk].push(rk);
          else
            for (let Yk = jk; Yk > 0; Yk &= Yk - 1) {
              const Rk = Yk & -Yk;
              kk[Fk][Rk] || (kk[Fk][Rk] = []), kk[Fk][Rk].push(rk)
            }
        },
        setUnreliable(kk, Rk) {
          const jk = kk[Rk];
          if ("string" !== typeof kk[jk].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Rk}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          kk[jk].unreliable = !0, kk[Hk] || Object.defineProperty(kk, Hk, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[Hk].push(jk)
        },
        setPatchOnly(kk, Rk) {
          const jk = kk[Rk];
          if (kk[jk].fullStateOnly) throw new Error(`field "${Rk}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          kk[jk].patchOnly = !0, hR(kk, Zk, jk), hR(kk, tk, jk)
        },
        setDeprecated(kk, Rk) {
          const jk = kk[Rk];
          kk[jk].deprecated = !0, hR(kk, tk, jk), Object.defineProperty(kk, jk, {
            value: kk[jk],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(kk, Rk) {
          const jk = kk[Rk];
          if (kk[jk].patchOnly) throw new Error(`field "${Rk}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          kk[jk].fullStateOnly = !0, hR(kk, Xk, jk)
        },
        setStream(kk, Rk) {
          const jk = kk[Rk];
          kk[jk].stream = !0, kk[xk] || Object.defineProperty(kk, xk, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[xk].push(jk)
        },
        setStreamPriority(kk, Rk, jk) {
          const rk = kk[Rk];
          kk[Jk] || Object.defineProperty(kk, Jk, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[Jk][rk] = jk
        },
        getStreamPriority: (kk, Rk) => kk?.[Jk]?.[Rk],
        defineField(kk, Rk, jk, rk, Yk) {
          const Qk = sR(Yk, `${kk.name}.${rk}`),
            {
              complexTypeKlass: wk,
              childType: Tk
            } = VR(Qk);
          gR.addField(Rk, jk, rk, Qk, qr(rk, jk, Tk, wk)), Rk[qk][rk] && Object.defineProperty(kk.prototype, rk, Rk[qk][rk]), ("string" === typeof Qk || JR(Qk)) && (Rk[Kk] || Object.defineProperty(Rk, Kk, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Rk[Kk][jk] = "string" === typeof Qk ? jR[Qk] : fR(Qk.quantized))
        },
        setFields(kk, Rk) {
          const jk = kk.prototype.constructor;
          iR.register(jk);
          const rk = Object.getPrototypeOf(jk),
            Yk = rk && rk[Symbol.metadata],
            Qk = gR.initialize(jk);
          jk[ck] || (jk[ck] = Fr[ck]), jk[yk] || (jk[yk] = Fr[yk]), jk[Uk] || (jk[Uk] = Fr[Uk]), jk.prototype.toJSON || (jk.prototype.toJSON = Fr.prototype.toJSON);
          let wk = Qk[ak] ?? (Yk && Yk[ak]) ?? -1;
          wk++, Qk[Kk] || Object.defineProperty(Qk, Kk, {
            value: Yk?.[Kk] ? [...Yk[Kk]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Tk in Rk) {
            if (void 0 !== Qk[Tk]) throw new Error(`@colyseus/schema: Duplicate '${Tk}' definition on '${jk.name||"(anonymous)"}'.`);
            gR.defineField(jk, Qk, wk, Tk, Rk[Tk]), wk++
          }
          return kk
        },
        isDeprecated: (kk, Rk) => !0 === kk[Rk].deprecated,
        initialize(kk) {
          const Rk = Object.getPrototypeOf(kk),
            jk = Rk[Symbol.metadata];
          let rk = kk[Symbol.metadata] ?? Object.create(null);
          if (Rk !== Fr && rk === jk && (rk = Object.create(null), jk)) {
            Object.setPrototypeOf(rk, jk), Object.defineProperty(rk, ak, {
              value: jk[ak],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== jk[zk] && (Object.defineProperty(rk, zk, {
              value: [...jk[zk]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(rk, Fk, {
              value: {
                ...jk[Fk]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const kk of mR) {
              const Rk = jk[kk];
              void 0 !== Rk && Object.defineProperty(rk, kk, {
                value: [...Rk],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(rk, qk, {
              value: {
                ...jk[qk]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(kk, Symbol.metadata, {
            value: rk,
            writable: !1,
            configurable: !0
          }), rk
        },
        isValidInstance: kk => kk.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(kk.constructor[Symbol.metadata], ak),
        getFields(kk) {
          const Rk = kk[Symbol.metadata],
            jk = {};
          for (let rk = 0; rk <= Rk[ak]; rk++) jk[Rk[rk].name] = Rk[rk].type;
          return jk
        },
        hasViewTagAtIndex: (kk, Rk) => kk?.[zk]?.includes(Rk),
        hasUnreliableAtIndex: (kk, Rk) => kk?.[Hk]?.includes(Rk),
        hasPatchOnlyAtIndex: (kk, Rk) => kk?.[Zk]?.includes(Rk),
        hasFullStateOnlyAtIndex: (kk, Rk) => kk?.[Xk]?.includes(Rk),
        hasStreamAtIndex: (kk, Rk) => kk?.[xk]?.includes(Rk)
      },
      eR = (kk, Rk, jk) => kk(Rk, jk);
    class WR {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(kk) {
        this.ops = new Uint8Array(Math.max(kk + 1, 1))
      }
      record(kk, Rk) {
        const jk = this.ops[kk];
        0 === jk ? this.ops[kk] = Rk : (jk === Yk.DELETE || jk === Yk.ADD && Rk === Yk.DELETE_AND_ADD) && (this.ops[kk] = Yk.DELETE_AND_ADD), kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      recordDelete(kk, Rk) {
        this.ops[kk] = Rk, kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      recordRaw(kk, Rk) {
        this.record(kk, Rk)
      }
      operationAt(kk) {
        const Rk = this.ops[kk];
        return 0 === Rk ? void 0 : Rk
      }
      setOperationAt(kk, Rk) {
        this.ops[kk] = Rk
      }
      forEach(kk) {
        this.forEachWithCtx(kk, eR)
      }
      forEachWithCtx(kk, Rk) {
        let jk = this.dirtyLow,
          rk = this.dirtyHigh;
        const Yk = this.ops;
        for (; 0 !== jk;) {
          const rk = jk & -jk,
            Qk = 31 - Math.clz32(rk);
          jk ^= rk, Rk(kk, Qk, Yk[Qk])
        }
        for (; 0 !== rk;) {
          const jk = rk & -rk,
            Qk = 31 - Math.clz32(jk) + 32;
          rk ^= jk, Rk(kk, Qk, Yk[Qk])
        }
      }
      size() {
        return MR(this.dirtyLow) + MR(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class OR {
      Cx = new Map;
      pureOps = [];
      record(kk, Rk) {
        const jk = this.Cx.get(kk);
        void 0 === jk ? this.Cx.set(kk, Rk) : (jk === Yk.DELETE || jk === Yk.ADD && Rk === Yk.DELETE_AND_ADD) && this.Cx.set(kk, Yk.DELETE_AND_ADD)
      }
      recordDelete(kk, Rk) {
        this.Cx.set(kk, Rk)
      }
      recordRaw(kk, Rk) {
        this.Cx.set(kk, Rk)
      }
      recordPure(kk) {
        this.pureOps.push([this.Cx.size, kk])
      }
      operationAt(kk) {
        return this.Cx.get(kk)
      }
      setOperationAt(kk, Rk) {
        this.Cx.has(kk) && this.Cx.set(kk, Rk)
      }
      forEach(kk) {
        this.forEachWithCtx(kk, eR)
      }
      forEachWithCtx(kk, Rk) {
        const jk = this.pureOps;
        if (jk.length > 0) {
          let rk = 0,
            Yk = 0;
          for (const [Qk, wk] of this.Cx) {
            for (; rk < jk.length && jk[rk][0] <= Yk;) {
              const Yk = jk[rk++][1];
              Rk(kk, -Yk, Yk)
            }
            Rk(kk, Qk, wk), Yk++
          }
          for (; rk < jk.length;) {
            const Yk = jk[rk++][1];
            Rk(kk, -Yk, Yk)
          }
        } else
          for (const [rk, Yk] of this.Cx) Rk(kk, rk, Yk)
      }
      size() {
        return this.Cx.size + this.pureOps.length
      }
      has() {
        return this.Cx.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Cx.clear(), this.pureOps.length = 0
      }
      shift(kk) {
        const Rk = new Map;
        for (const [jk, rk] of this.Cx) Rk.set(jk + kk, rk);
        this.Cx = Rk
      }
    }

    function MR(kk) {
      return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
    }

    function kj(kk) {
      if (void 0 === kk) return 0;
      let Rk = 0;
      for (let jk = 0, rk = kk.length; jk < rk; jk++) {
        const rk = kk[jk];
        rk < 32 && (Rk |= 1 << rk)
      }
      return Rk
    }

    function Rj(kk) {
      const Rk = kk.constructor;
      if (Object.prototype.hasOwnProperty.call(Rk, nk)) return Rk[nk];
      const jk = Rk[Symbol.metadata],
        rk = gR.isValidInstance(kk),
        Yk = (jk?.[zk]?.length ?? 0) > 0,
        Qk = function(kk) {
          const Rk = [],
            jk = [],
            rk = [],
            Yk = [],
            Qk = kk?.[ak];
          if (void 0 === Qk) return {
            names: Rk,
            types: jk,
            tags: rk,
            encoders: Yk
          };
          const wk = kk[Kk];
          for (let Tk = 0; Tk <= Qk; Tk++) {
            const Qk = kk[Tk];
            void 0 !== Qk ? (Rk[Tk] = Qk.name, jk[Tk] = Qk.type, rk[Tk] = Qk.tag, Yk[Tk] = wk?.[Tk]) : (Rk[Tk] = void 0, jk[Tk] = void 0, rk[Tk] = void 0, Yk[Tk] = void 0)
          }
          return {
            names: Rk,
            types: jk,
            tags: rk,
            encoders: Yk
          }
        }(jk),
        wk = rk && !Yk ? void 0 : Rk[Ak],
        Tk = {
          encoder: Rk[yk],
          filter: wk,
          metadata: jk,
          isSchema: rk,
          filterBitmask: rk ? kj(jk?.[zk]) : 0,
          hasAnyFullStateOnly: (jk?.[Xk]?.length ?? 0) > 0,
          hasAnyUnreliable: (jk?.[Hk]?.length ?? 0) > 0,
          hasAnyStream: (jk?.[xk]?.length ?? 0) > 0,
          hasAnyView: Yk,
          fullStateOnlyBitmask: kj(jk?.[Xk]),
          unreliableBitmask: kj(jk?.[Hk]),
          streamBitmask: kj(jk?.[xk]),
          names: Qk.names,
          types: Qk.types,
          tags: Qk.tags,
          encoders: Qk.encoders
        };
      return Object.defineProperty(Rk, nk, {
        value: Tk,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Tk
    }

    function jj(kk, Rk) {
      if (void 0 !== kk.parentRef && Rk(kk.parentRef, kk._parentIndex)) return !0;
      for (let jk = kk.extraParents; void 0 !== jk; jk = jk.next)
        if (Rk(jk.ref, jk.index)) return !0;
      return !1
    }
    const rj = (kk, Rk) => {
        kk.isFieldUnreliable(Rk) ? kk.ensureUnreliableRecorder().record(Rk, Yk.ADD) : kk.record(Rk, Yk.ADD)
      },
      Yj = (kk, Rk) => kk(Rk);

    function Qj(kk, Rk, jk) {
      const rk = kk.refTarget;
      if (void 0 !== rk[Dk]) {
        if (kk.isPatchOnly) return;
        if (Array.isArray(rk.items)) {
          const kk = rk.items;
          for (let rk = 0, Yk = kk.length; rk < Yk; rk++) void 0 !== kk[rk] && jk(Rk, rk)
        } else if (void 0 !== rk.journal)
          for (const [kk, Yk] of rk.journal.keyByIndex) rk.$items.has(Yk) && jk(Rk, kk);
        else if (void 0 !== rk.$items)
          for (const kk of rk.$items.keys()) jk(Rk, kk)
      } else {
        const Yk = kk.metadata;
        if (!Yk) return;
        const Qk = Yk[ak] ?? -1,
          wk = Yk[tk],
          Tk = kk.encDescriptor.names;
        for (let kk = 0; kk <= Qk; kk++) {
          const Yk = Tk[kk];
          if (void 0 === Yk) continue;
          if (wk && wk.includes(kk)) continue;
          const Qk = rk[Yk];
          void 0 !== Qk && null !== Qk && jk(Rk, kk)
        }
      }
    }

    function wj(kk, Rk, jk, rk) {
      ! function(kk, Rk, jk) {
        if (!Rk) return;
        const rk = Rk[Lk],
          Yk = !rk._isSchema;
        let Qk;
        Yk ? (Rk = rk.parent, jk = rk.parentIndex, Qk = Rk?.[Lk].metadata) : Qk = rk.metadata;
        const wk = (Qk?.[Zk]?.includes(jk) ? Kj : 0) | (Qk?.[Xk]?.includes(jk) ? aj : 0),
          Tk = rk.flags & Fj | wk,
          ck = kk.flags;
        kk.flags = ck | Tk;
        Tk & ~ck & aj && (kk.reset(), kk.unreliableRecorder?.reset());
        const yk = kk.root?.types;
        if (!yk?.hasFilters) return;
        const Uk = Qk?.[zk]?.includes(jk) ?? !1,
          Ak = Qk?.[xk]?.includes(jk) ?? !1,
          Ck = rk.isFiltered || Uk || Ak;
        if (kk.isFiltered = Ck, Ak && !Yk) {
          kk.isStreamCollection = !0;
          const Rk = pR(kk.ref);
          if (void 0 === Rk.priority) {
            const kk = gR.getStreamPriority(Qk, jk);
            void 0 !== kk && (Rk.priority = kk)
          }
          kk.root?.registerStream(kk.ref)
        }
        if (Ck) {
          const Rk = cj(kk);
          kk.isVisibilitySharedWithParent = rk.isFiltered && Rk && !Ak && (!Uk || Yk && Qk[jk].tag !== Lr)
        }
      }(kk, Rk, jk), kk.isFullStateOnly || (kk.has() && kk.root?.enqueueChangeTree(kk), kk.unreliableRecorder?.has() && kk.root?.enqueueUnreliable(kk), kk.has() || kk.unreliableRecorder?.has() || kk.root?.enqueueChangeTree(kk))
    }

    function Tj(kk) {
      const Rk = kk.pendingFilterRefresh;
      for (let jk = 0; jk < Rk.length; jk++) {
        const kk = Rk[jk];
        0 !== (kk.flags & zj) && yj(kk)
      }
      Rk.length = 0
    }

    function cj(kk) {
      return kk._isSchema || "string" !== typeof kk.refTarget[Dk]
    }

    function yj(kk) {
      kk.flags &= ~zj;
      const Rk = kk.root;
      if (void 0 === Rk || void 0 === kk.parentRef) return;
      const jk = cj(kk);
      let rk = Gj(kk, kk.parentRef, kk._parentIndex, jk);
      for (let Qk = kk.extraParents; void 0 !== Qk && rk !== Ej; Qk = Qk.next) rk |= Gj(kk, Qk.ref, Qk.index, jk);
      if (0 === rk) return;
      kk.isVisibilitySharedWithParent = 0 !== (rk & Cj);
      const Yk = 0 === (rk & Aj);
      Yk !== kk.isFiltered && (kk.isFiltered = Yk, Yk || kk.isFullStateOnly || (kk.forEachLiveWithCtx(kk, rj), kk.has() && Rk.enqueueChangeTree(kk), kk.unreliableRecorder?.has() && Rk.enqueueUnreliable(kk)), kk.forEachChildWithCtx(kk, Lj))
    }
    const Uj = 1,
      Aj = 2,
      Cj = 4,
      Ej = Uj | Aj | Cj;

    function Gj(kk, Rk, jk, rk) {
      const Yk = Rk[Lk];
      if (Yk.root !== kk.root || ! function(kk, Rk, jk) {
          const rk = Rk.refTarget;
          if (Rk.isArray) {
            const Rk = rk.items,
              Yk = Rk[jk];
            if (void 0 !== Yk && Yk[Lk] === kk) return !0;
            for (let jk = 0, rk = Rk.length; jk < rk; jk++) {
              const rk = Rk[jk];
              if (void 0 !== rk && rk[Lk] === kk) return !0
            }
            return !1
          }
          const Yk = Rk.getValue(jk);
          return void 0 !== Yk && Yk[Lk] === kk
        }(kk, Yk, jk)) return 0;
      Yk.flags & zj && yj(Yk);
      let Qk = Uj;
      if (Yk._isSchema) {
        void 0 !== Yk.encDescriptor.tags[jk] || Yk.isFieldStream(jk) || (Yk.isFiltered ? rk && (Qk |= Cj) : Qk |= Aj)
      } else if (Yk.isFiltered) {
        if (rk && !Yk.isStreamCollection) {
          const kk = Yk.parent?.[Lk];
          (kk?._isSchema ? kk.encDescriptor.tags[Yk.parentIndex] : void 0) !== Lr && (Qk |= Cj)
        }
      } else Qk |= Aj;
      return Qk
    }
    const Lj = (kk, Rk, jk) => {
      yj(Rk)
    };

    function Dj(kk, Rk, jk, rk) {
      if (kk.addParent(Rk, rk), !jk) return;
      const Yk = jk.add(kk);
      jk !== kk.root && (kk.root = jk, wj(kk, Rk, rk));
      const Qk = Rk?.[Lk];
      if (void 0 !== Qk && void 0 !== Qk.subscribedViews && void 0 !== Rk[Dk] && function(kk, Rk, jk, rk) {
          const Yk = kk.subscribedViews;
          if (void 0 === Yk) return;
          const Qk = kk.isStreamCollection,
            wk = Qk ? kk.ref : void 0,
            Tk = Qk ? void 0 : jk[Lk];
          for (let ck = 0, yk = Yk.length; ck < yk; ck++) {
            let kk = Yk[ck];
            for (; 0 !== kk;) {
              const jk = kk & -kk;
              kk ^= jk;
              const yk = 32 * ck + (31 - Math.clz32(jk)),
                Uk = rk.activeViews.get(yk),
                Ak = Uk?.deref();
              void 0 !== Ak ? Qk ? oR(wk, yk, Rk) : void 0 !== Tk && Ak.markVisible(Tk) : Yk[ck] &= ~jk
            }
          }
        }(Qk, rk, kk.ref, jk), Yk) {
        let Rk = dj[lj];
        void 0 === Rk && (Rk = {
          parentRef: void 0,
          root: void 0
        }, dj[lj] = Rk), Rk.parentRef = kk.ref, Rk.root = jk, lj++, Bj(kk, Rk, Sj), lj--
      }
    }

    function bj(kk, Rk, jk) {
      kk(Rk, jk)
    }

    function Bj(kk, Rk, jk) {
      const rk = kk.refTarget;
      if (rk[Dk]) {
        if ("string" !== typeof rk[Dk]) {
          const kk = rk.items;
          if (void 0 !== kk)
            for (let rk = 0, Yk = kk.length; rk < Yk; rk++) {
              const Yk = kk[rk];
              Yk && jk(Rk, Yk[Lk], rk)
            } else {
              const kk = rk.$items,
                Yk = rk._collectionIndexes;
              for (const rk of kk.keys()) {
                const Qk = kk.get(rk);
                Qk && jk(Rk, Qk[Lk], Yk?.[rk] ?? rk)
              }
            }
        }
      } else {
        const Yk = kk.metadata,
          Qk = Yk?.[pk];
        if (!Qk) return;
        const wk = kk.encDescriptor.names;
        for (let kk = 0, Tk = Qk.length; kk < Tk; kk++) {
          const Yk = Qk[kk],
            Tk = rk[wk[Yk]];
          Tk && jk(Rk, Tk[Lk], Yk)
        }
      }
    }

    function Ij(kk, Rk, jk) {
      Rk.root !== kk ? Rk.setRoot(kk) : kk.add(Rk)
    }
    const dj = [];
    let lj = 0;

    function Sj(kk, Rk, jk) {
      if (Rk.root === kk.root) return kk.root.add(Rk), void kk.root.moveNextToParent(Rk);
      Rk.setParent(kk.parentRef, kk.root, jk)
    }

    function qj(kk, Rk, jk) {
      const rk = (3 & jk) << 3;
      return jk < 4 ? kk >>> rk & 255 : Rk >>> rk & 255
    }
    const nj = (kk, Rk, jk) => kk(Rk, jk);
    const Kj = 16,
      aj = 32,
      pj = 128,
      zj = 256,
      Fj = Kj | aj;
    class Hj {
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
      set isFiltered(kk) {
        this.flags = kk ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(kk) {
        this.flags = kk ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(kk) {
        this.flags = kk ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(kk) {
        this.flags = kk ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Kj)
      }
      set isPatchOnly(kk) {
        this.flags = kk ? this.flags | Kj : this.flags & ~Kj
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & aj)
      }
      set isFullStateOnly(kk) {
        this.flags = kk ? this.flags | aj : this.flags & ~aj
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(kk) {
        this.flags = kk ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & pj)
      }
      set needsRestage(kk) {
        this.flags = kk ? this.flags | pj : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new WR(this.metadata?.[ak] ?? 0) : new OR), this.unreliableRecorder
      }
      isFieldUnreliable(kk) {
        const Rk = this.encDescriptor;
        return !!Rk.hasAnyUnreliable && (kk < 32 ? 0 !== (Rk.unreliableBitmask & 1 << kk) : gR.hasUnreliableAtIndex(this.metadata, kk))
      }
      isFieldFullStateOnly(kk) {
        if (this.isFullStateOnly) return !0;
        const Rk = this.encDescriptor;
        return !!Rk.hasAnyFullStateOnly && (kk < 32 ? 0 !== (Rk.fullStateOnlyBitmask & 1 << kk) : gR.hasFullStateOnlyAtIndex(this.metadata, kk))
      }
      isFieldStream(kk) {
        const Rk = this.encDescriptor;
        return !!Rk.hasAnyStream && (kk < 32 ? 0 !== (Rk.streamBitmask & 1 << kk) : gR.hasStreamAtIndex(this.metadata, kk))
      }
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        this.ref = kk, this.refTarget = Rk;
        const jk = Rj(kk);
        this.encDescriptor = jk, this.metadata = jk.metadata;
        const rk = jk.isSchema;
        if (this._isSchema = rk, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, rk) {
          const kk = this.metadata?.[ak] ?? 0;
          kk > 7 && (this.ops = new Uint8Array(kk + 1))
        } else this.collDirty = new Map
      }
      _opAt(kk) {
        const Rk = this.ops;
        if (void 0 !== Rk) return Rk[kk];
        const jk = (3 & kk) << 3;
        return kk < 4 ? this.opsLow >>> jk & 255 : this.opsHigh >>> jk & 255
      }
      _opPut(kk, Rk) {
        const jk = this.ops;
        if (void 0 !== jk) return void(jk[kk] = Rk);
        const rk = (3 & kk) << 3,
          Yk = ~(255 << rk);
        kk < 4 ? this.opsLow = this.opsLow & Yk | Rk << rk : this.opsHigh = this.opsHigh & Yk | Rk << rk
      }
      _markDirty(kk) {
        kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      record(kk, Rk) {
        if (this._isSchema) {
          const jk = this._opAt(kk);
          0 === jk ? this._opPut(kk, Rk) : (jk === Yk.DELETE || jk === Yk.ADD && Rk === Yk.DELETE_AND_ADD) && this._opPut(kk, Yk.DELETE_AND_ADD), this._markDirty(kk)
        } else {
          const jk = this.collDirty,
            rk = jk.get(kk);
          let Qk;
          Qk = void 0 === rk ? Rk : rk === Yk.DELETE || rk === Yk.ADD && Rk === Yk.DELETE_AND_ADD ? Yk.DELETE_AND_ADD : rk, jk.set(kk, Qk)
        }
      }
      recordDelete(kk, Rk) {
        this._isSchema ? (this._opPut(kk, Rk), this._markDirty(kk)) : this.collDirty.set(kk, Rk)
      }
      recordRaw(kk, Rk) {
        this._isSchema ? (this._opPut(kk, Rk), this._markDirty(kk)) : this.collDirty.set(kk, Rk)
      }
      recordPure(kk) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, kk])
      }
      operationAt(kk) {
        if (this._isSchema) {
          const Rk = this._opAt(kk);
          return 0 === Rk ? void 0 : Rk
        }
        return this.collDirty.get(kk)
      }
      setOperationAt(kk, Rk) {
        if (this._isSchema) this._opPut(kk, Rk);
        else {
          const jk = this.collDirty;
          jk.has(kk) && jk.set(kk, Rk)
        }
      }
      forEach(kk) {
        this.forEachWithCtx(kk, nj)
      }
      forEachWithCtx(kk, Rk) {
        if (this._isSchema) {
          let jk = this.dirtyLow,
            rk = this.dirtyHigh;
          const Yk = this.ops;
          if (void 0 !== Yk) {
            for (; 0 !== jk;) {
              const rk = jk & -jk,
                Qk = 31 - Math.clz32(rk);
              jk ^= rk, Rk(kk, Qk, Yk[Qk])
            }
            for (; 0 !== rk;) {
              const jk = rk & -rk,
                Qk = 31 - Math.clz32(jk) + 32;
              rk ^= jk, Rk(kk, Qk, Yk[Qk])
            }
          } else {
            const rk = this.opsLow,
              Yk = this.opsHigh;
            for (; 0 !== jk;) {
              const Qk = jk & -jk,
                wk = 31 - Math.clz32(Qk);
              jk ^= Qk, Rk(kk, wk, qj(rk, Yk, wk))
            }
          }
          return
        }
        const jk = this.collDirty,
          rk = this.collPureOps;
        if (void 0 !== rk && rk.length > 0) {
          let Yk = 0,
            Qk = 0;
          for (const [wk, Tk] of jk) {
            for (; Yk < rk.length && rk[Yk][0] <= Qk;) {
              const jk = rk[Yk++][1];
              Rk(kk, -jk, jk)
            }
            Rk(kk, wk, Tk), Qk++
          }
          for (; Yk < rk.length;) {
            const jk = rk[Yk++][1];
            Rk(kk, -jk, jk)
          }
        } else
          for (const [Yk, Qk] of jk) Rk(kk, Yk, Qk)
      }
      size() {
        return this._isSchema ? MR(this.dirtyLow) + MR(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(kk, Rk) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const jk = this.collDirty,
          rk = new Map,
          Qk = !this.paused && !this.isFullStateOnly;
        if (kk > 0)
          for (const [Yk, wk] of jk) Yk < kk && rk.set(Yk, wk);
        if (Qk)
          for (let wk = 0; wk < Rk; wk++) rk.set(kk + wk, Yk.ADD);
        for (const [Yk, wk] of jk) Yk >= kk && rk.set(Yk + Rk, wk);
        this.collDirty = rk, Qk && this.root?.enqueueChangeTree(this)
      }
      removeAt(kk, Rk) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const jk = this.collDirty,
          rk = kk + Rk;
        let Yk = !1;
        for (const wk of jk.keys())
          if (wk >= rk) {
            Yk = !0;
            break
          } if (!Yk) {
          for (let Rk = kk; Rk < rk; Rk++) jk.delete(Rk);
          return
        }
        const Qk = new Map;
        for (const [wk, Tk] of jk) wk < kk ? Qk.set(wk, Tk) : wk >= rk && Qk.set(wk - Rk, Tk);
        this.collDirty = Qk
      }
      unshift(kk) {
        this.insertAt(0, kk)
      }
      setRoot(kk) {
        ! function(kk, Rk) {
          kk.root = Rk;
          const jk = Rk.add(kk);
          wj(kk, kk.parent, kk.parentIndex), jk && Bj(kk, Rk, Ij)
        }(this, kk)
      }
      setParent(kk, Rk, jk) {
        Dj(this, kk, Rk, jk)
      }
      forEachChild(kk) {
        Bj(this, kk, bj)
      }
      forEachChildWithCtx(kk, Rk) {
        Bj(this, kk, Rk)
      }
      forEachLive(kk) {
        Qj(this, kk, Yj)
      }
      forEachLiveWithCtx(kk, Rk) {
        Qj(this, kk, Rk)
      }
      operation(kk) {
        this.paused || this.isFullStateOnly || (this.recordPure(kk), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(kk, Rk, jk) {
        if (!this.paused && !this.isFieldFullStateOnly(kk)) {
          if (this.isFieldUnreliable(kk) && !this.isNew) {
            const rk = this.ensureUnreliableRecorder();
            return jk ? rk.recordRaw(kk, Rk) : rk.record(kk, Rk), void this.root?.enqueueUnreliable(this)
          }
          jk ? this.recordRaw(kk, Rk) : this.record(kk, Rk), this.root?.enqueueChangeTree(this)
        }
      }
      change(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk.ADD;
        this._routeAndRecord(kk, Rk, !1)
      }
      indexedOperation(kk, Rk) {
        this._routeAndRecord(kk, Rk, !0)
      }
      getChange(kk) {
        return this.operationAt(kk)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(kk) {
        const Rk = this.paused;
        this.paused = !0;
        try {
          return kk()
        } finally {
          this.paused = Rk
        }
      }
      markDirty(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk.ADD;
        const jk = this.paused;
        this.paused = !1;
        try {
          this.change(kk, Rk)
        } finally {
          this.paused = jk
        }
      }
      getValue(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Ck](kk, Rk)
      }
      delete(kk, Rk) {
        if (void 0 === kk) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${kk}'`)
          } catch (wY) {
            console.warn(wY)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(kk)) return this.getValue(kk);
        const jk = this.isFieldUnreliable(kk) && !this.isNew;
        jk ? this.ensureUnreliableRecorder().recordDelete(kk, Rk ?? Yk.DELETE) : this.recordDelete(kk, Rk ?? Yk.DELETE);
        const rk = this.getValue(kk);
        return rk && rk[Lk] && this.root?.remove(rk[Lk]), jk ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), rk
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Bk]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Bk]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Bk]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const kk = kk => {
          if (kk < 0) return;
          const Rk = this.getValue(kk);
          Rk && Rk[Lk] && Rk[Lk].discardAll()
        };
        this.forEach(kk), this.unreliableRecorder?.forEach(kk), this.discard()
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
      addParent(kk, Rk) {
        ! function(kk, Rk, jk) {
          if (kk.parentRef) {
            if (kk.parentRef[Lk] === Rk[Lk]) return void(kk._parentIndex = jk);
            if (jj(kk, ((kk, jk) => kk[Lk] === Rk[Lk]))) return void(kk._parentIndex = jk)
          }
          void 0 === kk.parentRef ? (kk.parentRef = Rk, kk._parentIndex = jk) : (kk.extraParents = {
            ref: kk.parentRef,
            index: kk._parentIndex,
            next: kk.extraParents
          }, kk.parentRef = Rk, kk._parentIndex = jk)
        }(this, kk, Rk)
      }
      setParentIndex(kk, Rk) {
        ! function(kk, Rk, jk) {
          if (void 0 !== kk.extraParents)
            if (kk.parentRef[Lk] !== Rk[Lk]) {
              for (let rk = kk.extraParents; void 0 !== rk; rk = rk.next)
                if (rk.ref[Lk] === Rk[Lk]) return void(rk.index = jk)
            } else kk._parentIndex = jk;
          else kk._parentIndex = jk
        }(this, kk, Rk)
      }
      removeParent() {
        return function(kk, Rk) {
          if (kk.parentRef && kk.parentRef[Lk] === Rk[Lk]) return kk.extraParents ? (kk.parentRef = kk.extraParents.ref, kk._parentIndex = kk.extraParents.index, kk.extraParents = kk.extraParents.next) : (kk.parentRef = void 0, kk._parentIndex = void 0), !0;
          let jk = kk.extraParents,
            rk = null;
          for (; jk;) {
            if (jk.ref[Lk] === Rk[Lk]) return rk ? rk.next = jk.next : kk.extraParents = jk.next, !0;
            rk = jk, jk = jk.next
          }
          return void 0 === kk.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(kk) {
        return function(kk, Rk) {
          if (void 0 !== kk.parentRef && Rk(kk.parentRef, kk._parentIndex)) return {
            ref: kk.parentRef,
            index: kk._parentIndex
          };
          for (let jk = kk.extraParents; void 0 !== jk; jk = jk.next)
            if (Rk(jk.ref, jk.index)) return {
              ref: jk.ref,
              index: jk.index
            }
        }(this, kk)
      }
      hasParent(kk) {
        return jj(this, kk)
      }
      indexInParent(kk) {
        return function(kk, Rk) {
          if (kk.parentRef && kk.parentRef[Lk] === Rk[Lk]) return kk._parentIndex;
          for (let jk = kk.extraParents; void 0 !== jk; jk = jk.next)
            if (jk.ref[Lk] === Rk[Lk]) return jk.index
        }(this, kk)
      }
      getAllParents() {
        return function(kk) {
          const Rk = [];
          kk.parentRef && Rk.push({
            ref: kk.parentRef,
            index: kk._parentIndex
          });
          let jk = kk.extraParents;
          for (; jk;) Rk.push({
            ref: jk.ref,
            index: jk.index
          }), jk = jk.next;
          return Rk
        }(this)
      }
    }
    class Zj {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(kk) {
        this.ref = kk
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
      untracked(kk) {
        return kk()
      }
      markDirty() {}
      forEachChild(kk) {
        const Rk = this.ref;
        if (Rk[Dk]) {
          if ("string" !== typeof Rk[Dk])
            for (const [jk, rk] of Rk.entries()) rk && kk(rk[Lk], Rk._collectionIndexes?.[jk] ?? jk);
          return
        }
        const jk = Rk.constructor,
          rk = jk?.[Symbol.metadata];
        if (!rk) return;
        const Yk = rk[pk] ?? [];
        for (let Qk = 0; Qk < Yk.length; Qk++) {
          const jk = Yk[Qk],
            wk = Rk[rk[jk].name];
          wk && kk(wk[Lk], jk)
        }
      }
      forEachChildWithCtx(kk, Rk) {
        this.forEachChild(((jk, rk) => Rk(kk, jk, rk)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function oj(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      var jk;
      Object.defineProperty(kk, Lk, {
        value: (jk = Rk, new Zj(jk)),
        enumerable: !1,
        writable: !0
      })
    }

    function tj(kk, Rk, jk, rk, Qk, wk, ck) {
      void 0 !== ck ? ck(Rk, rk, wk) : "string" === typeof jk ? jR[jk]?.(Rk, rk, wk) : null != jk[Symbol.metadata] ? (jR.number(Rk, rk[Tk], wk), (Qk & Yk.ADD) === Yk.ADD && kk.tryEncodeTypeId(Rk, jk, rk.constructor, wk)) : jR.number(Rk, rk[Tk], wk)
    }
    const Xj = function(kk, Rk, jk, rk, Qk, wk, Tk, ck) {
        if (Rk[wk.offset++] = 255 & (rk | Qk), Qk === Yk.DELETE) return;
        const yk = jk.encDescriptor,
          Uk = jk.ref,
          Ak = Uk[lk][rk] ?? Uk[yk.names[rk]];
        tj(kk, Rk, yk.types[rk], Ak, Qk, wk, yk.encoders[rk])
      },
      xj = function(kk, Rk, jk, rk, Qk, wk) {
        if (Rk[wk.offset++] = 255 & Qk, jR.number(Rk, rk, wk), Qk === Yk.DELETE) return;
        const Tk = jk.ref;
        if ((Qk & Yk.ADD) === Yk.ADD) {
          const kk = Tk.$indexes.get(rk);
          jR.string(Rk, kk, wk)
        }
        tj(kk, Rk, Tk[Dk], Tk[Ck](rk), Qk, wk)
      },
      Jj = function(kk, Rk, jk, rk, Qk, wk) {
        if (Rk[wk.offset++] = 255 & Qk, jR.number(Rk, rk, wk), Qk === Yk.DELETE) return;
        const Tk = jk.ref;
        tj(kk, Rk, Tk[Dk], Tk[Ck](rk), Qk, wk)
      },
      Nj = function(kk, Rk, jk, rk, Qk, wk) {
        const Tk = jk.ref;
        (Qk & Yk.ADD) === Yk.ADD && "function" === typeof Tk.set ? xj(kk, Rk, jk, rk, Qk, wk) : Jj(kk, Rk, jk, rk, Qk, wk)
      },
      vj = function(kk, Rk, jk, rk, Qk, wk, ck, yk) {
        const Uk = jk.refTarget,
          Ak = Uk[Dk],
          Ek = "string" !== typeof Ak;
        let Gk;
        if (yk && jk.isFiltered && Ek) {
          const kk = Uk.tmpItems[rk];
          if (!kk) return;
          if (Gk = kk[Tk], Qk === Yk.DELETE) Qk = Yk.DELETE_BY_REFID;
          else if ((Qk & Yk.ADD) === Yk.ADD) Qk = Yk.ADD_BY_REFID;
          else if ((Qk & Yk.MOVE) === Yk.MOVE) return
        } else if (Qk === Yk.DELETE && Ek) {
          const kk = Uk.tmpItems[rk];
          if (!kk) return;
          Gk = kk[Tk], Qk = Yk.DELETE_BY_REFID
        } else Gk = rk;
        if (Rk[wk.offset++] = 255 & Qk, jR.number(Rk, Gk, wk), Qk === Yk.DELETE || Qk === Yk.DELETE_BY_REFID) return;
        tj(kk, Rk, Ak, Uk[Ck](rk, ck), Qk, wk)
      };

    function fj(kk, Rk, jk, rk, Qk, wk, ck) {
      const yk = kk.resyncVisited;
      let Uk = yk.get(kk.currentRefId);
      if (void 0 === Uk && yk.set(kk.currentRefId, Uk = new Set), Uk.add(rk), void 0 !== Qk && jk === Yk.ADD && Qk !== wk) {
        const jk = Qk[Tk];
        void 0 !== jk && (kk.root.removeRef(jk), ck?.push({
          ref: Rk,
          refId: kk.currentRefId,
          op: Yk.DELETE,
          dynamicIndex: rk,
          value: void 0,
          previousValue: Qk
        }))
      }
    }

    function ij(kk, Rk, jk, rk) {
      const Yk = Rk[Tk];
      if (void 0 === Yk || jk.has(Yk)) return;
      jk.add(Yk);
      const Qk = Rk.constructor[Symbol.metadata],
        wk = Qk?.[pk];
      if (void 0 === wk) return;
      const ck = Qk[Zk];
      for (let Tk = 0; Tk < wk.length; Tk++) {
        const Yk = wk[Tk];
        if (void 0 !== ck && ck.includes(Yk)) continue;
        const yk = Qk[Yk],
          Uk = Rk[yk.name];
        Uk && (Fr.is(yk.type) ? ij(kk, Uk, jk, rk) : Vj(kk, Uk, jk, rk))
      }
    }

    function Vj(kk, Rk, jk, rk) {
      const Qk = Rk[bk] ?? Rk,
        wk = Qk[Tk];
      if (void 0 === wk || jk.has(wk)) return;
      jk.add(wk);
      const ck = kk.resyncVisited.get(wk);
      if (void 0 === ck) return;
      const yk = kk.root;
      Qk[Gk](ck, ((kk, jk) => {
        rk?.push({
          ref: Rk,
          refId: wk,
          op: Yk.DELETE,
          dynamicIndex: jk,
          value: void 0,
          previousValue: kk
        });
        const Qk = kk?.[Tk];
        void 0 !== Qk && yk.removeRef(Qk)
      }), (Rk => {
        Fr.isSchema(Rk) && ij(kk, Rk, jk, rk)
      }))
    }
    const sj = 1,
      uj = 2,
      Pj = 3,
      mj = 4,
      hj = 5;

    function gj(kk, Rk, jk, rk, Qk, wk, ck, yk, Uk) {
      const Ak = kk.root;
      let Ck;
      if ((Rk & Yk.DELETE) === Yk.DELETE) {
        const kk = Qk?.[Tk];
        void 0 !== kk && Ak.removeRef(kk), Rk !== Yk.DELETE_AND_ADD && jk[Ek](rk), Ck = void 0
      }
      if (Rk === Yk.DELETE);
      else if ("string" === typeof wk) Ck = dR[wk](ck, yk);
      else if (JR(wk)) Ck = function(kk, Rk, jk) {
        return vR(kk, (0, dR[kk.wire])(Rk, jk))
      }(wk.quantized, ck, yk);
      else if (Fr.is(wk)) {
        const jk = dR.number(ck, yk);
        if (Ck = Ak.refs.get(jk), (Rk & Yk.ADD) === Yk.ADD) {
          const rk = kk.getInstanceType(ck, yk, wk);
          Ck || (Ck = kk.createInstanceOfType(rk)), Ak.addRef(jk, Ck, Ck !== Qk || Rk === Yk.DELETE_AND_ADD && Ck === Qk)
        }
      } else {
        const jk = (Gk = Object.keys(wk)[0], lR[Gk]),
          rk = dR.number(ck, yk);
        null !== kk.resyncVisited && function(kk, Rk) {
          const jk = kk.resyncVisited;
          jk.has(Rk) || jk.set(Rk, new Set)
        }(kk, rk);
        const Ek = Ak.refs.has(rk) ? Qk || Ak.refs.get(rk) : jk.constructor.initializeForDecoder();
        if (Ck = Ek.clone(!0), Ck[Dk] = Object.values(wk)[0], Qk) {
          let kk = Qk[Tk];
          if (void 0 !== kk && rk !== kk) {
            (Rk & Yk.DELETE) !== Yk.DELETE && Ak.removeRef(kk);
            const jk = Qk.entries();
            let rk;
            for (;
              (rk = jk.next()) && !rk.done;) {
              const [Rk, jk] = rk.value;
              "object" === typeof jk && (kk = jk[Tk]), Uk?.push({
                ref: Qk,
                refId: kk,
                op: Yk.DELETE,
                field: Rk,
                value: void 0,
                previousValue: jk
              })
            }
          }
        }
        Ak.addRef(rk, Ck, Ek !== Qk || Rk === Yk.DELETE_AND_ADD && Ek === Qk)
      }
      var Gk;
      return Ck
    }
    const ej = function(kk, Rk, jk, rk, Yk) {
        const Qk = Rk[jk.offset++],
          wk = rk.constructor[Symbol.metadata],
          Tk = Qk >> 6 << 6,
          ck = Qk % (Tk || 255),
          yk = wk[ck];
        if (void 0 === yk) return console.warn("@colyseus/schema: field not defined at", {
          index: ck,
          ref: rk.constructor.name,
          metadata: wk
        }), -1;
        const Uk = !0 === yk.deprecated,
          Ak = Uk ? void 0 : rk[Ck](ck),
          Ek = gj(kk, Tk, rk, ck, Ak, yk.type, Rk, jk, Yk);
        Uk || (null !== Ek && void 0 !== Ek && (rk[yk.name] = Ek), Ak !== Ek && Yk?.push({
          ref: rk,
          refId: kk.currentRefId,
          op: Tk,
          field: yk.name,
          value: Ek,
          previousValue: Ak
        }))
      },
      Wj = function(kk, Rk, jk, rk, Qk) {
        const wk = rk[bk] ?? rk,
          Tk = Rk[jk.offset++];
        if (Tk === Yk.CLEAR) return kk.removeChildRefs(wk, Qk), void wk.clear();
        const ck = dR.number(Rk, jk),
          yk = wk[Dk],
          Uk = wk.constructor.COLLECTION_KIND;
        let Ak;
        (Tk & Yk.ADD) === Yk.ADD ? Uk === sj ? (Ak = dR.string(Rk, jk), wk.setIndex(ck, Ak)) : Ak = ck : Ak = wk.getIndex(ck);
        const Ek = wk[Ck](ck),
          Gk = gj(kk, Tk, rk, ck, Ek, yk, Rk, jk, Qk);
        if (null !== kk.resyncVisited && fj(kk, rk, Tk, Ak, Ek, Gk, Qk), null !== Gk && void 0 !== Gk) switch (Uk) {
          case sj:
            wk.$items.set(Ak, Gk);
            break;
          case uj:
            wk.$setAt(ck, Gk, null !== kk.resyncVisited && Tk === Yk.ADD ? Yk.REPLACE : Tk);
            break;
          case Pj:
          case mj:
          case hj:
            wk.$items.has(ck) || (wk.$items.set(ck, Gk), "number" === typeof wk.$refId && ck >= wk.$refId && (wk.$refId = ck + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${wk.constructor?.name} \u2014 item at index ${ck} was not stored.`)
        }
        Ek !== Gk && Qk?.push({
          ref: rk,
          refId: kk.currentRefId,
          op: Tk,
          dynamicIndex: Ak,
          value: Gk,
          previousValue: Ek
        })
      },
      Oj = function(kk, Rk, jk, rk, Qk) {
        const wk = rk[bk] ?? rk;
        let Tk, ck = Rk[jk.offset++];
        if (ck === Yk.CLEAR) return kk.removeChildRefs(wk, Qk), void wk.clear();
        if (ck === Yk.REVERSE) return void wk.items.reverse();
        if (ck === Yk.DELETE_BY_REFID) {
          const ck = dR.number(Rk, jk),
            yk = kk.root.refs.get(ck);
          if (void 0 === yk) return;
          if (kk.root.removeRef(ck), Tk = wk.findIndex((kk => kk === yk)), -1 === Tk) return;
          return wk[Ek](Tk), void Qk?.push({
            ref: rk,
            refId: kk.currentRefId,
            op: Yk.DELETE,
            dynamicIndex: Tk,
            value: void 0,
            previousValue: yk
          })
        }
        if (ck === Yk.ADD_BY_REFID) {
          const rk = dR.number(Rk, jk),
            Yk = kk.root.refs.get(rk);
          Yk && (Tk = wk.findIndex((kk => kk === Yk))), -1 !== Tk && void 0 !== Tk || (Tk = wk.length)
        } else Tk = dR.number(Rk, jk);
        const yk = wk[Dk];
        let Uk = Tk;
        const Ak = wk.items[Tk],
          Ck = gj(kk, ck, rk, Tk, Ak, yk, Rk, jk, Qk);
        null !== kk.resyncVisited && fj(kk, rk, ck, Tk, Ak, Ck, Qk), null !== Ck && void 0 !== Ck && Ck !== Ak && wk.$setAt(Tk, Ck, null !== kk.resyncVisited && ck === Yk.ADD ? Yk.REPLACE : ck), Ak !== Ck && Qk?.push({
          ref: rk,
          refId: kk.currentRefId,
          op: ck,
          dynamicIndex: Uk,
          value: Ck,
          previousValue: Ak
        })
      };
    class Mj extends Error {}

    function kr(kk, Rk, jk, rk) {
      if (!(kk instanceof Rk)) throw new Mj(`a '${Rk.name}' was expected, but '${kk&&kk.constructor.name}' was provided in ${jk.constructor.name}#${rk}`)
    }
    const Rr = (kk, Rk) => {
        const jk = kk.toString(),
          rk = Rk.toString();
        return jk < rk ? -1 : jk > rk ? 1 : 0
      },
      jr = {
        get: (kk, Rk) => "symbol" === typeof Rk || isNaN(Rk) ? Reflect.get(kk, Rk) : kk.items[Rk],
        set: (kk, Rk, jk) => {
          if ("symbol" !== typeof Rk && !isNaN(Rk)) {
            if (void 0 === jk || null === jk) kk.$deleteAt(Rk);
            else {
              let rk;
              if (jk[Lk]) {
                kr(jk, kk[Dk], kk, Rk);
                const Qk = kk.items[Rk];
                kk.isMovingItems ? (rk = kk.$wireIndex(Number(Rk)), void 0 !== Qk ? jk[Lk].isNew ? kk[Lk].indexedOperation(rk, Yk.MOVE_AND_ADD) : (kk[Lk].getChange(rk) & Yk.DELETE) === Yk.DELETE ? kk[Lk].indexedOperation(rk, Yk.DELETE_AND_MOVE) : kk[Lk].indexedOperation(rk, Yk.MOVE) : jk[Lk].isNew && kk[Lk].indexedOperation(rk, Yk.ADD), jk[Lk].setParent(kk, kk[Lk].root, rk)) : rk = kk.$changeAt(Number(Rk), jk), void 0 !== Qk && Qk[Lk].root?.remove(Qk[Lk])
              } else rk = kk.$changeAt(Number(Rk), jk);
              kk.items[Rk] = jk, void 0 !== rk && (kk.tmpItems[rk] = jk)
            }
            return !0
          }
          return Reflect.set(kk, Rk, jk)
        },
        deleteProperty: (kk, Rk) => ("number" === typeof Rk ? kk.$deleteAt(Rk) : delete kk[Rk], !0),
        has: (kk, Rk) => "symbol" === typeof Rk || isNaN(Number(Rk)) ? Reflect.has(kk, Rk) : Reflect.has(kk.items, Rk)
      };
    class rr {
      [Lk];
      [Tk];
      [bk];
      [Dk];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[yk] = vj;
      static[Uk] = Oj;
      static COLLECTION_KIND = uj;
      static[Ak](kk, Rk, jk) {
        if (!jk) return !0;
        const rk = kk[bk] ?? kk;
        return "string" === typeof rk[Dk] || jk.isChangeTreeVisible(rk.tmpItems[Rk]?.[Lk])
      }
      static is(kk) {
        return Array.isArray(kk) || void 0 !== kk.array
      }
      static from(kk) {
        return new rr(...Array.from(kk))
      }
      constructor() {
        this[Dk] = void 0, this[bk] = this;
        const kk = new Proxy(this, jr);
        return Object.defineProperty(this, Lk, {
          value: new Hj(kk, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), kk
      }
      static initializeForDecoder() {
        const kk = Object.create(rr.prototype);
        kk.items = [], kk.isMovingItems = !1, kk._needsCompaction = !1, kk[Dk] = void 0, kk[bk] = kk;
        const Rk = new Proxy(kk, jr);
        return oj(kk, Rk), Rk
      }
      set length(kk) {
        0 === kk ? this.clear() : kk < this.items.length ? this.splice(kk, this.length - kk) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Lk].pause()
      }
      resumeTracking() {
        this[Lk].resume()
      }
      untracked(kk) {
        return this[Lk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Lk].paused
      }
      push() {
        const kk = this[bk],
          Rk = kk.items,
          jk = kk.tmpItems,
          rk = kk[Lk],
          Qk = kk[Dk];
        let wk = jk.length;
        for (let Tk = 0, ck = arguments.length; Tk < ck; Tk++, wk++) {
          const ck = Tk < 0 || arguments.length <= Tk ? void 0 : arguments[Tk];
          if (void 0 === ck || null === ck) return;
          "object" === typeof ck && Qk && kr(ck, Qk, kk, Tk), rk.indexedOperation(wk, Yk.ADD), Rk.push(ck), jk.push(ck), ck[Lk]?.setParent(this, rk.root, wk)
        }
        return wk
      }
      pop() {
        const kk = this[bk],
          Rk = kk.tmpItems,
          jk = kk.deletedIndexes;
        let rk = -1;
        for (let Qk = Rk.length - 1; Qk >= 0; Qk--)
          if (!0 !== jk[Qk]) {
            rk = Qk;
            break
          } if (rk < 0) return;
        const Yk = kk.$isUnsentAdd(rk);
        return kk[Lk].delete(rk), Yk ? kk.$cancelAdd(rk) : jk[rk] = !0, kk.items.pop()
      }
      at(kk) {
        return kk < 0 && (kk += this.length), this.items[kk]
      }
      $wireIndex(kk) {
        const Rk = this.deletedIndexes;
        if (0 === Rk.length) return kk;
        const jk = this.tmpItems;
        let rk = 0;
        for (let Yk = 0; Yk < jk.length; Yk++)
          if (!0 !== Rk[Yk]) {
            if (rk === kk) return Yk;
            rk++
          } return jk.length + (kk - rk)
      }
      $isUnsentAdd(kk) {
        const Rk = this[Lk];
        return 0 === (576 & Rk.flags) && !Rk.paused && "string" !== typeof this[Dk] && Rk.operationAt(kk) === Yk.ADD
      }
      $cancelAdd(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const jk = this[Lk],
          rk = this.tmpItems[kk];
        this.tmpItems.splice(kk, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(kk, 1), jk.removeAt(kk, 1);
        const Yk = rk?.[Lk];
        void 0 !== Yk && void 0 === Yk.root && Yk.removeParent(this), Rk && this.$reindexChildren(kk)
      }
      $reindexChildren(kk, Rk) {
        if (!this[Lk].hasFilteredFields) return;
        if ("string" === typeof this[Dk]) return;
        const jk = this.tmpItems,
          rk = jk.length;
        if (void 0 !== Rk)
          for (; kk < rk && jk[kk] === Rk[kk];) kk++;
        for (let Yk = kk; Yk < rk; Yk++) jk[Yk]?.[Lk]?.setParentIndex(this, Yk)
      }
      $changeAt(kk, Rk) {
        if (void 0 === Rk || null === Rk) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[kk] === Rk) return;
        const jk = void 0 !== this.items[kk] ? "object" === typeof Rk ? Yk.DELETE_AND_ADD : Yk.REPLACE : Yk.ADD,
          rk = this.$wireIndex(kk),
          Qk = this[Lk];
        return Qk.change(rk, jk), Rk[Lk]?.setParent(this, Qk.root, rk), rk
      }
      $deleteAt(kk, Rk) {
        this[Lk].delete(this.$wireIndex(kk), Rk)
      }
      $setAt(kk, Rk, jk) {
        jk === Yk.ADD && void 0 !== this.items[kk] ? this.items.splice(kk, 0, Rk) : jk === Yk.DELETE_AND_MOVE ? (this.items.splice(kk, 1), this.items[kk] = Rk) : (kk > this.items.length && (this._needsCompaction = !0), this.items[kk] = Rk)
      }
      clear() {
        const kk = this[bk];
        if (0 === kk.items.length) return;
        const Rk = kk[Lk];
        Rk.forEachChild(((kk, jk) => {
          Rk.root?.remove(kk)
        })), Rk.discard(), Rk.operation(Yk.CLEAR), kk.items.length = 0, kk.tmpItems.length = 0
      } [Ik]() {
        const kk = this[bk] ?? this,
          Rk = kk[Lk];
        if (Rk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const jk = kk.items;
        for (let rk = 0; rk < jk.length; rk++) jk[rk]?.[Ik]?.();
        kk.items.length = 0, kk.tmpItems.length = 0, kk.deletedIndexes.length = 0, Rk.recycle(), kk[Tk] = void 0
      }
      concat() {
        return new rr(...this.items.concat(...arguments))
      }
      join(kk) {
        return this.items.join(kk)
      }
      reverse() {
        const kk = this[bk],
          Rk = kk[Lk];
        if (Rk.has() || kk.deletedIndexes.length > 0) {
          const Rk = kk.items.slice().reverse();
          return this.clear(), this.push(...Rk), this
        }
        return Rk.operation(Yk.REVERSE), kk.items.reverse(), kk.tmpItems.reverse(), kk.$reindexChildren(0), this
      }
      shift() {
        const kk = this[bk],
          Rk = kk.items;
        if (0 === Rk.length) return;
        const jk = kk[Lk],
          rk = kk.deletedIndexes;
        let Qk = 0;
        for (; !0 === rk[Qk];) Qk++;
        const wk = kk.$isUnsentAdd(Qk);
        return jk.delete(Qk, Yk.DELETE), wk ? kk.$cancelAdd(Qk) : rk[Qk] = !0, Rk.shift()
      }
      slice(kk, Rk) {
        const jk = new rr;
        return jk.push(...this.items.slice(kk, Rk)), jk
      }
      sort() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rr;
        const Rk = this[bk];
        Rk.isMovingItems = !0;
        const jk = Rk[Lk];
        return Rk.items.sort(kk).forEach(((kk, Rk) => jk.change(Rk, Yk.REPLACE))), Rk.tmpItems.sort(kk), Rk.$reindexChildren(0), Rk.isMovingItems = !1, this
      }
      splice(kk, Rk) {
        const jk = this[bk],
          rk = jk[Lk],
          Qk = jk.items,
          wk = jk.tmpItems,
          Tk = jk.deletedIndexes,
          ck = Qk.length,
          yk = wk.length;
        for (var Uk = arguments.length, Ak = new Array(Uk > 2 ? Uk - 2 : 0), Ck = 2; Ck < Uk; Ck++) Ak[Ck - 2] = arguments[Ck];
        const Ek = Ak.length,
          Gk = [];
        for (let Yk = 0; Yk < yk; Yk++) !0 !== Tk[Yk] && Gk.push(Yk);
        let Dk;
        if (ck > kk) {
          void 0 === Rk && (Rk = ck - kk);
          for (let Qk = kk; Qk < kk + Rk; Qk++) {
            const kk = Gk[Qk],
              Rk = jk.$isUnsentAdd(kk);
            rk.delete(kk, Yk.DELETE), Rk ? (Dk ??= []).push(kk) : Tk[kk] = !0
          }
        } else Rk = 0;
        if (Ek > 0) {
          const Qk = Gk[kk] ?? ck,
            yk = Math.min(Ek, Rk);
          for (let kk = 0; kk < yk; kk++) {
            const Rk = Qk + kk;
            let jk;
            const ck = void 0 !== Dk ? Dk.indexOf(Rk) : -1; - 1 !== ck ? (Dk.splice(ck, 1), jk = Yk.ADD) : jk = Tk[Rk] ? Yk.DELETE_AND_ADD : Yk.ADD, rk.indexedOperation(Rk, jk), wk[Rk] = Ak[kk], Tk[Rk] = !1, Ak[kk][Lk]?.setParent(this, rk.root, Rk)
          }
          const Uk = Ek - yk;
          if (Uk > 0) {
            const kk = Qk + yk;
            rk.insertAt(kk, Uk);
            for (let Rk = 0; Rk < Uk; Rk++) Ak[yk + Rk][Lk]?.setParent(this, rk.root, kk + Rk);
            Tk.length > 0 && Tk.splice(kk, 0, ...new Array(Uk).fill(!1)), wk.splice(kk, 0, ...Ak.slice(yk)), jk.$reindexChildren(kk + Uk)
          }
        }
        if (void 0 !== Dk && Dk.length > 0) {
          for (let kk = Dk.length - 1; kk >= 0; kk--) jk.$cancelAdd(Dk[kk], !1);
          jk.$reindexChildren(Dk[0])
        }
        return rk.root?.enqueueChangeTree(rk), Qk.splice(kk, Rk, ...Ak)
      }
      unshift() {
        const kk = this[bk],
          Rk = kk[Lk];
        Rk.unshift(arguments.length);
        for (let rk = 0; rk < arguments.length; rk++)(rk < 0 || arguments.length <= rk ? void 0 : arguments[rk])?.[Lk]?.setParent(this, Rk.root, rk);
        const jk = kk.deletedIndexes;
        return jk.length > 0 && jk.unshift(...new Array(arguments.length).fill(!1)), kk.tmpItems.unshift(...arguments), kk.$reindexChildren(arguments.length), kk.items.unshift(...arguments)
      }
      indexOf(kk, Rk) {
        return this.items.indexOf(kk, Rk)
      }
      lastIndexOf(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(kk, Rk)
      }
      every(kk, Rk) {
        return this.items.every(kk, Rk)
      }
      some(kk, Rk) {
        return this.items.some(kk, Rk)
      }
      forEach(kk, Rk) {
        return this.items.forEach(kk, Rk)
      }
      map(kk, Rk) {
        return this.items.map(kk, Rk)
      }
      filter(kk, Rk) {
        return this.items.filter(kk, Rk)
      }
      reduce(kk, Rk) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(kk, Rk) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(kk, Rk) {
        return this.items.find(kk, Rk)
      }
      findIndex(kk, Rk) {
        return this.items.findIndex(kk, Rk)
      }
      fill(kk, Rk, jk) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(kk, Rk, jk) {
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
        return rr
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
      includes(kk, Rk) {
        return this.items.includes(kk, Rk)
      }
      flatMap(kk, Rk) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(kk) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(kk, Rk) {
        const jk = this.items.slice();
        return kk < 0 && (kk += this.length), jk[kk] = Rk, new rr(...jk)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(kk) {
        return this.items.slice().sort(kk)
      }
      toSpliced(kk, Rk) {
        for (var jk = arguments.length, rk = new Array(jk > 2 ? jk - 2 : 0), Yk = 2; Yk < jk; Yk++) rk[Yk - 2] = arguments[Yk];
        const Qk = this.items.slice();
        return Qk.splice.apply(Qk, arguments), Qk
      }
      shuffle() {
        return this.move((kk => {
          let Rk = this.items.length;
          for (; 0 != Rk;) {
            let kk = Math.floor(Math.random() * Rk);
            Rk--, [this[Rk], this[kk]] = [this[kk], this[Rk]]
          }
        }))
      }
      move(kk) {
        return this.isMovingItems = !0, kk(this), this.isMovingItems = !1, this
      } [Ck](kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = this[bk] ?? this;
        return Rk || jk.deletedIndexes[kk] ? jk.items[kk] : jk.tmpItems[kk] || jk.items[kk]
      } [Ek](kk) {
        const Rk = this[bk] ?? this;
        Rk.items[kk] = void 0, Rk._needsCompaction = !0
      } [Bk]() {
        const kk = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, kk), this.deletedIndexes.length = 0)
      } [dk]() {
        const kk = this[bk] ?? this;
        kk._needsCompaction && (kk._needsCompaction = !1, kk.items = kk.items.filter((kk => void 0 !== kk)))
      } [Gk](kk, Rk, jk) {
        const rk = this[bk] ?? this,
          Yk = rk.items;
        let Qk = !1;
        for (let wk = 0; wk < Yk.length; wk++) {
          const Tk = Yk[wk];
          kk.has(wk) ? jk(Tk) : (Qk = !0, Rk(Tk, wk), rk[Ek](wk))
        }
        Qk && rk[dk]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((kk => "function" === typeof kk.toJSON ? kk.toJSON() : kk))
      }
      clone(kk) {
        let Rk;
        return kk ? (Rk = new rr, Rk.push(...this.items)) : Rk = new rr(...this.map((kk => kk[Lk] ? kk.clone() : kk))), Rk
      }
    }
    qR("array", {
      constructor: rr
    });
    class Yr {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(kk) {
        const Rk = this.indexByKey[kk];
        return void 0 === Rk ? void 0 : Rk
      }
      assign(kk) {
        const Rk = this.nextIndex++;
        return this.indexByKey[kk] = Rk, this.keyByIndex.set(Rk, kk), Rk
      }
      snapshot(kk, Rk) {
        (this.snapshots ??= new Map).set(kk, Rk)
      }
      forgetSnapshot(kk) {
        this.snapshots?.delete(kk)
      }
      snapshotAt(kk) {
        return this.snapshots?.get(kk)
      }
      setIndex(kk, Rk) {
        this.keyByIndex.set(kk, Rk), this.indexByKey[Rk] = kk
      }
      keyOf(kk) {
        return this.keyByIndex.get(kk)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [kk] of this.snapshots) {
            const Rk = this.keyByIndex.get(kk);
            void 0 !== Rk && (delete this.indexByKey[Rk], this.keyByIndex.delete(kk))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Qr {
      [Lk];
      [Tk];
      childType;
      [Dk];
      $items = new Map;
      journal = new Yr;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= aR()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= aR()).priority = kk
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[yk] = xj;
      static[Uk] = Wj;
      static COLLECTION_KIND = sj;
      static[Ak](kk, Rk, jk) {
        if (!jk || "string" === typeof kk[Dk]) return !0;
        const rk = kk[Ck](Rk) ?? kk.journal.snapshotAt(Rk);
        return jk.isChangeTreeVisible(rk[Lk])
      }
      static is(kk) {
        return void 0 !== kk.map
      }
      constructor(kk) {
        if (Object.defineProperty(this, Lk, {
            value: new Hj(this),
            enumerable: !1,
            writable: !0
          }), this[Dk] = void 0, kk)
          if (kk instanceof Map || kk instanceof Qr) kk.forEach(((kk, Rk) => this.set(Rk, kk)));
          else
            for (const Rk in kk) this.set(Rk, kk[Rk])
      }
      static initializeForDecoder() {
        const kk = Object.create(Qr.prototype);
        return kk.$items = new Map, kk.journal = new Yr, kk[Dk] = void 0, oj(kk), kk
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Qr
      }
      set(kk, Rk) {
        if (void 0 === Rk || null === Rk) throw new Error(`MapSchema#set('${kk}', ${Rk}): trying to set ${Rk} value on '${kk}'.`);
        "object" === typeof Rk && this[Dk] && kr(Rk, this[Dk], this, kk), kk = kk.toString();
        const jk = this[Lk],
          rk = void 0 !== Rk[Lk],
          Qk = this.journal;
        let wk, Tk = Qk.indexOf(kk);
        if (void 0 !== Tk) {
          wk = Yk.REPLACE;
          const jk = this.$items.get(kk);
          if (jk === Rk) return;
          rk && (wk = Yk.DELETE_AND_ADD, void 0 !== jk && jk[Lk].root?.remove(jk[Lk])), void 0 !== Qk.snapshotAt(Tk) && Qk.forgetSnapshot(Tk)
        } else Tk = Qk.assign(kk), wk = Yk.ADD;
        return this.$items.set(kk, Rk), wk === Yk.ADD && jk.isStreamCollection ? void 0 !== jk.root && zR(this, jk.root, Tk) : jk.change(Tk, wk), rk && Rk[Lk].setParent(this, jk.root, Tk), this
      }
      get(kk) {
        return this.$items.get(kk)
      }
      getOrInsert(kk, Rk) {
        return this.$items.has(kk) ? this.$items.get(kk) : (this.set(kk, Rk), Rk)
      }
      getOrInsertComputed(kk, Rk) {
        if (this.$items.has(kk)) return this.$items.get(kk);
        const jk = Rk(kk);
        return this.set(kk, jk), jk
      }
      delete(kk) {
        if (!this.$items.has(kk)) return !1;
        const Rk = this.journal.indexOf(kk),
          jk = this.$items.get(kk),
          rk = this[Lk];
        if (rk.isStreamCollection) {
          const Yk = rk.root;
          let Qk = !1;
          return void 0 !== Yk && (Qk = FR(this, Yk, this[Tk], Rk)), void 0 !== jk?.[Lk] && Yk?.remove(jk[Lk]), this.$items.delete(kk), Qk || this.journal.snapshot(Rk, jk), !0
        }
        return this.journal.snapshot(Rk, jk), rk.delete(Rk), this.$items.delete(kk)
      }
      clear() {
        const kk = this[Lk];
        kk.discard(), kk.forEachChild(((Rk, jk) => {
          kk.root?.remove(Rk)
        })), this.journal.reset(), this.$items.clear(), kk.operation(Yk.CLEAR)
      } [Ik]() {
        const kk = this[Lk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[Ik]?.())), this.$items.clear(), this.journal.reset(), kk.recycle(), this[Tk] = void 0
      }
      has(kk) {
        return this.$items.has(kk)
      }
      forEach(kk) {
        this.$items.forEach(kk)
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
        this[Lk].pause()
      }
      resumeTracking() {
        this[Lk].resume()
      }
      untracked(kk) {
        return this[Lk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Lk].paused
      }
      setIndex(kk, Rk) {
        this.journal.setIndex(kk, Rk)
      }
      getIndex(kk) {
        return this.journal.keyOf(kk)
      } [Ck](kk) {
        const Rk = this.journal.keyOf(kk);
        return void 0 !== Rk ? this.$items.get(Rk) : void 0
      } [Ek](kk) {
        const Rk = this.journal.keyOf(kk);
        void 0 !== Rk && (this.$items.delete(Rk), this.journal.keyByIndex.delete(kk))
      } [Gk](kk, Rk, jk) {
        let rk = null;
        if (this.$items.forEach(((Yk, Qk) => {
            kk.has(Qk) ? jk(Yk) : ((rk ??= new Set).add(Qk), Rk(Yk, Qk))
          })), null !== rk) {
          rk.forEach((kk => {
            this.$items.delete(kk), delete this.journal.indexByKey[kk]
          }));
          const kk = [];
          this.journal.keyByIndex.forEach(((Rk, jk) => {
            rk.has(Rk) && kk.push(jk)
          }));
          for (let Rk = 0; Rk < kk.length; Rk++) this.journal.keyByIndex.delete(kk[Rk])
        }
      } [Bk]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(kk) {
        tR(this, kk)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (kk => {
          let [Rk, jk] = kk;
          return [Rk, "function" === typeof jk.toJSON ? jk.toJSON() : jk]
        })))
      }
      clone(kk) {
        let Rk;
        return kk ? Rk = Object.assign(new Qr, this) : (Rk = new Qr, this.forEach(((kk, jk) => {
          kk[Lk] ? Rk.set(jk, kk.clone()) : Rk.set(jk, kk)
        }))), Rk
      }
    }
    qR("map", {
      constructor: Qr
    });
    class wr {
      [Lk];
      [Tk];
      [Dk];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= aR()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= aR()).priority = kk
      }
      static[yk] = Jj;
      static[Uk] = Wj;
      static COLLECTION_KIND = mj;
      static[Ak](kk, Rk, jk) {
        return !jk || "string" === typeof kk[Dk] || jk.isChangeTreeVisible((kk[Ck](Rk) ?? kk.deletedItems[Rk])[Lk])
      }
      static is(kk) {
        return void 0 !== kk.collection
      }
      constructor(kk) {
        Object.defineProperty(this, Lk, {
          value: new Hj(this),
          enumerable: !1,
          writable: !0
        }), this[Dk] = void 0, kk && kk.forEach((kk => this.add(kk)))
      }
      static initializeForDecoder() {
        const kk = Object.create(wr.prototype);
        return kk.$items = new Map, kk.deletedItems = {}, kk.$refId = 0, kk[Dk] = void 0, oj(kk), kk
      }
      add(kk) {
        const Rk = this.$refId++,
          jk = this[Lk];
        return this.$items.set(Rk, kk), jk.isStreamCollection ? void 0 !== jk.root && zR(this, jk.root, Rk) : jk.change(Rk), void 0 !== kk[Lk] && kk[Lk].setParent(this, jk.root, Rk), Rk
      }
      at(kk) {
        const Rk = Array.from(this.$items.keys())[kk];
        return this.$items.get(Rk)
      }
      entries() {
        return this.$items.entries()
      }
      delete(kk) {
        const Rk = this.$items.entries();
        let jk, rk;
        for (;
          (rk = Rk.next()) && !rk.done;)
          if (kk === rk.value[1]) {
            jk = rk.value[0];
            break
          } if (void 0 === jk) return !1;
        const Yk = this[Lk];
        if (Yk.isStreamCollection) {
          const kk = Yk.root,
            Rk = this.$items.get(jk);
          return void 0 !== kk && FR(this, kk, this[Tk], jk), void 0 !== Rk?.[Lk] && kk?.remove(Rk[Lk]), this.deletedItems[jk] = Rk, this.$items.delete(jk)
        }
        return this.deletedItems[jk] = Yk.delete(jk), this.$items.delete(jk)
      }
      clear() {
        const kk = this[Lk];
        kk.discard(), kk.forEachChild(((Rk, jk) => {
          kk.root?.remove(Rk)
        })), this.$items.clear(), kk.operation(Yk.CLEAR)
      } [Ik]() {
        const kk = this[Lk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[Ik]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, kk.recycle(), this[Tk] = void 0
      }
      has(kk) {
        return Array.from(this.$items.values()).some((Rk => Rk === kk))
      }
      forEach(kk) {
        this.$items.forEach(((Rk, jk, rk) => kk(Rk, jk, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Lk].pause()
      }
      resumeTracking() {
        this[Lk].resume()
      }
      untracked(kk) {
        return this[Lk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Lk].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(kk, Rk) {}
      getIndex(kk) {
        return kk
      } [Ck](kk) {
        return this.$items.get(kk)
      } [Ek](kk) {
        this.$items.delete(kk)
      } [Gk](kk, Rk, jk) {
        let rk = null;
        if (this.$items.forEach(((Yk, Qk) => {
            kk.has(Qk) ? jk(Yk) : ((rk ??= []).push(Qk), Rk(Yk, Qk))
          })), null !== rk)
          for (let Yk = 0; Yk < rk.length; Yk++) this[Ek](rk[Yk])
      } [Bk]() {
        for (const kk in this.deletedItems) delete this.deletedItems[kk]
      }
      _dropView(kk) {
        tR(this, kk)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach(((Rk, jk) => {
          kk.push("function" === typeof Rk.toJSON ? Rk.toJSON() : Rk)
        })), kk
      }
      clone(kk) {
        let Rk;
        return kk ? Rk = Object.assign(new wr, this) : (Rk = new wr, this.forEach((kk => {
          kk[Lk] ? Rk.add(kk.clone()) : Rk.add(kk)
        }))), Rk
      }
    }
    qR("collection", {
      constructor: wr
    });
    class Tr {
      [Lk];
      [Tk];
      [Dk];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= aR()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= aR()).priority = kk
      }
      static[yk] = Jj;
      static[Uk] = Wj;
      static COLLECTION_KIND = Pj;
      static[Ak](kk, Rk, jk) {
        return !jk || "string" === typeof kk[Dk] || jk.isVisible((kk[Ck](Rk) ?? kk.deletedItems[Rk])[Lk])
      }
      static is(kk) {
        return void 0 !== kk.set
      }
      constructor(kk) {
        Object.defineProperty(this, Lk, {
          value: new Hj(this),
          enumerable: !1,
          writable: !0
        }), this[Dk] = void 0, kk && kk.forEach((kk => this.add(kk)))
      }
      static initializeForDecoder() {
        const kk = Object.create(Tr.prototype);
        return kk.$items = new Map, kk.deletedItems = {}, kk.$refId = 0, kk[Dk] = void 0, oj(kk), kk
      }
      add(kk) {
        if (this.has(kk)) return !1;
        const Rk = this.$refId++,
          jk = this[Lk];
        return this.$items.set(Rk, kk), jk.isStreamCollection ? void 0 !== jk.root && zR(this, jk.root, Rk) : jk.change(Rk, Yk.ADD), void 0 !== kk[Lk] && kk[Lk].setParent(this, jk.root, Rk), Rk
      }
      entries() {
        return this.$items.entries()
      }
      delete(kk) {
        const Rk = this.$items.entries();
        let jk, rk;
        for (;
          (rk = Rk.next()) && !rk.done;)
          if (kk === rk.value[1]) {
            jk = rk.value[0];
            break
          } if (void 0 === jk) return !1;
        const Yk = this[Lk];
        if (Yk.isStreamCollection) {
          const kk = Yk.root,
            Rk = this.$items.get(jk);
          return void 0 !== kk && FR(this, kk, this[Tk], jk), void 0 !== Rk?.[Lk] && kk?.remove(Rk[Lk]), this.deletedItems[jk] = Rk, this.$items.delete(jk)
        }
        return this.deletedItems[jk] = Yk.delete(jk), this.$items.delete(jk)
      }
      clear() {
        const kk = this[Lk];
        kk.discard(), this.$items.clear(), kk.operation(Yk.CLEAR)
      } [Ik]() {
        const kk = this[Lk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[Ik]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, kk.recycle(), this[Tk] = void 0
      }
      has(kk) {
        const Rk = this.$items.values();
        let jk, rk = !1;
        for (;
          (jk = Rk.next()) && !jk.done;)
          if (kk === jk.value) {
            rk = !0;
            break
          } return rk
      }
      forEach(kk) {
        this.$items.forEach(((Rk, jk, rk) => kk(Rk, jk, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Lk].pause()
      }
      resumeTracking() {
        this[Lk].resume()
      }
      untracked(kk) {
        return this[Lk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Lk].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(kk, Rk) {}
      getIndex(kk) {
        return kk
      } [Ck](kk) {
        return this.$items.get(kk)
      } [Ek](kk) {
        this.$items.delete(kk)
      } [Gk](kk, Rk, jk) {
        let rk = null;
        if (this.$items.forEach(((Yk, Qk) => {
            kk.has(Qk) ? jk(Yk) : ((rk ??= []).push(Qk), Rk(Yk, Qk))
          })), null !== rk)
          for (let Yk = 0; Yk < rk.length; Yk++) this[Ek](rk[Yk])
      } [Bk]() {
        for (const kk in this.deletedItems) delete this.deletedItems[kk]
      }
      _dropView(kk) {
        tR(this, kk)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach(((Rk, jk) => {
          kk.push("function" === typeof Rk.toJSON ? Rk.toJSON() : Rk)
        })), kk
      }
      clone(kk) {
        let Rk;
        return kk ? Rk = Object.assign(new Tr, this) : (Rk = new Tr, this.forEach((kk => {
          kk[Lk] ? Rk.add(kk.clone()) : Rk.add(kk)
        }))), Rk
      }
    }
    qR("set", {
      constructor: Tr
    });
    class cr {
      [Lk];
      [Tk];
      [Dk];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= aR()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= aR()).priority = kk
      }
      static $isStream = !0;
      static[yk] = Jj;
      static[Uk] = Wj;
      static COLLECTION_KIND = hj;
      static[Ak](kk, Rk, jk) {
        if (!jk) return !0;
        const rk = kk[Ck](Rk);
        return void 0 !== rk && jk.isVisible(rk[Lk])
      }
      static is(kk) {
        return kk && void 0 !== kk.stream
      }
      constructor() {
        Object.defineProperty(this, Lk, {
          value: new Hj(this),
          enumerable: !1,
          writable: !0
        }), this[Dk] = void 0
      }
      static initializeForDecoder() {
        const kk = Object.create(cr.prototype);
        return kk.$items = new Map, kk.$nextPosition = 0, kk._itemIndex = new Map, kk[Dk] = void 0, oj(kk), kk
      }
      add(kk) {
        if (this._itemIndex.has(kk)) return -1;
        const Rk = this.$nextPosition++;
        this.$items.set(Rk, kk), this._itemIndex.set(kk, Rk);
        const jk = this[Lk].root;
        return void 0 !== kk[Lk] && kk[Lk].setParent(this, jk, Rk), void 0 !== jk && zR(this, jk, Rk), Rk
      }
      remove(kk) {
        const Rk = this._itemIndex.get(kk);
        if (void 0 === Rk) return !1;
        this._itemIndex.delete(kk), this.$items.delete(Rk);
        const jk = this[Lk].root;
        return void 0 !== jk && (FR(this, jk, this[Tk], Rk), void 0 !== kk[Lk] && jk.remove(kk[Lk])), !0
      }
      has(kk) {
        return this._itemIndex.has(kk)
      }
      clear() {
        const kk = this[Lk].root;
        if (void 0 !== kk) {
          ! function(kk, Rk, jk) {
            const rk = kk._stream;
            if (void 0 !== rk) {
              rk.broadcastPending.clear();
              for (const kk of rk.sentBroadcast) rk.broadcastDeletes.add(kk);
              rk.sentBroadcast.clear(), Rk.forEachActiveView((kk => {
                rk.pendingByView.get(kk.id)?.clear();
                const Rk = rk.sentByView.get(kk.id);
                if (void 0 !== Rk && Rk.size > 0) {
                  let rk = kk.changes.get(jk);
                  void 0 === rk && (rk = new Map, kk.changes.set(jk, rk));
                  for (const kk of Rk) rk.set(kk, Yk.DELETE);
                  Rk.clear()
                }
              }))
            }
          }(this, kk, this[Tk]);
          for (const Rk of this.$items.values()) void 0 !== Rk[Lk] && kk.remove(Rk[Lk])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(kk) {
        for (const [Rk, jk] of this.$items) kk(jk, Rk, this)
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
      setIndex(kk, Rk) {}
      getIndex(kk) {
        return kk
      } [Ck](kk) {
        return this.$items.get(kk)
      } [Ek](kk) {
        const Rk = this.$items.get(kk);
        void 0 !== Rk && (this._itemIndex.delete(Rk), this.$items.delete(kk))
      } [Gk]() {} [Bk]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach((Rk => {
          kk.push("function" === typeof Rk?.toJSON ? Rk.toJSON() : Rk)
        })), kk
      }
      clone(kk) {
        if (kk) {
          return Object.assign(new cr, this)
        }
        const Rk = new cr;
        return Rk.maxPerTick = this.maxPerTick, this.forEach((kk => {
          Rk.add("function" === typeof kk?.clone ? kk.clone() : kk)
        })), Rk
      }
      _dropView(kk) {
        tR(this, kk)
      }
      _unregister() {}
    }
    qR("stream", {
      constructor: cr
    });
    class yr {
      [Sk] = !0;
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
      constructor(kk) {
        this._type = kk
      }
      default (kk) {
        return this._default = kk, this._hasDefault = !0, this
      }
      view(kk) {
        return this._view = kk ?? -1, this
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
        const kk = this._type;
        if (kk && "object" === typeof kk && void 0 !== kk.array) throw new Error(KR);
        return this._stream = !0, this
      }
      priority(kk) {
        return this._streamPriority = kk, this
      }
      deprecated() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = kk, this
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

    function Ur(kk) {
      return null != kk && !0 === kk[Sk]
    }

    function Ar(kk) {
      return () => new yr(kk)
    }

    function Cr(kk) {
      if (Ur(kk)) {
        const Rk = kk._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Rk?`use the type name instead: t.array("${Rk}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return kk
    }

    function Er(kk) {
      return new yr({
        quantized: xR(kk)
      })
    }
    const Gr = Object.freeze({
        string: Ar("string"),
        number: Ar("number"),
        boolean: Ar("boolean"),
        int8: Ar("int8"),
        uint8: Ar("uint8"),
        int16: Ar("int16"),
        uint16: Ar("uint16"),
        int32: Ar("int32"),
        uint32: Ar("uint32"),
        int64: Ar("int64"),
        uint64: Ar("uint64"),
        float32: Ar("float32"),
        float64: Ar("float64"),
        bigint64: Ar("bigint64"),
        biguint64: Ar("biguint64"),
        ref: kk => new yr(kk),
        array: kk => new yr({
          array: Cr(kk)
        }),
        map: kk => new yr({
          map: Cr(kk)
        }),
        set: kk => new yr({
          set: Cr(kk)
        }),
        collection: kk => new yr({
          collection: Cr(kk)
        }),
        stream: kk => {
          const Rk = new yr({
            stream: Cr(kk)
          });
          return Rk._stream = !0, Rk
        },
        quantized: Er,
        angle: kk => Er({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: kk?.bits ?? 16
        })
      }),
      Lr = -1;

    function Dr(kk) {
      return iR.register(kk), kk
    }

    function br() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lr;
      return function(Rk, jk) {
        const rk = gR.initialize(Rk.constructor);
        gR.setTag(rk, jk, kk)
      }
    }

    function Br(kk, Rk) {
      const jk = gR.initialize(kk.constructor);
      gR.setUnreliable(jk, Rk)
    }

    function Ir(kk, Rk) {
      const jk = gR.initialize(kk.constructor);
      gR.setPatchOnly(jk, Rk)
    }

    function dr(kk, Rk) {
      const jk = gR.initialize(kk.constructor);
      gR.setFullStateOnly(jk, Rk)
    }

    function lr(kk, Rk) {
      return function(jk, rk) {
        const Yk = jk.constructor;
        if (!kk) throw new Error(`${Yk.name}: @type() reference provided for "${rk}" is undefined. Make sure you don't have any circular dependencies.`);
        kk = sR(kk, `${Yk.name}.${rk}`), iR.register(Yk);
        const Qk = Object.getPrototypeOf(Yk)[Symbol.metadata],
          wk = gR.initialize(Yk);
        let Tk = wk[rk];
        if (void 0 !== wk[Tk]) {
          if (wk[Tk].deprecated) return;
          if (void 0 !== wk[Tk].type) {
            const kk = new Error(`@colyseus/schema: Duplicate '${rk}' definition on '${Yk.name}'.\nCheck @type() annotation`);
            throw new Error(`${kk.message} ${kk.stack.split("\n")[4].trim()}`)
          }
        } else Tk = wk[ak] ?? (Qk && Qk[ak]) ?? -1, Tk++;
        if (Rk && Rk.manual) gR.addField(wk, Tk, rk, kk, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Rk,
            childType: jk
          } = VR(kk);
          gR.addField(wk, Tk, rk, kk, qr(rk, Tk, jk, Rk))
        }
        wk[qk][rk] && Object.defineProperty(jk, rk, wk[qk][rk]), ("string" === typeof kk || JR(kk)) && (wk[Kk] || Object.defineProperty(wk, Kk, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), wk[Kk][Tk] = "string" === typeof kk ? jR[kk] : fR(kk.quantized))
      }
    }
    const Sr = {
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

    function qr(kk, Rk, jk, rk) {
      let Qk;
      return Qk = rk ? function(kk, Rk, jk, rk) {
        const Qk = rk.constructor === rr,
          wk = rk.constructor === Qr;
        return function(kk) {
          const rk = this[lk],
            Tk = rk[Rk];
          if (kk !== Tk) {
            if (void 0 !== kk && null !== kk) {
              if (!Qk || kk instanceof rr)
                if (!wk || kk instanceof Qr) kk[Dk] = jk;
                else {
                  const Rk = new Qr;
                  if (Rk[Dk] = jk, kk instanceof Map) kk.forEach(((kk, jk) => Rk.set(jk, kk)));
                  else
                    for (const jk in kk) Rk.set(jk, kk[jk]);
                  kk = Rk
                }
              else {
                const Rk = new rr;
                Rk[Dk] = jk, Rk.push(...kk), kk = Rk
              }
              const rk = this[Lk],
                yk = this.constructor;
              void 0 !== Tk && null !== Tk && Tk[Lk] ? (rk.root?.remove(Tk[Lk]), yk[ck](rk, Rk, Yk.DELETE_AND_ADD)) : yk[ck](rk, Rk, Yk.ADD), kk[Lk]?.setParent(this, rk.root, Rk)
            } else void 0 !== Tk && null !== Tk && this[Lk].delete(Rk);
            rk[Rk] = kk
          }
        }
      }(0, Rk, jk, rk) : "string" === typeof jk ? function(kk, Rk, jk) {
        const rk = Sr[jk],
          Qk = "string" === jk,
          wk = "boolean" === jk;
        return function(jk) {
          const Tk = this[lk],
            yk = Tk[Rk];
          if (jk !== yk) {
            if (void 0 !== jk && null !== jk) {
              if (!wk && void 0 !== rk && typeof jk !== rk && (!Qk || null !== jk)) {
                const Rk = jk && jk.constructor ? ` (${jk.constructor.name})` : "";
                throw new Mj(`a '${rk}' was expected, but '${JSON.stringify(jk)}'${Rk} was provided in ${this.constructor.name}#${kk}`)
              }
              this.constructor[ck](this[Lk], Rk, Yk.ADD)
            } else void 0 !== yk && null !== yk && this[Lk].delete(Rk);
            Tk[Rk] = jk
          }
        }
      }(kk, Rk, jk) : JR(jk) ? function(kk, Rk, jk) {
        return function(rk) {
          const Qk = this[lk],
            wk = Qk[Rk];
          if (void 0 !== rk && null !== rk) {
            if ("number" !== typeof rk) throw new Mj(`a 'number' was expected, but '${JSON.stringify(rk)}' was provided in ${this.constructor.name}#${kk}`);
            if ((rk = vR(jk, NR(jk, rk))) === wk) return;
            this.constructor[ck](this[Lk], Rk, Yk.ADD)
          } else {
            if (rk === wk) return;
            void 0 !== wk && null !== wk && this[Lk].delete(Rk)
          }
          Qk[Rk] = rk
        }
      }(kk, Rk, jk.quantized) : function(kk, Rk, jk) {
        return function(rk) {
          const Qk = this[lk],
            wk = Qk[Rk];
          if (rk !== wk) {
            if (void 0 !== rk && null !== rk) {
              kr(rk, jk, this, kk);
              const Qk = this[Lk],
                Tk = this.constructor;
              void 0 !== wk && null !== wk && wk[Lk] ? (Qk.root?.remove(wk[Lk]), Tk[ck](Qk, Rk, Yk.DELETE_AND_ADD)) : Tk[ck](Qk, Rk, Yk.ADD), rk[Lk]?.setParent(this, Qk.root, Rk)
            } else void 0 !== wk && null !== wk && this[Lk].delete(Rk);
            Qk[Rk] = rk
          }
        }
      }(kk, Rk, jk), {
        get: function() {
          return this[lk][Rk]
        },
        set: Qk,
        enumerable: !0,
        configurable: !0
      }
    }

    function nr() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Rk, jk) {
        const rk = gR.initialize(Rk.constructor);
        gR.setDeprecated(rk, jk), kk && (rk[qk] ??= {}, rk[qk][jk] = {
          get: function() {
            throw new Error(`${jk} is deprecated.`)
          },
          set: function(kk) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Rk, jk, rk[qk][jk]))
      }
    }
    let Kr = !1;

    function ar(kk, Rk, jk) {
      Kr || (Kr = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let rk in Rk) lr(Rk[rk], jk)(kk.prototype, rk);
      return kk
    }

    function pr(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fr;
      if (null == kk || "object" !== typeof kk) throw new Error(`schema(): first argument must be a fields object (got ${typeof kk}).`);
      const rk = {},
        Yk = {},
        Qk = {},
        wk = {},
        Tk = (kk, Rk) => {
          if (Rk.hasDefault)((kk, Rk) => {
            "function" === typeof Rk ? wk[kk] = Rk : Rk && "function" === typeof Rk.clone ? wk[kk] = () => Rk.clone() : Qk[kk] = Rk
          })(kk, Rk.default);
          else if (!Rk.optional) {
            const jk = function(kk) {
              if (kk && "object" === typeof kk) {
                if (void 0 !== kk.array) return () => new rr;
                if (void 0 !== kk.map) return () => new Qr;
                if (void 0 !== kk.set) return () => new Tr;
                if (void 0 !== kk.collection) return () => new wr;
                if (void 0 !== kk.stream) return () => new cr
              } else if ("function" === typeof kk && Fr.is(kk) && (!kk.prototype.initialize || 0 === kk.prototype.initialize.length)) return () => new kk
            }(Rk.type);
            jk && (wk[kk] = jk)
          }
        },
        ck = {},
        yk = [],
        Uk = [],
        Ak = {},
        Ck = [],
        Ek = [],
        Gk = {},
        Lk = [];
      for (const lk in kk) {
        const jk = kk[lk],
          Qk = `schema(${Rk?`'${Rk}'`:""}): field '${lk}'`;
        if (Ur(jk)) {
          const kk = jk.toDefinition();
          if (kk.noSync) {
            if (void 0 !== kk.view || kk.unreliable || kk.patchOnly || kk.fullStateOnly || kk.stream) throw new Error(`${Qk} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Tk(lk, kk);
            continue
          }
          if (kk.patchOnly && kk.fullStateOnly) throw new Error(`${Qk} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Rk = sR(kk.type, Qk);
          if ("function" === typeof Rk && !Fr.is(Rk)) throw new Error(`${Qk} is a synced ref to non-Schema class '${Rk.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          rk[lk] = Rk, void 0 !== kk.view && (ck[lk] = kk.view), kk.unreliable && yk.push(lk), kk.patchOnly && Uk.push(lk), kk.deprecated && (Ak[lk] = kk.deprecatedThrows), kk.fullStateOnly && Ck.push(lk), kk.stream && Ek.push(lk), void 0 !== kk.streamPriority && (Gk[lk] = kk.streamPriority), kk.optional && Lk.push(lk), Tk(lk, kk)
        } else {
          if ("function" !== typeof jk) throw new Error(`${Qk} must be a t.* builder, Schema subclass, or method (got ${typeof jk}).`);
          Fr.is(jk) ? (rk[lk] = jk, jk.prototype.initialize && 0 !== jk.prototype.initialize.length || (wk[lk] = () => new jk)) : Yk[lk] = jk
        }
      }
      const Dk = kk => {
          for (const Rk in Qk) kk[Rk] = Qk[Rk];
          for (const Rk in wk) kk[Rk] = wk[Rk]()
        },
        bk = () => {
          const kk = {};
          return Dk(kk), kk
        },
        Bk = "function" === typeof Yk.initialize,
        Ik = Yk.initialize ?? jk._initialize,
        dk = class extends jk {
          constructor() {
            for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
            const Yk = Rk[0];
            void 0 === Yk ? (super(), Dk(this)) : super(Object.assign(bk(), Bk ? (kk => {
              const Rk = Object.keys(rk),
                jk = {};
              for (const rk in kk) Rk.includes(rk) || (jk[rk] = kk[rk]);
              return jk
            })(Yk) : Yk)), Ik && new.target === dk && Ik.apply(this, Rk)
          }
        };
      Rk && Object.defineProperty(dk, "name", {
        value: Rk
      }), gR.setFields(dk, rk), dk._getDefaultValues = bk, dk._initialize = Ik, Object.assign(dk.prototype, Yk);
      for (const lk in ck) br(ck[lk])(dk.prototype, lk);
      for (const lk of yk) Br(dk.prototype, lk);
      for (const lk of Uk) Ir(dk.prototype, lk);
      for (const lk in Ak) nr(Ak[lk])(dk.prototype, lk);
      if (Ck.length > 0 || Ek.length > 0) {
        const kk = dk[Symbol.metadata];
        for (const Rk of Ck) gR.setFullStateOnly(kk, Rk);
        for (const Rk of Ek) gR.setStream(kk, Rk);
        for (const Rk in Gk) gR.setStreamPriority(kk, Rk, Gk[Rk])
      }
      if (Lk.length > 0) {
        const kk = dk[Symbol.metadata];
        for (const Rk of Lk) kk[kk[Rk]].optional = !0
      }
      return dk.extend = (kk, Rk) => pr(kk, Rk, dk), dk
    }

    function zr(kk) {
      const Rk = kk[Lk].root,
        jk = {
          ops: {},
          refs: []
        };
      let rk = Rk.changes.next;
      for (; rk;) {
        const kk = rk.changeTree;
        void 0 !== kk ? (jk.refs.push(`refId#${kk.ref[Tk]}`), kk.forEach(((kk, Rk) => {
          if (kk < 0 || !Rk) return;
          const rk = Yk[Rk];
          jk.ops[rk] || (jk.ops[rk] = 0), jk.ops[rk]++
        })), rk = rk.next) : rk = rk.next
      }
      return jk
    }
    class Fr {
      static[yk] = Xj;
      static[Uk] = ej;
      [Tk];
      [lk];
      static initialize(kk) {
        Object.defineProperty(kk, Lk, {
          value: new Hj(kk),
          enumerable: !1,
          writable: !0
        }), kk[lk] = []
      }
      static initializeForDecoder() {
        const kk = Object.create(this.prototype);
        return oj(kk), kk[lk] = [], kk
      }
      static reset(kk) {
        const Rk = kk?.[Lk];
        if (void 0 === Rk || "function" !== typeof Rk.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Rk.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${kk.constructor.name}) with multiple parents.`);
        kk[Ik]()
      } [Ik]() {
        const kk = this.constructor[Symbol.metadata],
          Rk = kk?.[pk] ?? [],
          jk = this[lk];
        for (let rk = 0; rk < Rk.length; rk++) {
          const kk = jk[Rk[rk]];
          kk?.[Ik]?.()
        }
        this[Lk].recycle(), this[Tk] = void 0
      }
      static is(kk) {
        const Rk = kk[Symbol.metadata];
        return "object" === typeof Rk && null !== Rk
      }
      static isSchema(kk) {
        return "function" === typeof kk?.assign
      }
      static[ck](kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yk.ADD;
        kk.change(Rk, jk)
      }
      static[Ak](kk, Rk, jk) {
        const rk = kk.constructor[Symbol.metadata],
          Yk = rk[Rk]?.tag;
        return void 0 === jk ? void 0 === Yk : void 0 === Yk || (Yk === Lr ? jk.isChangeTreeVisible(kk[Lk]) : jk.hasTagOnTree(kk[Lk], Yk))
      }
      constructor(kk) {
        Fr.initialize(this), kk && Fr.assignProps(this, kk)
      }
      assign(kk) {
        return Fr.assignProps(this, kk), this
      }
      static assignProps(kk, Rk) {
        const jk = kk.constructor[Symbol.metadata];
        if (jk && void 0 !== jk[ak])
          for (let Yk = 0; Yk <= jk[ak]; Yk++) {
            const rk = jk[Yk];
            if (!rk) continue;
            const Qk = Rk[rk.name];
            void 0 !== Qk && (kk[rk.name] = Qk)
          }
        const rk = Object.keys(Rk);
        for (let Yk = 0; Yk < rk.length; Yk++) {
          const Qk = rk[Yk];
          jk && void 0 !== jk[Qk] || (kk[Qk] = Rk[Qk])
        }
      }
      restore(kk) {
        const Rk = this.constructor[Symbol.metadata];
        for (const jk in Rk) {
          const rk = Rk[jk],
            Yk = rk.name,
            Qk = rk.type,
            wk = kk[Yk];
          if (void 0 !== wk && null !== wk)
            if ("string" === typeof Qk) this[Yk] = wk;
            else if (Fr.is(Qk)) {
            const kk = new Qk;
            kk.restore(wk), this[Yk] = kk
          } else if ("object" === typeof Qk) {
            const kk = Object.keys(Qk)[0],
              Rk = Qk[kk];
            if ("map" === kk) {
              const kk = this[Yk];
              for (const jk in wk)
                if (Fr.is(Rk)) {
                  const rk = new Rk;
                  rk.restore(wk[jk]), kk.set(jk, rk)
                } else kk.set(jk, wk[jk])
            } else if ("array" === kk) {
              const kk = this[Yk];
              for (let jk = 0; jk < wk.length; jk++)
                if (Fr.is(Rk)) {
                  const rk = new Rk;
                  rk.restore(wk[jk]), kk.push(rk)
                } else kk.push(wk[jk])
            }
          }
        }
        return this
      }
      setDirty(kk, Rk) {
        const jk = this.constructor[Symbol.metadata];
        this[Lk].change(jk[jk[kk]].index, Rk)
      }
      pauseTracking() {
        this[Lk].pause()
      }
      resumeTracking() {
        this[Lk].resume()
      }
      untracked(kk) {
        return this[Lk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Lk].paused
      }
      clone() {
        const kk = Object.create(this.constructor.prototype);
        Fr.initialize(kk);
        const Rk = this.constructor[Symbol.metadata];
        for (const jk in Rk) {
          const rk = Rk[jk].name;
          "object" === typeof this[rk] && "function" === typeof this[rk]?.clone ? kk[rk] = this[rk].clone() : kk[rk] = this[rk]
        }
        return kk
      }
      toJSON() {
        const kk = {},
          Rk = this.constructor[Symbol.metadata];
        for (const jk in Rk) {
          const rk = Rk[jk],
            Yk = rk.name;
          rk.deprecated || null === this[Yk] || "undefined" === typeof this[Yk] || (kk[Yk] = "function" === typeof this[Yk].toJSON ? this[Yk].toJSON() : this[Yk])
        }
        return kk
      }
      discardAllChanges() {
        this[Lk].discardAll()
      } [Ck](kk) {
        return this[this.constructor[Symbol.metadata][kk].name]
      } [Ek](kk) {
        this[this.constructor[Symbol.metadata][kk].name] = void 0
      }
      static debugRefIds(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = arguments.length > 3 ? arguments[3] : void 0,
          Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Qk = Rk ? ` - ${JSON.stringify(kk.toJSON())}` : "",
          wk = kk[Lk],
          ck = kk[Tk],
          yk = rk ? rk.root.refCount[ck] : wk.refCount,
          Uk = yk > 1 ? ` [\xd7${yk}]` : "";
        let Ak = `${function(kk){return new Array(kk).fill(0).map(((Rk,jk)=>jk===kk-1?"\u2514\u2500 ":"   ")).join("")}(jk)}${Yk}${kk.constructor.name} (refId: ${ck})${Uk}${Qk}\n`;
        return wk.forEachChild(((Yk, Qk) => {
          let wk = Qk;
          "number" === typeof Qk && kk.$indexes && (wk = kk.$indexes.get(Qk) ?? Qk);
          const Tk = void 0 !== kk.forEach && void 0 !== wk ? `["${wk}"]: ` : "";
          Ak += this.debugRefIds(Yk.ref, Rk, jk + 1, rk, Tk)
        })), Ak
      }
      static debugRefIdEncodingOrder(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const jk = [],
          rk = kk[Lk];
        if ("changes" === Rk) {
          let kk = rk.root.changes?.next;
          for (; kk;) kk.changeTree && jk.push(kk.changeTree.ref[Tk]), kk = kk.next;
          return jk
        }
        const Yk = "allFilteredChanges" === Rk,
          Qk = new Set,
          wk = kk => {
            Qk.has(kk) || (Qk.add(kk), kk.isFiltered === Yk && jk.push(kk.ref[Tk]), kk.forEachChild(((kk, Rk) => wk(kk))))
          };
        return wk(rk), jk
      }
      static debugRefIdsFromDecoder(kk) {
        return this.debugRefIds(kk.state, !1, 0, kk)
      }
      static debugChanges(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = kk[Lk],
          rk = Rk ? "allChanges" : "changes";
        let Qk = `${kk.constructor.name} (${kk[Tk]}) -> .${rk}:\n`;
        return Rk ? jk.forEachLive((kk => {
          Qk += `- [${kk}]: ADD (${JSON.stringify(jk.getValue(Number(kk),!0))})\n`
        })) : jk.forEach(((kk, Rk) => {
          kk < 0 || !Rk || (Qk += `- [${kk}]: ${Yk[Rk]} (${JSON.stringify(jk.getValue(Number(kk),!1))})\n`)
        })), Qk
      }
    }
    Qk(Fr);
    const Hr = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Zr {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const kk = {};
        for (const Rk in this.changeTrees) kk[Rk] = this.changeTrees[Rk].refCount;
        return kk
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
      enqueueFilterRefresh(kk) {
        this.types.hasFilters && (kk.flags & zj || (kk.flags |= zj, this.pendingFilterRefresh.push(kk)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(kk) {
        this._freeViewIds.push(kk)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(kk) {
        this.activeViews.set(kk.id, new WeakRef(kk))
      }
      unregisterView(kk) {
        this.activeViews.delete(kk.id);
        const Rk = kk.id;
        for (const jk of this.streamTrees) jk._dropView(Rk)
      }
      forEachActiveView(kk) {
        for (const [Rk, jk] of this.activeViews) {
          const rk = jk.deref();
          if (void 0 !== rk) kk(rk);
          else {
            this.activeViews.delete(Rk);
            for (const kk of this.streamTrees) kk._dropView(Rk)
          }
        }
      }
      registerStream(kk) {
        this.streamTrees.add(kk)
      }
      unregisterStream(kk) {
        this.streamTrees.delete(kk)
      }
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = kk, this.nextUniqueId = Rk
      }
      add(kk) {
        const Rk = kk.ref;
        void 0 === Rk[Tk] && (Hr.value = this.nextUniqueId++, Object.defineProperty(Rk, Tk, Hr));
        const jk = Rk[Tk],
          rk = void 0 === this.changeTrees[jk];
        rk && (this.changeTrees[jk] = kk), kk.needsRestage && (kk.needsRestage = !1, kk.forEachLiveWithCtx(kk, rj));
        const Yk = rk ? 0 : kk.refCount;
        return kk.refCount = Yk + 1, Yk > 0 && this.enqueueFilterRefresh(kk), rk
      }
      remove(kk) {
        const Rk = kk.refCount - 1;
        if (Rk <= 0) {
          if (kk.root = void 0, delete this.changeTrees[kk.ref[Tk]], kk.isStreamCollection) {
            const Rk = kk.ref;
            Rk._unregister?.(), this.unregisterStream(Rk)
          }
          this.removeFromQueue(kk), this.removeFromUnreliableQueue(kk), kk.refCount = 0, kk.needsRestage = !0, kk.forEachChild(((Rk, jk) => {
            Rk.removeParent(kk.ref) && (void 0 === Rk.parentRef || Rk.refCount > 0 ? this.remove(Rk) : this.moveNextToParent(Rk))
          }))
        } else kk.refCount = Rk, this.enqueueFilterRefresh(kk), this.recursivelyMoveNextToParent(kk);
        return Rk
      }
      recursivelyMoveNextToParent(kk) {
        this.moveNextToParent(kk), kk.forEachChild(((kk, Rk) => this.recursivelyMoveNextToParent(kk)))
      }
      moveNextToParent(kk) {
        kk.changesNode && this._moveNextToParentInList(this.changes, kk, kk.changesNode, "changesNode"), kk.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, kk, kk.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(kk, Rk, jk, rk) {
        const Yk = Rk.parent;
        if (!Yk || !Yk[Lk]) return;
        const Qk = Yk[Lk][rk];
        Qk && Qk !== jk && (jk.position > Qk.position || (jk.prev ? jk.prev.next = jk.next : kk.next = jk.next, jk.next ? jk.next.prev = jk.prev : kk.tail = jk.prev, jk.prev = kk.tail, jk.next = void 0, kk.tail.next = jk, kk.tail = jk, jk.position = kk.nextPosition++))
      }
      enqueueChangeTree(kk) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.changesNode) || (kk.changesNode = this._appendToList(this.changes, kk))
      }
      enqueueUnreliable(kk) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.unreliableChangesNode) || (kk.unreliableChangesNode = this._appendToList(this.unreliableChanges, kk))
      }
      _appendToList(kk, Rk) {
        const jk = this._nodePool;
        let rk;
        return jk.length > 0 ? (rk = jk.pop(), rk.changeTree = Rk, rk.next = void 0, rk.prev = void 0) : rk = {
          changeTree: Rk,
          next: void 0,
          prev: void 0,
          position: 0
        }, kk.next ? (rk.prev = kk.tail, kk.tail.next = rk, kk.tail = rk) : (kk.nextPosition = 0, kk.next = rk, kk.tail = rk), rk.position = kk.nextPosition++, rk
      }
      releaseNode(kk) {
        kk.changeTree = void 0, kk.prev = void 0, kk.next = void 0, this._nodePool.push(kk)
      }
      removeFromQueue(kk) {
        return this._removeNode(this.changes, kk, kk.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(kk) {
        return this._removeNode(this.unreliableChanges, kk, kk.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(kk, Rk, jk, rk) {
        return !(!jk || jk.changeTree !== Rk) && (jk.prev ? jk.prev.next = jk.next : kk.next = jk.next, jk.next ? jk.next.prev = jk.prev : kk.tail = jk.prev, Rk[rk] = void 0, this.releaseNode(jk), !0)
      }
    }

    function or(kk, Rk) {
      if (-1 === Rk || Rk >= kk.length) return !1;
      const jk = kk.length - 1;
      for (let rk = Rk; rk < jk; rk++) kk[rk] = kk[rk + 1];
      return kk.length = jk, !0
    }

    function tr(kk, Rk, jk) {
      const rk = ~jk,
        Yk = kk.changeTrees;
      for (const Qk in Yk) {
        const kk = Yk[Qk],
          jk = kk.visibleViews;
        void 0 !== jk && Rk < jk.length && (jk[Rk] &= rk);
        const wk = kk.subscribedViews;
        void 0 !== wk && Rk < wk.length && (wk[Rk] &= rk);
        const Tk = kk.tagViews;
        void 0 !== Tk && Tk.forEach((kk => {
          Rk < kk.length && (kk[Rk] &= rk)
        }))
      }
    }
    const Xr = new FinalizationRegistry((kk => {
      let {
        root: Rk,
        id: jk,
        slot: rk,
        bit: Yk
      } = kk;
      tr(Rk, rk, Yk), Rk.activeViews.delete(jk);
      for (const Qk of Rk.streamTrees) Qk._dropView(jk);
      Rk.releaseViewId(jk)
    }));

    function xr(kk) {
      if (void 0 === kk) return "undefined";
      if (null === kk) return "null";
      const Rk = typeof kk;
      return "string" === Rk ? JSON.stringify(kk.length > 30 ? `${kk.slice(0,30)}\u2026` : kk) : "object" !== Rk && "function" !== Rk ? `${Rk} ${String(kk)}` : Array.isArray(kk) ? `Array(${kk.length})` : kk.constructor?.name ?? "Object"
    }
    class Jr {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = kk, kk && (this.items = [])
      }
      _bindRoot(kk) {
        void 0 === this._root && (this._root = kk, this.id = kk.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), kk.registerView(this), Xr.register(this, {
          root: kk,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), tr(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Xr.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(kk) {
        const Rk = kk.visibleViews,
          jk = this._slot;
        return void 0 !== Rk && jk < Rk.length && 0 !== (Rk[jk] & this._bit)
      }
      markVisible(kk) {
        const Rk = this._slot;
        let jk = kk.visibleViews;
        for (void 0 === jk && (jk = kk.visibleViews = []); jk.length <= Rk;) jk.push(0);
        jk[Rk] |= this._bit
      }
      unmarkVisible(kk) {
        const Rk = kk.visibleViews;
        if (void 0 === Rk) return;
        const jk = this._slot;
        jk < Rk.length && (Rk[jk] &= ~this._bit)
      }
      isSubscribed(kk) {
        const Rk = kk.subscribedViews,
          jk = this._slot;
        return void 0 !== Rk && jk < Rk.length && 0 !== (Rk[jk] & this._bit)
      }
      _setSubscribed(kk) {
        const Rk = this._slot;
        let jk = kk.subscribedViews;
        for (void 0 === jk && (jk = kk.subscribedViews = []); jk.length <= Rk;) jk.push(0);
        jk[Rk] |= this._bit
      }
      _clearSubscribed(kk) {
        const Rk = kk.subscribedViews;
        if (void 0 === Rk) return;
        const jk = this._slot;
        jk < Rk.length && (Rk[jk] &= ~this._bit)
      }
      hasTagOnTree(kk, Rk) {
        const jk = kk.tagViews;
        if (void 0 === jk) return !1;
        const rk = this._slot,
          Yk = this._bit;
        for (let Qk = Rk; 0 !== Qk; Qk &= Qk - 1) {
          const kk = jk.get(Qk & -Qk);
          if (void 0 !== kk && rk < kk.length && 0 !== (kk[rk] & Yk)) return !0
        }
        return !1
      }
      addTag(kk, Rk) {
        if (Rk === Lr) return;
        let jk = kk.tagViews;
        void 0 === jk && (jk = kk.tagViews = new Map);
        const rk = this._slot,
          Yk = this._bit;
        for (let Qk = Rk; Qk > 0; Qk &= Qk - 1) {
          const kk = Qk & -Qk;
          let Rk = jk.get(kk);
          for (void 0 === Rk && (Rk = [], jk.set(kk, Rk)); Rk.length <= rk;) Rk.push(0);
          Rk[rk] |= Yk
        }
      }
      removeTag(kk, Rk) {
        if (Rk === Lr) return;
        const jk = kk.tagViews;
        if (void 0 === jk) return;
        const rk = this._slot,
          Yk = ~this._bit;
        for (let Qk = Rk; Qk > 0; Qk &= Qk - 1) {
          const kk = jk.get(Qk & -Qk);
          void 0 !== kk && rk < kk.length && (kk[rk] &= Yk)
        }
      }
      removeAllTagsOnTree(kk) {
        const Rk = kk.tagViews;
        if (void 0 === Rk) return;
        const jk = this._slot,
          rk = ~this._bit;
        Rk.forEach((kk => {
          jk < kk.length && (kk[jk] &= rk)
        }))
      }
      add(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lr,
          jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(kk, Rk, jk, !1)
      }
      _addImmediate(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lr;
        this._add(kk, Rk, !0, !0)
      }
      _add(kk, Rk, jk, rk) {
        const Qk = kk?.[Lk];
        if (!Qk) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${xr(kk)}`), !1;
        const wk = Qk.parent;
        if (!wk && 0 !== kk[Tk]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Qk.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Qk.root && this._bindRoot(Qk.root);
        const ck = wk?.[Lk];
        if (!rk && ck?.isStreamCollection) return oR(wk, this.id, Qk.parentIndex), !0;
        const yk = kk.constructor[Symbol.metadata],
          Uk = this.isVisible(Qk);
        if (!this.iterable || !jk || Uk && -1 !== this.items.indexOf(kk) || this.items.push(kk), this.markVisible(Qk), jk && wk && this.addParentOf(Qk, Rk), !rk && Qk.isStreamCollection) return !0;
        if (Rk === Lr && Qk.isNew) return this._markSubtreeVisible(Qk, Rk), !1;
        let Ak = this.changes.get(kk[Tk]);
        void 0 === Ak && (Ak = new Map, this.changes.set(kk[Tk], Ak));
        let Ck = !1;
        const Ek = Qk.encDescriptor.tags;
        if (Qk.forEachChild(((kk, jk) => {
            const rk = Ek[jk];
            if (void 0 !== rk) {
              if (!(rk === Lr || Rk !== Lr && 0 !== (rk & Rk))) return
            }
            this.add(kk.ref, Rk, !1) && (Ck = !0)
          })), Rk !== Lr) {
          this.addTag(Qk, Rk);
          const kk = yk?.[Fk];
          if (void 0 !== kk)
            for (let jk = Rk; jk > 0; jk &= jk - 1) kk[jk & -jk]?.forEach((kk => {
              Qk.getChange(kk) !== Yk.DELETE && Ak.set(kk, Yk.ADD)
            }))
        }
        if ((Rk === Lr || !Uk) && (!Qk.isNew || Ck))
          if (Qk.isArray && "string" !== typeof Qk.refTarget[Dk]) Qk.refTarget.items.length > 0 && (Ak.set(-1, Yk.ADD), Ck = !0);
          else {
            const kk = Qk.encDescriptor.tags;
            Qk.forEachLive((jk => {
              const rk = kk[jk];
              (void 0 === rk || rk === Lr || Rk !== Lr && 0 !== (rk & Rk)) && (Ak.set(jk, Yk.ADD), Ck = !0)
            }))
          } return Ck
      }
      _markSubtreeVisible(kk, Rk) {
        const jk = kk.encDescriptor.tags;
        kk.forEachChild(((kk, rk) => {
          const Yk = jk[rk];
          if (void 0 !== Yk) {
            if (!(Yk === Lr || Rk !== Lr && 0 !== (Yk & Rk))) return
          }
          kk.isNew ? (this.markVisible(kk), this._markSubtreeVisible(kk, Rk)) : this._add(kk.ref, Rk, !1, !1)
        }))
      }
      addParentOf(kk, Rk) {
        const jk = kk.parent[Lk],
          rk = kk.parentIndex;
        this.isVisible(jk) || this.markVisible(jk);
        const Qk = jk.parent?.[Lk];
        if (Qk && this.addParentOf(jk, Rk), jk.hasFilteredFields && jk.getChange(rk) !== Yk.DELETE) {
          let Qk = this.changes.get(jk.ref[Tk]);
          void 0 === Qk && (Qk = new Map, this.changes.set(jk.ref[Tk], Qk));
          const wk = jk.encDescriptor.tags[rk];
          void 0 !== wk && wk !== Lr && 0 !== (wk & Rk) && this.addTag(jk, Rk), Qk.set(jk.isArray ? kk : rk, Yk.ADD)
        }
      }
      _touchAncestorsOf(kk) {
        let Rk = kk.parent?.[Lk];
        if (void 0 === Rk) return;
        const jk = [];
        for (; void 0 !== Rk;) {
          if (Rk.hasFilteredFields) {
            const kk = Rk.ref[Tk];
            if (this.changes.has(kk)) break;
            jk.push(Rk)
          }
          Rk = Rk.parent?.[Lk]
        }
        for (let rk = jk.length - 1; rk >= 0; rk--) this.changes.set(jk[rk].ref[Tk], new Map)
      }
      remove(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lr,
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = kk?.[Lk];
        if (!rk) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${xr(kk)}`), this;
        const Qk = rk.parent?.[Lk];
        if (Qk?.isStreamCollection) return this.unmarkVisible(rk), this.iterable && !jk && or(this.items, this.items.indexOf(kk)),
          function(kk, Rk, jk, rk, Qk) {
            const wk = kk._stream;
            if (void 0 === wk) return !1;
            const Tk = wk.pendingByView.get(Rk);
            if (Tk?.has(rk)) return Tk.delete(rk), !1;
            const ck = wk.sentByView.get(Rk);
            if (ck?.has(rk)) {
              ck.delete(rk);
              let kk = Qk.get(jk);
              return void 0 === kk && (kk = new Map, Qk.set(jk, kk)), kk.set(rk, Yk.DELETE), !0
            }
          }(rk.parent, this.id, rk.parent[Tk], rk.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(rk), this;
        if (rk.isStreamCollection) {
          this.unmarkVisible(rk), this.iterable && !jk && or(this.items, this.items.indexOf(kk));
          const Rk = rk.ref,
            Qk = Rk._stream;
          if (void 0 !== Qk) {
            Qk.pendingByView.get(this.id)?.clear();
            const kk = Qk.sentByView.get(this.id);
            if (void 0 !== kk && kk.size > 0) {
              const jk = Rk[Tk];
              let rk = this.changes.get(jk);
              void 0 === rk && (rk = new Map, this.changes.set(jk, rk));
              for (const Rk of kk) rk.set(Rk, Yk.DELETE);
              kk.clear()
            }
          }
          return this
        }
        this.unmarkVisible(rk), this.iterable && !jk && or(this.items, this.items.indexOf(kk));
        const wk = rk.ref,
          ck = wk.constructor[Symbol.metadata],
          yk = wk[Tk];
        this._touchAncestorsOf(rk);
        let Uk = this.changes.get(yk);
        if (void 0 === Uk && (Uk = new Map, this.changes.set(yk, Uk)), Rk === Lr) {
          const kk = rk.parent;
          if (kk && !gR.isValidInstance(kk) && rk.isFiltered) {
            const Rk = Qk.isArray ? rk : rk.parentIndex,
              jk = kk[Tk];
            let wk = this.changes.get(jk);
            void 0 === wk ? (wk = new Map, this.changes.set(jk, wk)) : wk.get(Rk) === Yk.ADD && this._dropPendingEntries(rk), wk.set(Rk, Yk.DELETE), this._recursiveDeleteVisibleChangeTree(rk)
          } else ck?.[zk]?.forEach((kk => this._removeViewField(rk, Uk, kk)))
        } else {
          const kk = ck?.[Fk];
          if (void 0 !== kk)
            for (let jk = Rk; jk > 0; jk &= jk - 1) kk[jk & -jk]?.forEach((kk => this._removeViewField(rk, Uk, kk)))
        }
        return void 0 === Rk ? this.removeAllTagsOnTree(rk) : this.removeTag(rk, Rk), this
      }
      has(kk) {
        return this.isVisible(kk[Lk])
      }
      hasTag(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lr;
        return this.hasTagOnTree(kk[Lk], Rk)
      }
      subscribe(kk, Rk) {
        const jk = kk?.[Lk];
        if (!jk) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${xr(kk)}`), this;
        if (void 0 === this._root && void 0 !== jk.root && this._bindRoot(jk.root), void 0 !== Rk)
          if (jk.isStreamCollection) {
            const jk = pR(kk);
            null === Rk ? jk.priorityByView?.delete(this.id) : (jk.priorityByView ??= new Map).set(this.id, Rk)
          } else {
            const Rk = kk?.constructor?.name ?? "collection",
              rk = jk.parent;
            if (void 0 === rk) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Rk} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const kk = rk?.constructor?.[Symbol.metadata]?.[jk.parentIndex]?.name,
                Yk = kk ? `${rk.constructor.name}#${kk}` : Rk;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Yk} is a ${Rk}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(jk)) return this;
        const rk = void 0 !== jk.parent && !this.isVisible(jk);
        if (rk ? (this.addParentOf(jk, Lr), this._add(kk, Lr, !1, !1)) : this.markVisible(jk), this._setSubscribed(jk), jk.isStreamCollection) {
          const Rk = kk;
          jk.forEachChild(((kk, jk) => {
            oR(Rk, this.id, jk)
          }))
        } else rk || jk.forEachChild((kk => {
          this.markVisible(kk)
        }));
        return this
      }
      unsubscribe(kk) {
        const Rk = kk?.[Lk];
        if (!Rk) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${xr(kk)}`), this;
        if (!this.isSubscribed(Rk)) return this;
        this._clearSubscribed(Rk);
        const jk = Rk.ref[Tk];
        if (Rk.isStreamCollection) {
          const Rk = kk._stream;
          if (void 0 !== Rk) {
            Rk.pendingByView.get(this.id)?.clear();
            const kk = Rk.sentByView.get(this.id);
            if (void 0 !== kk && kk.size > 0) {
              let Rk = this.changes.get(jk);
              void 0 === Rk && (Rk = new Map, this.changes.set(jk, Rk));
              for (const jk of kk) Rk.set(jk, Yk.DELETE);
              kk.clear()
            }
          }
        } else {
          const kk = Rk.isArray;
          let rk = this.changes.get(jk);
          Rk.forEachChild(((Rk, Qk) => {
            void 0 === rk && (rk = new Map, this.changes.set(jk, rk)), rk.set(kk ? Rk : Qk, Yk.DELETE), this.unmarkVisible(Rk)
          }))
        }
        return this.unmarkVisible(Rk), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let kk = 0, Rk = this.items.length; kk < Rk; kk++) this.remove(this.items[kk], Lr, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(kk) {
        let Rk = this.isVisible(kk);
        if (!Rk && kk.isVisibilitySharedWithParent)
          if (this.isVisible(kk.parent[Lk])) this.markVisible(kk), Rk = !0;
          else
            for (let jk = kk.extraParents; void 0 !== jk; jk = jk.next) {
              const rk = jk.ref[Lk];
              if (rk.isFiltered && this.isVisible(rk)) {
                this.markVisible(kk), Rk = !0;
                break
              }
            }
        return Rk
      }
      _recursiveDeleteVisibleChangeTree(kk) {
        kk.forEachChild((kk => {
          this.unmarkVisible(kk), this._recursiveDeleteVisibleChangeTree(kk)
        }))
      }
      _dropPendingEntries(kk) {
        this.changes.delete(kk.ref[Tk]), kk.forEachChild((kk => this._dropPendingEntries(kk)))
      }
      _removeViewField(kk, Rk, jk) {
        const rk = Rk.get(jk) === Yk.ADD;
        Rk.set(jk, Yk.DELETE);
        const Qk = kk.ref[kk.encDescriptor.names[jk]],
          wk = Qk?.[Lk];
        wk && (this.unmarkVisible(wk), this._recursiveDeleteVisibleChangeTree(wk), rk && this._dropPendingEntries(wk))
      }
    }

    function Nr(kk) {
      kk.structSwitchEmitted || (kk.shouldEmitSwitch && (kk.buffer[kk.it.offset++] = 255, jR.number(kk.buffer, kk.ref[Tk], kk.it)), kk.structSwitchEmitted = !0)
    }

    function vr(kk, Rk) {
      Vr(kk, Rk, Yk.ADD)
    }

    function fr(kk, Rk) {
      if (Rk._fullSyncGen === kk.gen) return;
      Rk._fullSyncGen = kk.gen;
      if (!kk.hasView || kk.view.isChangeTreeVisible(Rk)) {
        const jk = Rk.encDescriptor;
        kk.changeTree = Rk, kk.ref = Rk.ref, kk.encoder = jk.encoder, kk.filter = jk.filter, kk.metadata = jk.metadata, kk.treeIsFiltered = Rk.isFiltered, kk.isSchema = jk.isSchema, kk.filterBitmask = jk.filterBitmask, kk.tags = jk.tags, kk.structSwitchEmitted = !1, kk.shouldEmitSwitch = kk.hasView || kk.it.offset > kk.initialOffset || Rk !== kk.rootChangeTree, Rk.isArray && Rk.collDirty.size > 0 && (Rk.flags |= 512), Qj(Rk, kk, vr)
      }
      Bj(Rk, kk, ir)
    }

    function ir(kk, Rk, jk) {
      fr(kk, Rk)
    }

    function Vr(kk, Rk, jk) {
      if (Rk < 0) {
        if (kk.treeIsFiltered !== kk.emitFiltered) return;
        return Nr(kk), void(kk.buffer[kk.it.offset++] = 255 & Math.abs(Rk))
      }
      if ((kk.isSchema ? kk.treeIsFiltered || (Rk < 32 ? 0 !== (kk.filterBitmask & 1 << Rk) : void 0 !== kk.tags[Rk]) : kk.treeIsFiltered) !== kk.emitFiltered) return;
      const rk = kk.isEncodeAll ? Yk.ADD : jk;
      void 0 !== rk && (void 0 === kk.filter || kk.filter(kk.ref, Rk, kk.view)) && (Nr(kk), kk.encoder(kk.self, kk.buffer, kk.changeTree, Rk, rk, kk.it, kk.isEncodeAll, kk.hasView, kk.metadata))
    }

    function sr(kk, Rk) {
      const jk = new Uint8Array(kk.length + Rk.length);
      return jk.set(kk, 0), jk.set(Rk, kk.length), jk
    }
    class ur {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(ur.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(kk, Rk) {
        this.context = iR.cache(kk.constructor), this.root = Rk ?? new Zr(this.context), this.setState(kk)
      }
      setState(kk) {
        this.state = kk, this.state[Lk].setRoot(this.root)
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
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Rk = arguments.length > 1 ? arguments[1] : void 0,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.offset;
        return this._encodeChannel(kk, Rk, jk, rk, !1)
      }
      encodeUnreliable() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Rk = arguments.length > 1 ? arguments[1] : void 0,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.offset;
        return this._encodeChannel(kk, Rk, jk, rk, !0)
      }
      _encodeChannel(kk, Rk, jk, rk, Yk) {
        this.root.pendingFilterRefresh.length > 0 && Tj(this.root);
        const Qk = void 0 !== Rk,
          wk = this.state[Lk],
          Tk = this._encodeCtx;
        Tk.self = this, Tk.buffer = jk, Tk.it = kk, Tk.view = Rk, Tk.isEncodeAll = !1, Tk.hasView = Qk, Tk.emitFiltered = Qk;
        let ck = Yk ? this.root.unreliableChanges : this.root.changes;
        for (; ck = ck.next;) {
          const jk = ck.changeTree;
          if (Qk && !Rk.isChangeTreeVisible(jk)) continue;
          const yk = Yk ? jk.unreliableRecorder : jk;
          if (!yk || !yk.has()) continue;
          const Uk = jk.encDescriptor;
          Tk.changeTree = jk, Tk.ref = jk.ref, Tk.encoder = Uk.encoder, Tk.filter = Uk.filter, Tk.metadata = Uk.metadata, Tk.treeIsFiltered = jk.isFiltered, Tk.isSchema = Uk.isSchema, Tk.filterBitmask = Uk.filterBitmask, Tk.tags = Uk.tags, Tk.structSwitchEmitted = !1, Tk.isRootTree = jk === wk, Tk.shouldEmitSwitch = Qk || kk.offset > rk || !Tk.isRootTree, yk.forEachWithCtx(Tk, Vr)
        }
        return Yk || Qk || !this._isStreamBroadcastMode || this._emitStreamBroadcast(jk, kk), kk.offset > jk.byteLength ? (jk = this._resizeBuffer(jk, kk.offset), kk.offset = rk, this._encodeChannel(kk, Rk, jk, rk, Yk)) : jk.subarray(0, kk.offset)
      }
      encodeFullSync(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.offset;
        this.root.pendingFilterRefresh.length > 0 && Tj(this.root);
        const Qk = void 0 !== rk,
          wk = this.state[Lk],
          Tk = this._encodeCtx;
        return Tk.self = this, Tk.buffer = Rk, Tk.it = kk, Tk.view = rk, Tk.isEncodeAll = !0, Tk.hasView = Qk, Tk.emitFiltered = jk, Tk.gen = ++this._fullSyncGen, Tk.initialOffset = Yk, Tk.rootChangeTree = wk, fr(Tk, wk), kk.offset > Rk.byteLength ? (Rk = this._resizeBuffer(Rk, kk.offset), kk.offset = Yk, this.encodeFullSync(kk, Rk, jk, rk, Yk)) : Rk.subarray(0, kk.offset)
      }
      _resizeBuffer(kk, Rk) {
        const jk = Math.ceil(Rk / ur.BUFFER_SIZE) * ur.BUFFER_SIZE,
          rk = new Uint8Array(jk);
        return rk.set(kk), kk === this.sharedBuffer && (this.sharedBuffer = rk), rk
      }
      encodeAll() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(kk, Rk, !1)
      }
      encodeAllView(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Yk = jk.offset;
        return rk = this.encodeFullSync(jk, rk, !0, kk, Yk), sr(rk.subarray(0, Rk), rk.subarray(Yk, jk.offset))
      }
      ensureCapacity(kk, Rk) {
        if (Rk + ur.BUFFER_SIZE <= kk.byteLength) return kk;
        const jk = Math.ceil((Rk + ur.BUFFER_SIZE) / ur.BUFFER_SIZE) * ur.BUFFER_SIZE,
          rk = new Uint8Array(jk);
        return rk.set(kk.subarray(0, Rk)), kk === this.sharedBuffer && (this.sharedBuffer = rk), rk
      }
      encodeView(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Qk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const wk = jk.offset;
        this._emitStreamPriority(kk);
        for (const ck of kk.changes.keys()) {
          const Rk = kk.changes.get(ck),
            Qk = this.root.changeTrees[ck];
          if (void 0 === Qk) {
            kk.changes.delete(ck);
            continue
          }
          if (0 === Rk.size) continue;
          const wk = Qk.encDescriptor,
            yk = wk.encoder,
            Uk = wk.metadata,
            Ak = Qk.ref,
            Ek = Qk.refTarget;
          rk = this.ensureCapacity(rk, jk.offset), rk[jk.offset++] = 255, jR.number(rk, Ak[Tk], jk);
          for (const [ck, Gk] of Rk) {
            let Rk;
            if (-1 === ck) {
              const kk = Ek.tmpItems,
                Rk = Ek.deletedIndexes;
              for (let wk = 0; wk < kk.length; wk++) void 0 !== kk[wk] && !0 !== Rk[wk] && yk(this, rk, Qk, wk, Yk.ADD, jk, !1, !0, Uk);
              continue
            }
            if ("number" === typeof ck) Rk = ck;
            else {
              const jk = ck.indexInParent(Ak);
              if (void 0 === jk) continue;
              if (Rk = jk, Gk === Yk.ADD && Qk.getChange(Rk) === Yk.DELETE) {
                kk.changes.delete(ck.ref[Tk]);
                continue
              }
            }
            yk(this, rk, Qk, Rk, void 0 !== Ek[Ck](Rk) && Gk || Yk.DELETE, jk, !1, !0, Uk)
          }
        }
        return kk.changes.clear(), rk = this.encode(jk, kk, rk), Qk ? sr(rk.subarray(0, Rk), rk.subarray(wk, jk.offset)) : rk.subarray(wk, jk.offset)
      }
      encodeUnreliableView(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Yk = jk.offset;
        return rk = this.encodeUnreliable(jk, kk, rk, Yk), sr(rk.subarray(0, Rk), rk.subarray(Yk, jk.offset))
      }
      _emitStreamBroadcast(kk, Rk) {
        const jk = this.root.streamTrees;
        for (const rk of jk) {
          const jk = rk,
            Qk = jk[Lk],
            wk = jk[Tk];
          if (void 0 === wk) continue;
          const ck = jk._stream,
            yk = ck.broadcastDeletes,
            Uk = ck.broadcastPending,
            Ak = ck.sentBroadcast,
            Ek = yk.size > 0,
            Gk = Uk.size > 0,
            Dk = Qk.encDescriptor,
            bk = Dk.encoder,
            Bk = Dk.metadata;
          if (Ek || Gk) {
            if (kk[Rk.offset++] = 255, jR.number(kk, wk, Rk), Ek) {
              for (const jk of yk) bk(this, kk, Qk, jk, Yk.DELETE, Rk, !1, !1, Bk);
              yk.clear()
            }
            const rk = ck.maxPerTick,
              Gk = [];
            let Dk = 0;
            const Ik = [];
            for (const wk of Uk) {
              if (Dk >= rk) break;
              const Tk = jk[Ck](wk);
              void 0 !== Tk ? (bk(this, kk, Qk, wk, Yk.ADD, Rk, !1, !1, Bk), Ak.add(wk), Gk.push(Tk), Ik.push(wk), Dk++) : Ik.push(wk)
            }
            for (const kk of Ik) Uk.delete(kk);
            for (const jk of Gk) {
              const rk = jk[Lk];
              if (void 0 === rk) continue;
              const Qk = jk[Tk];
              if (void 0 === Qk) continue;
              kk[Rk.offset++] = 255, jR.number(kk, Qk, Rk);
              const wk = rk.encDescriptor,
                ck = wk.encoder,
                yk = wk.metadata;
              rk.forEachLive((jk => {
                gR.hasUnreliableAtIndex(yk, jk) || ck(this, kk, rk, jk, Yk.ADD, Rk, !1, !1, yk)
              }))
            }
          }
          for (const rk of Ak) {
            const Yk = jk[Ck](rk);
            if (void 0 === Yk) continue;
            const Qk = Yk[Lk];
            if (void 0 === Qk || !Qk.has()) continue;
            const wk = Yk[Tk];
            if (void 0 === wk) continue;
            kk[Rk.offset++] = 255, jR.number(kk, wk, Rk);
            const ck = Qk.encDescriptor,
              yk = ck.encoder,
              Uk = ck.metadata;
            Qk.forEach(((jk, rk) => {
              jk < 0 || gR.hasUnreliableAtIndex(Uk, jk) || yk(this, kk, Qk, jk, rk, Rk, !1, !1, Uk)
            }))
          }
        }
      }
      _emitStreamPriority(kk) {
        const Rk = this.root.streamTrees;
        if (0 === Rk.size) return;
        const jk = kk.id;
        for (const rk of Rk) {
          const Rk = rk,
            Qk = Rk._stream,
            wk = Qk.pendingByView.get(jk);
          if (void 0 === wk || 0 === wk.size) continue;
          const ck = Qk.priorityByView?.get(jk),
            yk = void 0 !== ck,
            Uk = Qk.priority,
            Ak = Qk.maxPerTick,
            Ek = [],
            Gk = [];
          if (yk || void 0 !== Uk) {
            const jk = [],
              rk = [];
            let Yk = 0;
            for (const Qk of wk) {
              const wk = Rk[Ck](Qk);
              if (void 0 === wk) {
                Gk.push(Qk);
                continue
              }
              const Tk = yk ? ck(wk) : Uk(kk, wk);
              if (Yk < Ak) {
                let kk = Yk++;
                for (; kk > 0 && rk[kk - 1] < Tk;) rk[kk] = rk[kk - 1], jk[kk] = jk[kk - 1], kk--;
                rk[kk] = Tk, jk[kk] = Qk
              } else if (Tk > rk[Ak - 1]) {
                let kk = Ak - 1;
                for (; kk > 0 && rk[kk - 1] < Tk;) rk[kk] = rk[kk - 1], jk[kk] = jk[kk - 1], kk--;
                rk[kk] = Tk, jk[kk] = Qk
              }
            }
            for (let kk = 0; kk < Yk; kk++) Ek.push(jk[kk])
          } else
            for (const kk of wk) {
              if (Ek.length >= Ak) break;
              Ek.push(kk)
            }
          for (const kk of Gk) wk.delete(kk);
          const Dk = Ek.length;
          let bk = Qk.sentByView.get(jk);
          void 0 === bk && (bk = new Set, Qk.sentByView.set(jk, bk));
          for (let jk = 0; jk < Dk; jk++) {
            const rk = Ek[jk],
              Qk = Rk[Ck](rk);
            if (void 0 === Qk) {
              wk.delete(rk);
              continue
            }
            kk._addImmediate(Qk);
            const ck = Qk[Lk];
            if (void 0 !== ck) {
              const Rk = Qk[Tk];
              let jk = kk.changes.get(Rk);
              void 0 === jk && (jk = new Map, kk.changes.set(Rk, jk));
              const rk = ck.metadata;
              ck.forEachLive((kk => {
                gR.hasUnreliableAtIndex(rk, kk) || jk.set(kk, Yk.ADD)
              }))
            }
            wk.delete(rk), bk.add(rk)
          }
        }
      }
      discardChanges() {
        const kk = this.root.changes;
        let Rk = kk.next;
        const jk = this.root;
        for (; Rk;) {
          const kk = Rk.next;
          Rk.changeTree.endEncode(), jk.releaseNode(Rk), Rk = kk
        }
        kk.next = void 0, kk.tail = void 0
      }
      discardUnreliableChanges() {
        const kk = this.root.unreliableChanges;
        let Rk = kk.next;
        const jk = this.root;
        for (; Rk;) {
          const kk = Rk.next;
          Rk.changeTree.endEncodeUnreliable(), jk.releaseNode(Rk), Rk = kk
        }
        kk.next = void 0, kk.tail = void 0
      }
      tryEncodeTypeId(kk, Rk, jk, rk) {
        const Yk = this.context.getTypeId(Rk),
          Qk = this.context.getTypeId(jk);
        void 0 !== Qk ? Yk !== Qk && (kk[rk.offset++] = 213, jR.number(kk, Qk, rk)) : console.warn(`@colyseus/schema WARNING: Class "${jk.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const kk = this.root;
        if (0 === kk.streamTrees.size) return !1;
        const Rk = 0 === kk.activeViews.size;
        for (const jk of kk.streamTrees)
          if (Rk ? ZR(jk) : HR(jk, kk)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Pr extends Error {
      constructor(kk) {
        super(kk), this.name = "DecodingWarning"
      }
    }
    const mr = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class hr {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(kk, Rk) {
        let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(kk, Rk), void 0 === Rk[Tk] ? (mr.value = kk, Object.defineProperty(Rk, Tk, mr)) : Rk[Tk] !== kk && (Rk[Tk] = kk), jk && (this.refCount[kk] = (this.refCount[kk] || 0) + 1), this.deletedRefs.has(kk) && this.deletedRefs.delete(kk)
      }
      removeRef(kk) {
        const Rk = this.refCount[kk];
        if (void 0 !== Rk)
          if (0 !== Rk)(this.refCount[kk] = Rk - 1) <= 0 && this.deletedRefs.add(kk);
          else try {
            const Rk = this.refs.get(kk);
            throw new Pr(`trying to remove refId '${kk}' with 0 refCount (${Rk.constructor.name}: ${JSON.stringify(Rk)})`)
          } catch (wY) {
            console.warn(wY)
          } else try {
            throw new Pr("trying to remove refId that doesn't exist: " + kk)
          } catch (wY) {
            console.warn(wY)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((kk => {
          if (this.refCount[kk] > 0) return;
          const Rk = this.refs.get(kk),
            jk = Rk.constructor[Symbol.metadata];
          if (null != jk)
            for (const rk in jk) {
              const kk = Rk[jk[rk].name];
              if ("object" === typeof kk && kk) {
                const Rk = kk[Tk];
                void 0 === Rk || this.deletedRefs.has(Rk) || this.removeRef(Rk)
              }
            } else "function" === typeof Rk[Dk] && Array.from(Rk.values()).forEach((kk => {
              const Rk = kk[Tk];
              void 0 === Rk || this.deletedRefs.has(Rk) || this.removeRef(Rk)
            }));
          this.refs.delete(kk), delete this.refCount[kk], delete this.callbacks[kk]
        })), this.deletedRefs.clear()
      }
      addCallback(kk, Rk, jk) {
        if (void 0 === kk) {
          const kk = "number" === typeof Rk ? Yk[Rk] : Rk;
          throw new Error(`Can't addCallback on '${kk}' (refId is undefined)`)
        }
        return this.callbacks[kk] || (this.callbacks[kk] = {}), this.callbacks[kk][Rk] || (this.callbacks[kk][Rk] = []), this.callbacks[kk][Rk].push(jk), () => this.removeCallback(kk, Rk, jk)
      }
      removeCallback(kk, Rk, jk) {
        const rk = this.callbacks?.[kk]?.[Rk]?.indexOf(jk);
        void 0 !== rk && -1 !== rk && or(this.callbacks[kk][Rk], rk)
      }
    }
    class gr {
      context;
      state;
      root;
      currentRefId = 0;
      gJ;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(kk, Rk) {
        this.setState(kk), this.context = Rk || new iR(kk.constructor)
      }
      setState(kk) {
        this.state = kk, this.root = new hr, this.root.addRef(0, kk)
      }
      decode(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Yk = void 0 !== this.gJ ? [] : null,
          Qk = this.root,
          wk = kk.byteLength;
        let Tk = jk.constructor[Uk];
        for (this.currentRefId = 0; Rk.offset < wk;) {
          if (kk[Rk.offset] == rk) {
            Rk.offset++, jk[dk]?.();
            const rk = dR.number(kk, Rk),
              Yk = Qk.refs.get(rk);
            Yk ? (jk = Yk, Tk = jk.constructor[Uk], this.currentRefId = rk) : (console.error(`"refId" not found: ${rk}`, {
              previousRef: jk,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(kk, Rk, wk));
            continue
          } - 1 !== Tk(this, kk, Rk, jk, Yk) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(kk, Rk, wk))
        }
        return jk[dk]?.(), null !== this.resyncVisited && function(kk, Rk) {
          kk.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : ij(kk, kk.state, new Set, Rk)
        }(this, Yk), null !== Yk && this.gJ?.(Yk), Qk.garbageCollectDeletedRefs(), Yk
      }
      decodeResync(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(kk, Rk)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(kk, Rk, jk) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Yk = {
          offset: Rk.offset
        };
        for (; Rk.offset < jk && (kk[Rk.offset] !== rk || (Yk.offset = Rk.offset + 1, !this.root.refs.has(dR.number(kk, Yk))));) Rk.offset++
      }
      getInstanceType(kk, Rk, jk) {
        let rk;
        if (213 === kk[Rk.offset]) {
          Rk.offset++;
          const jk = dR.number(kk, Rk);
          rk = this.context.get(jk)
        }
        return rk || jk
      }
      createInstanceOfType(kk) {
        return kk.initializeForDecoder()
      }
      removeChildRefs(kk, Rk) {
        const jk = "string" !== typeof kk[Dk],
          rk = kk[Tk];
        kk.forEach(((Qk, wk) => {
          Rk?.push({
            ref: kk,
            refId: rk,
            op: Yk.DELETE,
            field: wk,
            value: void 0,
            previousValue: Qk
          }), jk && this.root.removeRef(Qk[Tk])
        }))
      }
    }
    const er = pr({
        min: Gr.float64(),
        max: Gr.float64(),
        bits: Gr.uint8(),
        mode: Gr.uint8()
      }, "QuantizedDescriptor"),
      Wr = pr({
        name: Gr.string(),
        type: Gr.string(),
        referencedType: Gr.number(),
        childPrimitive: Gr.string(),
        quantized: Gr.ref(er).optional()
      }, "ReflectionField"),
      Or = pr({
        id: Gr.number(),
        extendsId: Gr.number(),
        fields: Gr.array(Wr)
      }, "ReflectionType"),
      Mr = pr({
        types: Gr.array(Or),
        rootType: Gr.number()
      }, "Reflection");

    function kY(kk) {
      const Rk = kk.root,
        jk = Rk.callbacks,
        rk = new WeakMap;
      let Qk;

      function wk(kk, jk) {
        let yk = jk.instance?.constructor[Symbol.metadata] || kk,
          Uk = jk.instance && "function" === typeof jk.instance.forEach || kk && !Fr.is(kk);
        if (yk && !Uk) {
          const kk = function(kk, Yk, wk, ck) {
            return ck && void 0 !== jk.instance[Yk] && !rk.has(Qk) && wk(jk.instance[Yk], void 0), Rk.addCallback(kk[Tk], Yk, wk)
          };
          return new Proxy({
            listen: function(Rk, Yk) {
              let wk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (jk.instance) return kk(jk.instance, Rk, Yk, wk);
              {
                let Tk = () => {};
                return jk.onInstanceAvailable(((jk, ck) => {
                  Tk = kk(jk, Rk, Yk, wk && ck && !rk.has(Qk))
                })), () => Tk()
              }
            },
            onChange: function(kk) {
              return Rk.addCallback(jk.instance[Tk], Yk.REPLACE, kk)
            },
            bindTo: function(kk, rk) {
              return rk || (rk = Object.keys(yk).map((kk => yk[kk].name))), Rk.addCallback(jk.instance[Tk], Yk.REPLACE, (() => {
                rk.forEach((Rk => kk[Rk] = jk.instance[Rk]))
              }))
            }
          }, {
            get(kk, Rk) {
              const rk = yk[yk[Rk]];
              if (rk) {
                const kk = jk.instance?.[Rk],
                  Yk = rk => {
                    const Yk = ck(jk.instance).listen(Rk, ((kk, Rk) => {
                      rk(kk, !1), Yk?.()
                    }), !1);
                    void 0 !== kk?.[Tk] && rk(kk, !0)
                  };
                return wk(rk.type, {
                  instance: void 0 !== kk?.[Tk] && kk,
                  parentInstance: jk.instance,
                  onInstanceAvailable: Yk
                })
              }
              return kk[Rk]
            },
            has: (kk, Rk) => void 0 !== yk[Rk],
            set(kk, Rk, jk) {
              throw new Error("not allowed")
            },
            deleteProperty(kk, Rk) {
              throw new Error("not allowed")
            }
          })
        } {
          const kk = function(kk, jk, wk) {
              return wk && kk.forEach(((kk, Rk) => jk(kk, Rk))), Rk.addCallback(kk[Tk], Yk.ADD, ((kk, Rk) => {
                rk.set(jk, !0), Qk = jk, jk(kk, Rk), rk.delete(jk), Qk = void 0
              }))
            },
            wk = function(kk, jk) {
              return Rk.addCallback(kk[Tk], Yk.DELETE, jk)
            },
            ck = function(kk, jk) {
              return Rk.addCallback(kk[Tk], Yk.REPLACE, jk)
            };
          return new Proxy({
            SF: function(Rk) {
              let Yk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (jk.instance) return kk(jk.instance, Rk, Yk && !rk.has(Qk));
              if (jk.onInstanceAvailable) {
                let wk = () => {};
                return jk.onInstanceAvailable(((jk, Tk) => {
                  wk = kk(jk, Rk, Yk && Tk && !rk.has(Qk))
                })), () => wk()
              }
            },
            vx: function(kk) {
              if (jk.instance) return wk(jk.instance, kk);
              if (jk.onInstanceAvailable) {
                let Rk = () => {};
                return jk.onInstanceAvailable((jk => {
                  Rk = wk(jk, kk)
                })), () => Rk()
              }
            },
            onChange: function(kk) {
              if (jk.instance) return ck(jk.instance, kk);
              if (jk.onInstanceAvailable) {
                let Rk = () => {};
                return jk.onInstanceAvailable((jk => {
                  Rk = ck(jk, kk)
                })), () => Rk()
              }
            }
          }, {
            get(kk, Rk) {
              if (!kk[Rk]) throw new Error(`Can't access '${Rk}' through callback proxy. access the instance directly.`);
              return kk[Rk]
            },
            has: (kk, Rk) => void 0 !== kk[Rk],
            set(kk, Rk, jk) {
              throw new Error("not allowed")
            },
            deleteProperty(kk, Rk) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function ck(kk) {
        return wk(void 0, {
          instance: kk
        })
      }
      return kk.gJ = function(kk) {
        const Rk = new Set;
        for (let rk = 0, Qk = kk.length; rk < Qk; rk++) {
          const Qk = kk[rk],
            wk = Qk.refId,
            ck = Qk.ref,
            yk = jk[wk];
          if (yk) {
            if ((Qk.op & Yk.DELETE) === Yk.DELETE && Fr.isSchema(Qk.previousValue)) {
              const kk = jk[Qk.previousValue[Tk]]?.[Yk.DELETE];
              for (let Rk = kk?.length - 1; Rk >= 0; Rk--) kk[Rk]()
            }
            if (Fr.isSchema(ck)) {
              if (!Rk.has(wk)) {
                const kk = yk?.[Yk.REPLACE];
                for (let Rk = kk?.length - 1; Rk >= 0; Rk--) kk[Rk]()
              }
              if (yk.hasOwnProperty(Qk.field)) {
                const kk = yk[Qk.field];
                for (let Rk = kk?.length - 1; Rk >= 0; Rk--) kk[Rk](Qk.value, Qk.previousValue)
              }
            } else {
              if ((Qk.op & Yk.DELETE) === Yk.DELETE) {
                if (void 0 !== Qk.previousValue) {
                  const kk = yk[Yk.DELETE];
                  for (let Rk = kk?.length - 1; Rk >= 0; Rk--) kk[Rk](Qk.previousValue, Qk.dynamicIndex ?? Qk.field)
                }
                if ((Qk.op & Yk.ADD) === Yk.ADD) {
                  const kk = yk[Yk.ADD];
                  for (let Rk = kk?.length - 1; Rk >= 0; Rk--) kk[Rk](Qk.value, Qk.dynamicIndex ?? Qk.field)
                }
              } else if ((Qk.op & Yk.ADD) === Yk.ADD && Qk.previousValue !== Qk.value) {
                const kk = yk[Yk.ADD];
                for (let Rk = kk?.length - 1; Rk >= 0; Rk--) kk[Rk](Qk.value, Qk.dynamicIndex ?? Qk.field)
              }
              if (Qk.value !== Qk.previousValue && (void 0 !== Qk.value || void 0 !== Qk.previousValue)) {
                const kk = yk[Yk.REPLACE];
                for (let Rk = kk?.length - 1; Rk >= 0; Rk--) kk[Rk](Qk.value, Qk.dynamicIndex ?? Qk.field)
              }
            }
            Rk.add(wk)
          }
        }
      }, ck
    }

    function RY(kk, Rk) {
      kk.gJ = Rk
    }
    Mr.encode = function(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const jk = kk.context,
        rk = new Mr,
        Yk = new ur(rk),
        Qk = jk.schemas.get(kk.state.constructor);
      Qk > 0 && (rk.rootType = Qk);
      const wk = new Set,
        Tk = {},
        ck = kk => {
          if (void 0 === kk.extendsId || wk.has(kk.extendsId)) {
            wk.add(kk.id), rk.types.push(kk);
            const Rk = Tk[kk.id];
            void 0 !== Rk && (delete Tk[kk.id], Rk.forEach((kk => ck(kk))))
          } else void 0 === Tk[kk.extendsId] && (Tk[kk.extendsId] = []), Tk[kk.extendsId].push(kk)
        };
      jk.schemas.forEach(((kk, Rk) => {
        const rk = new Or;
        rk.id = Number(kk);
        const Yk = Object.getPrototypeOf(Rk);
        Yk !== Fr && (rk.extendsId = jk.schemas.get(Yk));
        const Qk = Rk[Symbol.metadata];
        if (Qk !== Yk[Symbol.metadata]) {
          const kk = Qk[ak] ?? -1;
          for (let Rk = 0; Rk <= kk; Rk++) {
            const kk = Qk[Rk];
            if (void 0 === kk) continue;
            const Yk = kk.name;
            if (!Object.prototype.hasOwnProperty.call(Qk, Yk)) continue;
            const wk = new Wr;
            let Tk;
            if (wk.name = Yk, "string" === typeof kk.type) Tk = kk.type;
            else if (JR(kk.type)) {
              const Rk = kk.type.quantized;
              Tk = "quantized";
              const jk = new er;
              jk.min = Rk.min, jk.max = Rk.max, jk.bits = Rk.bits, jk.mode = Rk.wrap ? 1 : 0, wk.quantized = jk
            } else {
              let Rk;
              Fr.is(kk.type) ? (Tk = "ref", Rk = kk.type) : (Tk = Object.keys(kk.type)[0], "string" === typeof kk.type[Tk] ? wk.childPrimitive = kk.type[Tk] : Rk = kk.type[Tk]), wk.referencedType = Rk ? jk.getTypeId(Rk) : -1
            }
            wk.type = Tk, rk.fields.push(wk)
          }
        }
        ck(rk)
      }));
      for (const yk in Tk) Tk[yk].forEach((kk => rk.types.push(kk)));
      return Yk.encodeAll(Rk).slice(0, Rk.offset)
    }, Mr.decode = function(kk, Rk) {
      const jk = new Mr;
      new gr(jk).decode(kk, Rk);
      const rk = new iR;
      jk.types.forEach((kk => {
        const Rk = rk.get(kk.extendsId) ?? Fr,
          jk = class extends Rk {};
        iR.register(jk), rk.add(jk, kk.id)
      }), {});
      jk.types.forEach((kk => {
        const Rk = rk.get(kk.id),
          Yk = gR.initialize(Rk),
          Qk = [];
        let wk = kk;
        do {
          Qk.push(wk), wk = jk.types.find((kk => kk.id === wk.extendsId))
        } while (wk);
        let Tk = 0;
        Qk.reverse().forEach((kk => {
          ((kk, Rk, jk) => {
            Rk.fields.forEach(((Rk, Yk) => {
              const Qk = jk + Yk;
              if (void 0 !== Rk.quantized) {
                const jk = Rk.quantized;
                gR.addField(kk, Qk, Rk.name, {
                  quantized: xR({
                    min: jk.min,
                    max: jk.max,
                    bits: jk.bits,
                    mode: 1 === jk.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Rk.referencedType) {
                const jk = Rk.type,
                  Yk = rk.get(Rk.referencedType) ?? Rk.childPrimitive;
                "ref" === jk ? gR.addField(kk, Qk, Rk.name, Yk) : gR.addField(kk, Qk, Rk.name, {
                  [jk]: Yk
                })
              } else gR.addField(kk, Qk, Rk.name, Rk.type)
            }))
          })(Yk, kk, Tk), Tk += kk.fields.length
        }))
      }));
      const Yk = new(rk.get(jk.rootType || 0));
      return new gr(Yk, rk)
    }, Mr.makeEncodable = function(kk) {
      const Rk = kk[Symbol.metadata];
      if (!Rk) return kk;
      const jk = Rk[ak];
      if (void 0 === jk) return kk;
      for (let rk = 0; rk <= jk; rk++) {
        const jk = Rk[rk];
        jk && gR.defineField(kk, Rk, rk, jk.name, jk.type)
      }
      return Object.prototype.hasOwnProperty.call(kk, nk) && delete kk[nk], kk
    };
    class jY {
      SA;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(kk) {
        this.SA = kk, this.SA.gJ = this.gJ.bind(this)
      }
      get callbacks() {
        return this.SA.root.callbacks
      }
      get state() {
        return this.SA.state
      }
      addCallback(kk, Rk, jk) {
        return this.SA.root.addCallback(kk, Rk, jk)
      }
      addCallbackOrWaitCollectionAvailable(kk, Rk, jk, rk) {
        let Qk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          wk = () => {};
        const ck = () => wk(),
          yk = kk[Rk];
        if (yk && void 0 !== yk[Tk]) return Qk = Qk && !1 === this.isTriggering, jk === Yk.ADD && Qk && yk.forEach(((kk, Rk) => {
          rk(kk, Rk)
        })), this.addCallback(yk[Tk], jk, rk);
        {
          let Yk;
          return Yk = this.addCallback(kk[Tk], Rk, ((kk, Rk) => {
            null !== kk && void 0 !== kk && (Yk(), wk = this.addCallback(kk[Tk], jk, rk))
          })), wk = Yk, ck
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(kk, Rk, jk) {
        let rk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        rk = rk && !1 === this.isTriggering;
        const Yk = kk[Rk];
        return rk && null !== Yk && void 0 !== Yk && jk(Yk, void 0), this.addCallback(kk[Tk], Rk, jk)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const kk = arguments.length <= 0 ? void 0 : arguments[0],
            Rk = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(kk[Tk], Yk.REPLACE, Rk)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Yk.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Yk.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      SF() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Yk.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Yk.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      vx() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Yk.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Yk.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(kk, Rk, jk) {
        let rk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Qk = kk.constructor[Symbol.metadata];
        jk || (jk = Object.keys(Qk).filter((kk => !isNaN(Number(kk)))).map((kk => Qk[kk].name)));
        const wk = () => {
          for (const rk of jk) {
            const jk = kk[rk];
            void 0 !== jk && (Rk[rk] = jk)
          }
        };
        return rk && wk(), this.addCallback(kk[Tk], Yk.REPLACE, wk)
      }
      gJ(kk) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Rk = 0, jk = kk.length; Rk < jk; Rk++) {
          const jk = kk[Rk],
            rk = jk.refId,
            Qk = jk.ref,
            wk = this.callbacks[rk];
          if (wk) {
            if ((jk.op & Yk.DELETE) === Yk.DELETE && Fr.isSchema(jk.previousValue)) {
              const kk = jk.previousValue[Tk],
                Rk = this.callbacks[kk]?.[Yk.DELETE];
              if (Rk)
                for (let jk = Rk.length - 1; jk >= 0; jk--) try {
                  Rk[jk]()
                } catch (wY) {
                  console.error(wY)
                }
            }
            if (Fr.isSchema(Qk)) {
              if (!this.uniqueRefIds.has(rk)) {
                const kk = wk[Yk.REPLACE];
                if (kk)
                  for (let Rk = kk.length - 1; Rk >= 0; Rk--) try {
                    kk[Rk]()
                  } catch (wY) {
                    console.error(wY)
                  }
              }
              const kk = wk[jk.field];
              if (kk)
                for (let Rk = kk.length - 1; Rk >= 0; Rk--) try {
                  kk[Rk](jk.value, jk.previousValue)
                } catch (wY) {
                  console.error(wY)
                }
            } else {
              const kk = jk.dynamicIndex ?? jk.field;
              if ((jk.op & Yk.DELETE) === Yk.DELETE) {
                if (void 0 !== jk.previousValue) {
                  const Rk = wk[Yk.DELETE];
                  if (Rk)
                    for (let rk = Rk.length - 1; rk >= 0; rk--) try {
                      Rk[rk](jk.previousValue, kk)
                    } catch (wY) {
                      console.error(wY)
                    }
                }
                if ((jk.op & Yk.ADD) === Yk.ADD) {
                  const Rk = wk[Yk.ADD];
                  if (Rk)
                    for (let rk = Rk.length - 1; rk >= 0; rk--) try {
                      Rk[rk](jk.value, kk)
                    } catch (wY) {
                      console.error(wY)
                    }
                }
              } else if ((jk.op & Yk.ADD) === Yk.ADD && jk.previousValue !== jk.value) {
                const Rk = wk[Yk.ADD];
                if (Rk)
                  for (let rk = Rk.length - 1; rk >= 0; rk--) try {
                    Rk[rk](jk.value, kk)
                  } catch (wY) {
                    console.error(wY)
                  }
              }
              if (jk.value !== jk.previousValue) {
                const Rk = wk[Yk.REPLACE];
                if (Rk)
                  for (let rk = Rk.length - 1; rk >= 0; rk--) try {
                    Rk[rk](kk, jk.value)
                  } catch (wY) {
                    console.error(wY)
                  }
              }
            }
            this.uniqueRefIds.add(rk)
          }
        }
        this.isTriggering = !1
      }
    }
    const rY = {
      get(kk) {
        if (kk instanceof gr) return new jY(kk);
        if ("SA" in kk.jB) return new jY(kk.jB.SA);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(kk) {
        if (kk instanceof gr) return kY(kk);
        if ("SA" in kk.jB) return kY(kk.jB.SA);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (kk, Rk) => RY(kk, Rk)
    };
    class YY {
      _free = [];
      _factory;
      _maxSize;
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = kk, this._maxSize = Rk.maxSize ?? 1 / 0;
        const jk = Rk.preallocate ?? 0;
        for (let rk = 0; rk < jk; rk++) this._free.push(kk())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(kk) {
        Fr.reset(kk), this._free.length < this._maxSize && this._free.push(kk)
      }
      get size() {
        return this._free.length
      }
    }

    function QY(kk) {
      return new YY((() => new kk), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    qR("map", {
      constructor: Qr
    }), qR("array", {
      constructor: rr
    }), qR("set", {
      constructor: Tr
    }), qR("collection", {
      constructor: wr
    })
  },
  13127: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      __addDisposableResource: () => Jk,
      __assign: () => Qk,
      __asyncDelegator: () => Kk,
      __asyncGenerator: () => nk,
      __asyncValues: () => ak,
      __await: () => qk,
      __awaiter: () => Gk,
      __classPrivateFieldGet: () => tk,
      __classPrivateFieldIn: () => xk,
      __classPrivateFieldSet: () => Xk,
      __createBinding: () => Dk,
      __decorate: () => Tk,
      __disposeResources: () => vk,
      __esDecorate: () => yk,
      __exportStar: () => bk,
      __extends: () => Yk,
      __generator: () => Lk,
      __importDefault: () => Zk,
      __importStar: () => Hk,
      __makeTemplateObject: () => pk,
      __metadata: () => Ek,
      __param: () => ck,
      __propKey: () => Ak,
      __read: () => Ik,
      __rest: () => wk,
      __rewriteRelativeImportExtension: () => fk,
      __runInitializers: () => Uk,
      __setFunctionName: () => Ck,
      __spread: () => dk,
      __spreadArray: () => Sk,
      __spreadArrays: () => lk,
      __values: () => Bk,
      default: () => ik
    });
    var rk = function(kk, Rk) {
      return rk = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(kk, Rk) {
        kk.__proto__ = Rk
      } || function(kk, Rk) {
        for (var jk in Rk) Object.prototype.hasOwnProperty.call(Rk, jk) && (kk[jk] = Rk[jk])
      }, rk(kk, Rk)
    };

    function Yk(kk, Rk) {
      if ("function" !== typeof Rk && null !== Rk) throw new TypeError("Class extends value " + String(Rk) + " is not a constructor or null");

      function jk() {
        this.constructor = kk
      }
      rk(kk, Rk), kk.prototype = null === Rk ? Object.create(Rk) : (jk.prototype = Rk.prototype, new jk)
    }
    var Qk = function() {
      return Qk = Object.assign || function(kk) {
        for (var Rk, jk = 1, rk = arguments.length; jk < rk; jk++)
          for (var Yk in Rk = arguments[jk]) Object.prototype.hasOwnProperty.call(Rk, Yk) && (kk[Yk] = Rk[Yk]);
        return kk
      }, Qk.apply(this, arguments)
    };

    function wk(kk, Rk) {
      var jk = {};
      for (var rk in kk) Object.prototype.hasOwnProperty.call(kk, rk) && Rk.indexOf(rk) < 0 && (jk[rk] = kk[rk]);
      if (null != kk && "function" === typeof Object.getOwnPropertySymbols) {
        var Yk = 0;
        for (rk = Object.getOwnPropertySymbols(kk); Yk < rk.length; Yk++) Rk.indexOf(rk[Yk]) < 0 && Object.prototype.propertyIsEnumerable.call(kk, rk[Yk]) && (jk[rk[Yk]] = kk[rk[Yk]])
      }
      return jk
    }

    function Tk(kk, Rk, jk, rk) {
      var Yk, Qk = arguments.length,
        wk = Qk < 3 ? Rk : null === rk ? rk = Object.getOwnPropertyDescriptor(Rk, jk) : rk;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) wk = Reflect.decorate(kk, Rk, jk, rk);
      else
        for (var Tk = kk.length - 1; Tk >= 0; Tk--)(Yk = kk[Tk]) && (wk = (Qk < 3 ? Yk(wk) : Qk > 3 ? Yk(Rk, jk, wk) : Yk(Rk, jk)) || wk);
      return Qk > 3 && wk && Object.defineProperty(Rk, jk, wk), wk
    }

    function ck(kk, Rk) {
      return function(jk, rk) {
        Rk(jk, rk, kk)
      }
    }

    function yk(kk, Rk, jk, rk, Yk, Qk) {
      function wk(kk) {
        if (void 0 !== kk && "function" !== typeof kk) throw new TypeError("Function expected");
        return kk
      }
      for (var Tk, ck = rk.kind, yk = "getter" === ck ? "get" : "setter" === ck ? "set" : "value", Uk = !Rk && kk ? rk.static ? kk : kk.prototype : null, Ak = Rk || (Uk ? Object.getOwnPropertyDescriptor(Uk, rk.name) : {}), Ck = !1, Ek = jk.length - 1; Ek >= 0; Ek--) {
        var Gk = {};
        for (var Lk in rk) Gk[Lk] = "access" === Lk ? {} : rk[Lk];
        for (var Lk in rk.access) Gk.access[Lk] = rk.access[Lk];
        Gk.addInitializer = function(kk) {
          if (Ck) throw new TypeError("Cannot add initializers after decoration has completed");
          Qk.push(wk(kk || null))
        };
        var Dk = (0, jk[Ek])("accessor" === ck ? {
          get: Ak.get,
          set: Ak.set
        } : Ak[yk], Gk);
        if ("accessor" === ck) {
          if (void 0 === Dk) continue;
          if (null === Dk || "object" !== typeof Dk) throw new TypeError("Object expected");
          (Tk = wk(Dk.get)) && (Ak.get = Tk), (Tk = wk(Dk.set)) && (Ak.set = Tk), (Tk = wk(Dk.init)) && Yk.unshift(Tk)
        } else(Tk = wk(Dk)) && ("field" === ck ? Yk.unshift(Tk) : Ak[yk] = Tk)
      }
      Uk && Object.defineProperty(Uk, rk.name, Ak), Ck = !0
    }

    function Uk(kk, Rk, jk) {
      for (var rk = arguments.length > 2, Yk = 0; Yk < Rk.length; Yk++) jk = rk ? Rk[Yk].call(kk, jk) : Rk[Yk].call(kk);
      return rk ? jk : void 0
    }

    function Ak(kk) {
      return "symbol" === typeof kk ? kk : "".concat(kk)
    }

    function Ck(kk, Rk, jk) {
      return "symbol" === typeof Rk && (Rk = Rk.description ? "[".concat(Rk.description, "]") : ""), Object.defineProperty(kk, "name", {
        configurable: !0,
        value: jk ? "".concat(jk, " ", Rk) : Rk
      })
    }

    function Ek(kk, Rk) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(kk, Rk)
    }

    function Gk(kk, Rk, jk, rk) {
      return new(jk || (jk = Promise))((function(Yk, Qk) {
        function wk(kk) {
          try {
            ck(rk.next(kk))
          } catch (Rk) {
            Qk(Rk)
          }
        }

        function Tk(kk) {
          try {
            ck(rk.throw(kk))
          } catch (Rk) {
            Qk(Rk)
          }
        }

        function ck(kk) {
          var Rk;
          kk.done ? Yk(kk.value) : (Rk = kk.value, Rk instanceof jk ? Rk : new jk((function(kk) {
            kk(Rk)
          }))).then(wk, Tk)
        }
        ck((rk = rk.apply(kk, Rk || [])).next())
      }))
    }

    function Lk(kk, Rk) {
      var jk, rk, Yk, Qk = {
          label: 0,
          sent: function() {
            if (1 & Yk[0]) throw Yk[1];
            return Yk[1]
          },
          trys: [],
          ops: []
        },
        wk = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return wk.next = Tk(0), wk.throw = Tk(1), wk.return = Tk(2), "function" === typeof Symbol && (wk[Symbol.iterator] = function() {
        return this
      }), wk;

      function Tk(Tk) {
        return function(ck) {
          return function(Tk) {
            if (jk) throw new TypeError("Generator is already executing.");
            for (; wk && (wk = 0, Tk[0] && (Qk = 0)), Qk;) try {
              if (jk = 1, rk && (Yk = 2 & Tk[0] ? rk.return : Tk[0] ? rk.throw || ((Yk = rk.return) && Yk.call(rk), 0) : rk.next) && !(Yk = Yk.call(rk, Tk[1])).done) return Yk;
              switch (rk = 0, Yk && (Tk = [2 & Tk[0], Yk.value]), Tk[0]) {
                case 0:
                case 1:
                  Yk = Tk;
                  break;
                case 4:
                  return Qk.label++, {
                    value: Tk[1],
                    done: !1
                  };
                case 5:
                  Qk.label++, rk = Tk[1], Tk = [0];
                  continue;
                case 7:
                  Tk = Qk.ops.pop(), Qk.trys.pop();
                  continue;
                default:
                  if (!(Yk = (Yk = Qk.trys).length > 0 && Yk[Yk.length - 1]) && (6 === Tk[0] || 2 === Tk[0])) {
                    Qk = 0;
                    continue
                  }
                  if (3 === Tk[0] && (!Yk || Tk[1] > Yk[0] && Tk[1] < Yk[3])) {
                    Qk.label = Tk[1];
                    break
                  }
                  if (6 === Tk[0] && Qk.label < Yk[1]) {
                    Qk.label = Yk[1], Yk = Tk;
                    break
                  }
                  if (Yk && Qk.label < Yk[2]) {
                    Qk.label = Yk[2], Qk.ops.push(Tk);
                    break
                  }
                  Yk[2] && Qk.ops.pop(), Qk.trys.pop();
                  continue
              }
              Tk = Rk.call(kk, Qk)
            } catch (ck) {
              Tk = [6, ck], rk = 0
            } finally {
              jk = Yk = 0
            }
            if (5 & Tk[0]) throw Tk[1];
            return {
              value: Tk[0] ? Tk[1] : void 0,
              done: !0
            }
          }([Tk, ck])
        }
      }
    }
    var Dk = Object.create ? function(kk, Rk, jk, rk) {
      void 0 === rk && (rk = jk);
      var Yk = Object.getOwnPropertyDescriptor(Rk, jk);
      Yk && !("get" in Yk ? !Rk.__esModule : Yk.writable || Yk.configurable) || (Yk = {
        enumerable: !0,
        get: function() {
          return Rk[jk]
        }
      }), Object.defineProperty(kk, rk, Yk)
    } : function(kk, Rk, jk, rk) {
      void 0 === rk && (rk = jk), kk[rk] = Rk[jk]
    };

    function bk(kk, Rk) {
      for (var jk in kk) "default" === jk || Object.prototype.hasOwnProperty.call(Rk, jk) || Dk(Rk, kk, jk)
    }

    function Bk(kk) {
      var Rk = "function" === typeof Symbol && Symbol.iterator,
        jk = Rk && kk[Rk],
        rk = 0;
      if (jk) return jk.call(kk);
      if (kk && "number" === typeof kk.length) return {
        next: function() {
          return kk && rk >= kk.length && (kk = void 0), {
            value: kk && kk[rk++],
            done: !kk
          }
        }
      };
      throw new TypeError(Rk ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Ik(kk, Rk) {
      var jk = "function" === typeof Symbol && kk[Symbol.iterator];
      if (!jk) return kk;
      var rk, Yk, Qk = jk.call(kk),
        wk = [];
      try {
        for (;
          (void 0 === Rk || Rk-- > 0) && !(rk = Qk.next()).done;) wk.push(rk.value)
      } catch (Tk) {
        Yk = {
          error: Tk
        }
      } finally {
        try {
          rk && !rk.done && (jk = Qk.return) && jk.call(Qk)
        } finally {
          if (Yk) throw Yk.error
        }
      }
      return wk
    }

    function dk() {
      for (var kk = [], Rk = 0; Rk < arguments.length; Rk++) kk = kk.concat(Ik(arguments[Rk]));
      return kk
    }

    function lk() {
      for (var kk = 0, Rk = 0, jk = arguments.length; Rk < jk; Rk++) kk += arguments[Rk].length;
      var rk = Array(kk),
        Yk = 0;
      for (Rk = 0; Rk < jk; Rk++)
        for (var Qk = arguments[Rk], wk = 0, Tk = Qk.length; wk < Tk; wk++, Yk++) rk[Yk] = Qk[wk];
      return rk
    }

    function Sk(kk, Rk, jk) {
      if (jk || 2 === arguments.length)
        for (var rk, Yk = 0, Qk = Rk.length; Yk < Qk; Yk++) !rk && Yk in Rk || (rk || (rk = Array.prototype.slice.call(Rk, 0, Yk)), rk[Yk] = Rk[Yk]);
      return kk.concat(rk || Array.prototype.slice.call(Rk))
    }

    function qk(kk) {
      return this instanceof qk ? (this.v = kk, this) : new qk(kk)
    }

    function nk(kk, Rk, jk) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var rk, Yk = jk.apply(kk, Rk || []),
        Qk = [];
      return rk = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), wk("next"), wk("throw"), wk("return", (function(kk) {
        return function(Rk) {
          return Promise.resolve(Rk).then(kk, yk)
        }
      })), rk[Symbol.asyncIterator] = function() {
        return this
      }, rk;

      function wk(kk, Rk) {
        Yk[kk] && (rk[kk] = function(Rk) {
          return new Promise((function(jk, rk) {
            Qk.push([kk, Rk, jk, rk]) > 1 || Tk(kk, Rk)
          }))
        }, Rk && (rk[kk] = Rk(rk[kk])))
      }

      function Tk(kk, Rk) {
        try {
          (jk = Yk[kk](Rk)).value instanceof qk ? Promise.resolve(jk.value.v).then(ck, yk) : Uk(Qk[0][2], jk)
        } catch (rk) {
          Uk(Qk[0][3], rk)
        }
        var jk
      }

      function ck(kk) {
        Tk("next", kk)
      }

      function yk(kk) {
        Tk("throw", kk)
      }

      function Uk(kk, Rk) {
        kk(Rk), Qk.shift(), Qk.length && Tk(Qk[0][0], Qk[0][1])
      }
    }

    function Kk(kk) {
      var Rk, jk;
      return Rk = {}, rk("next"), rk("throw", (function(kk) {
        throw kk
      })), rk("return"), Rk[Symbol.iterator] = function() {
        return this
      }, Rk;

      function rk(rk, Yk) {
        Rk[rk] = kk[rk] ? function(Rk) {
          return (jk = !jk) ? {
            value: qk(kk[rk](Rk)),
            done: !1
          } : Yk ? Yk(Rk) : Rk
        } : Yk
      }
    }

    function ak(kk) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Rk, jk = kk[Symbol.asyncIterator];
      return jk ? jk.call(kk) : (kk = Bk(kk), Rk = {}, rk("next"), rk("throw"), rk("return"), Rk[Symbol.asyncIterator] = function() {
        return this
      }, Rk);

      function rk(jk) {
        Rk[jk] = kk[jk] && function(Rk) {
          return new Promise((function(rk, Yk) {
            (function(kk, Rk, jk, rk) {
              Promise.resolve(rk).then((function(Rk) {
                kk({
                  value: Rk,
                  done: jk
                })
              }), Rk)
            })(rk, Yk, (Rk = kk[jk](Rk)).done, Rk.value)
          }))
        }
      }
    }

    function pk(kk, Rk) {
      return Object.defineProperty ? Object.defineProperty(kk, "raw", {
        value: Rk
      }) : kk.raw = Rk, kk
    }
    var zk = Object.create ? function(kk, Rk) {
        Object.defineProperty(kk, "default", {
          enumerable: !0,
          value: Rk
        })
      } : function(kk, Rk) {
        kk.default = Rk
      },
      Fk = function(kk) {
        return Fk = Object.getOwnPropertyNames || function(kk) {
          var Rk = [];
          for (var jk in kk) Object.prototype.hasOwnProperty.call(kk, jk) && (Rk[Rk.length] = jk);
          return Rk
        }, Fk(kk)
      };

    function Hk(kk) {
      if (kk && kk.__esModule) return kk;
      var Rk = {};
      if (null != kk)
        for (var jk = Fk(kk), rk = 0; rk < jk.length; rk++) "default" !== jk[rk] && Dk(Rk, kk, jk[rk]);
      return zk(Rk, kk), Rk
    }

    function Zk(kk) {
      return kk && kk.__esModule ? kk : {
        default: kk
      }
    }

    function tk(kk, Rk, jk, rk) {
      if ("a" === jk && !rk) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Rk ? kk !== Rk || !rk : !Rk.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === jk ? rk : "a" === jk ? rk.call(kk) : rk ? rk.value : Rk.get(kk)
    }

    function Xk(kk, Rk, jk, rk, Yk) {
      if ("m" === rk) throw new TypeError("Private method is not writable");
      if ("a" === rk && !Yk) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Rk ? kk !== Rk || !Yk : !Rk.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === rk ? Yk.call(kk, jk) : Yk ? Yk.value = jk : Rk.set(kk, jk), jk
    }

    function xk(kk, Rk) {
      if (null === Rk || "object" !== typeof Rk && "function" !== typeof Rk) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof kk ? Rk === kk : kk.has(Rk)
    }

    function Jk(kk, Rk, jk) {
      if (null !== Rk && void 0 !== Rk) {
        if ("object" !== typeof Rk && "function" !== typeof Rk) throw new TypeError("Object expected.");
        var rk, Yk;
        if (jk) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          rk = Rk[Symbol.asyncDispose]
        }
        if (void 0 === rk) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          rk = Rk[Symbol.dispose], jk && (Yk = rk)
        }
        if ("function" !== typeof rk) throw new TypeError("Object not disposable.");
        Yk && (rk = function() {
          try {
            Yk.call(this)
          } catch (kk) {
            return Promise.reject(kk)
          }
        }), kk.stack.push({
          value: Rk,
          dispose: rk,
          async: jk
        })
      } else jk && kk.stack.push({
        async: !0
      });
      return Rk
    }
    var Nk = "function" === typeof SuppressedError ? SuppressedError : function(kk, Rk, jk) {
      var rk = new Error(jk);
      return rk.name = "SuppressedError", rk.error = kk, rk.suppressed = Rk, rk
    };

    function vk(kk) {
      function Rk(Rk) {
        kk.error = kk.hasError ? new Nk(Rk, kk.error, "An error was suppressed during disposal.") : Rk, kk.hasError = !0
      }
      var jk, rk = 0;
      return function Yk() {
        for (; jk = kk.stack.pop();) try {
          if (!jk.async && 1 === rk) return rk = 0, kk.stack.push(jk), Promise.resolve().then(Yk);
          if (jk.dispose) {
            var Qk = jk.dispose.call(jk.value);
            if (jk.async) return rk |= 2, Promise.resolve(Qk).then(Yk, (function(kk) {
              return Rk(kk), Yk()
            }))
          } else rk |= 1
        } catch (wk) {
          Rk(wk)
        }
        if (1 === rk) return kk.hasError ? Promise.reject(kk.error) : Promise.resolve();
        if (kk.hasError) throw kk.error
      }()
    }

    function fk(kk, Rk) {
      return "string" === typeof kk && /^\.\.?\//.test(kk) ? kk.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(kk, jk, rk, Yk, Qk) {
        return jk ? Rk ? ".jsx" : ".js" : !rk || Yk && Qk ? rk + Yk + "." + Qk.toLowerCase() + "js" : kk
      })) : kk
    }
    const ik = {
      __extends: Yk,
      __assign: Qk,
      __rest: wk,
      __decorate: Tk,
      __param: ck,
      __esDecorate: yk,
      __runInitializers: Uk,
      __propKey: Ak,
      __setFunctionName: Ck,
      __metadata: Ek,
      __awaiter: Gk,
      __generator: Lk,
      __createBinding: Dk,
      __exportStar: bk,
      __values: Bk,
      __read: Ik,
      __spread: dk,
      __spreadArrays: lk,
      __spreadArray: Sk,
      __await: qk,
      __asyncGenerator: nk,
      __asyncDelegator: Kk,
      __asyncValues: ak,
      __makeTemplateObject: pk,
      __importStar: Hk,
      __importDefault: Zk,
      __classPrivateFieldGet: tk,
      __classPrivateFieldSet: Xk,
      __classPrivateFieldIn: xk,
      __addDisposableResource: Jk,
      __disposeResources: vk,
      __rewriteRelativeImportExtension: fk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);