export const id = 263;
export const ids = [263];
export const modules = {
  14251: (kk, ek) => {
    ek.discordURLBuilder = function(kk) {
      var ek;
      const Ck = (null === (ek = null === window || void 0 === window ? void 0 : window.location) || void 0 === ek ? void 0 : ek.hostname) || "localhost",
        Xk = kk.hostname.split("."),
        Sk = !kk.hostname.includes("trycloudflare.com") && !kk.hostname.includes("discordsays.com") && Xk.length > 2 ? `/${Xk[0]}` : "";
      return kk.pathname.startsWith("/.proxy") ? `${kk.protocol}//${Ck}${Sk}${kk.pathname}${kk.search}` : `${kk.protocol}//${Ck}/.proxy/colyseus${Sk}${kk.pathname}${kk.search}`
    }
  },
  14235: (kk, ek, Ck) => {
    var Xk, Sk, Tk, wk, ik = Ck(14156),
      Gk = Ck(14242),
      Vk = Ck(14206);
    Xk = new WeakMap, Sk = new WeakMap, Tk = new WeakMap, wk = new WeakMap, ek.Auth = class {
      constructor(kk) {
        this.http = kk, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Xk.set(this, !1), Sk.set(this, void 0), Tk.set(this, void 0), wk.set(this, Vk.createNanoEvents()), Gk.getItem(this.settings.key, (kk => this.token = kk))
      }
      set token(kk) {
        this.http.authToken = kk
      }
      get token() {
        return this.http.authToken
      }
      onChange(kk) {
        const ek = ik.__classPrivateFieldGet(this, wk, "f").on("change", kk);
        return ik.__classPrivateFieldGet(this, Xk, "f") || ik.__classPrivateFieldSet(this, Sk, new Promise(((kk, ek) => {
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
        })), "f"), ik.__classPrivateFieldSet(this, Xk, !0, "f"), ek
      }
      getUserData() {
        return ik.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(kk, ek, Ck) {
        return ik.__awaiter(this, void 0, void 0, (function*() {
          const Xk = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: kk,
              password: ek,
              options: Ck
            }
          })).data;
          return this.emitChange(Xk), Xk
        }))
      }
      signInWithEmailAndPassword(kk, ek) {
        return ik.__awaiter(this, void 0, void 0, (function*() {
          const Ck = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: kk,
              password: ek
            }
          })).data;
          return this.emitChange(Ck), Ck
        }))
      }
      signInAnonymously(kk) {
        return ik.__awaiter(this, void 0, void 0, (function*() {
          const ek = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: kk
            }
          })).data;
          return this.emitChange(ek), ek
        }))
      }
      sendPasswordResetEmail(kk) {
        return ik.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: kk
            }
          })).data
        }))
      }
      signInWithProvider(kk) {
        return ik.__awaiter(this, arguments, void 0, (function*(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Ck, Xk) => {
            const Sk = ek.width || 480,
              wk = ek.height || 768,
              Gk = this.token ? `?token=${this.token}` : "",
              Vk = `Login with ${kk[0].toUpperCase()+kk.substring(1)}`,
              Yk = this.http.client.getHttpEndpoint(`${ek.prefix||`${this.settings.path}/provider`}/${kk}${Gk}`),
              dk = screen.width / 2 - Sk / 2,
              uk = screen.height / 2 - wk / 2;
            ik.__classPrivateFieldSet(this, Tk, window.open(Yk, Vk, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Sk + ", height=" + wk + ", top=" + uk + ", left=" + dk), "f");
            const Kk = kk => {
                void 0 === kk.data.user && void 0 === kk.data.token || (clearInterval(Qk), ik.__classPrivateFieldGet(this, Tk, "f").close(), ik.__classPrivateFieldSet(this, Tk, void 0, "f"), window.removeEventListener("message", Kk), void 0 !== kk.data.error ? Xk(kk.data.error) : (Ck(kk.data), this.emitChange(kk.data)))
              },
              Qk = setInterval((() => {
                ik.__classPrivateFieldGet(this, Tk, "f") && !ik.__classPrivateFieldGet(this, Tk, "f").closed || (ik.__classPrivateFieldSet(this, Tk, void 0, "f"), Xk("ik"), window.removeEventListener("message", Kk))
              }), 200);
            window.addEventListener("message", Kk)
          }))
        }))
      }
      signOut() {
        return ik.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(kk) {
        void 0 !== kk.token && (this.token = kk.token, null === kk.token ? Gk.removeItem(this.settings.key) : Gk.setItem(this.settings.key, kk.token)), ik.__classPrivateFieldGet(this, wk, "f").emit("change", kk)
      }
    }
  },
  14150: (kk, ek, Ck) => {
    var Xk, Sk = Ck(14156),
      Tk = Ck(14161),
      wk = Ck(14166),
      ik = Ck(14224),
      Gk = Ck(14235),
      Vk = Ck(14251);
    class Yk extends Error {
      constructor(kk, ek) {
        super(kk), this.code = ek, this.name = "MatchMakeError", Object.setPrototypeOf(this, Yk.prototype)
      }
    }
    const dk = "undefined" !== typeof window && "undefined" !== typeof(null === (Xk = null === window || void 0 === window ? void 0 : window.location) || void 0 === Xk ? void 0 : Xk.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class uk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dk,
          ek = arguments.length > 1 ? arguments[1] : void 0;
        var Ck, Xk;
        if ("string" === typeof kk) {
          const ek = kk.startsWith("/") ? new URL(kk, dk) : new URL(kk),
            Ck = "https:" === ek.protocol || "wss:" === ek.protocol,
            Xk = Number(ek.port || (Ck ? 443 : 80));
          this.settings = {
            hostname: ek.hostname,
            pathname: ek.pathname,
            port: Xk,
            secure: Ck,
            searchParams: ek.searchParams.toString() || void 0
          }
        } else void 0 === kk.port && (kk.port = kk.secure ? 443 : 80), void 0 === kk.pathname && (kk.pathname = ""), this.settings = kk;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new ik.HTTP(this, (null === ek || void 0 === ek ? void 0 : ek.headers) || {}), this.auth = new Gk.Auth(this.http), this.urlBuilder = null === ek || void 0 === ek ? void 0 : ek.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Xk = null === (Ck = null === window || void 0 === window ? void 0 : window.location) || void 0 === Ck ? void 0 : Ck.hostname) || void 0 === Xk ? void 0 : Xk.includes("discordsays.com")) && (this.urlBuilder = Vk.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(kk) {
        return Sk.__awaiter(this, arguments, void 0, (function*(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", kk, ek, Ck)
        }))
      }
      create(kk) {
        return Sk.__awaiter(this, arguments, void 0, (function*(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", kk, ek, Ck)
        }))
      }
      join(kk) {
        return Sk.__awaiter(this, arguments, void 0, (function*(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", kk, ek, Ck)
        }))
      }
      joinById(kk) {
        return Sk.__awaiter(this, arguments, void 0, (function*(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", kk, ek, Ck)
        }))
      }
      reconnect(kk, ek) {
        return Sk.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof kk && "string" === typeof ek) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Ck, Xk] = kk.split(":");
          if (!Ck || !Xk) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Ck, {
            reconnectionToken: Xk
          }, ek)
        }))
      }
      consumeSeatReservation(kk, ek, Ck) {
        return Sk.__awaiter(this, void 0, void 0, (function*() {
          const Xk = this.createRoom(kk.room.name, ek);
          Xk.roomId = kk.room.roomId, Xk.sessionId = kk.sessionId;
          const wk = {
            sessionId: Xk.sessionId
          };
          kk.reconnectionToken && (wk.reconnectionToken = kk.reconnectionToken);
          const ik = Ck || Xk;
          return Xk.connect(this.buildEndpoint(kk.room, wk, kk.protocol), kk.devMode && (() => Sk.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Xk.roomId}'...`);
            let Ck = 0;
            const Tk = () => Sk.__awaiter(this, void 0, void 0, (function*() {
              Ck++;
              try {
                yield this.consumeSeatReservation(kk, ek, ik), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Xk.roomId}'`)
              } catch (Sk) {
                Ck < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Ck} out of 8)`), setTimeout(Tk, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Tk, 2e3)
          }))), ik, kk, this.http.headers), new Promise(((kk, ek) => {
            const Ck = (kk, Ck) => ek(new Tk.ServerError(kk, Ck));
            ik.onError.once(Ck), ik.onJoin.once((() => {
              ik.onError.remove(Ck), setTimeout((() => {
                try {
                  const kk = [26, 227, 67, 174, 16, 198, 245, 111, 2, 100, 93, 62, 150, 43, 17, 103, 102, 104, 164, 26];
                  kk && ik.Bp(128, new Uint8Array(kk))
                } catch {}
              }), 3e3), kk(ik)
            }))
          }))
        }))
      }
      createMatchMakeRequest(kk, ek) {
        return Sk.__awaiter(this, arguments, void 0, (function*(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Xk = arguments.length > 3 ? arguments[3] : void 0,
            Sk = arguments.length > 4 ? arguments[4] : void 0;
          const Tk = (yield this.http.post(`matchmake/${kk}/${ek}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Ck)
          })).data;
          if (Tk.error) throw new Yk(Tk.error, Tk.code);
          return "reconnect" === kk && (Tk.reconnectionToken = Ck.reconnectionToken), yield this.consumeSeatReservation(Tk, Xk, Sk)
        }))
      }
      createRoom(kk, ek) {
        return new wk.lK(kk, ek)
      }
      buildEndpoint(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Xk = this.settings.searchParams || "";
        this.http.authToken && (ek._authToken = this.http.authToken);
        for (const wk in ek) ek.hasOwnProperty(wk) && (Xk += (Xk ? "&" : "") + `${wk}=${ek[wk]}`);
        "h3" === Ck && (Ck = "http");
        let Sk = this.settings.secure ? `${Ck}s://` : `${Ck}://`;
        kk.publicAddress ? Sk += `${kk.publicAddress}` : Sk += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Tk = `${Sk}/${kk.processId}/${kk.roomId}?${Xk}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Tk)) : Tk
      }
      getHttpEndpoint() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const ek = kk.startsWith("/") ? kk : `/${kk}`;
        let Ck = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${ek}`;
        return this.settings.searchParams && (Ck += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Ck)) : Ck
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    uk.VERSION = "0.16.22", ek.Client = uk, ek.MatchMakeError = Yk
  },
  14168: (kk, ek, Ck) => {
    var Xk = Ck(14176),
      Sk = Ck(14181);
    ek.Connection = class {
      constructor(kk) {
        if (this.events = {}, "h3" === kk) this.transport = new Xk.H3TransportTransport(this.events);
        else this.transport = new Sk.WebSocketTransport(this.events)
      }
      connect(kk, ek) {
        this.transport.connect.call(this.transport, kk, ek)
      }
      send(kk) {
        this.transport.send(kk)
      }
      sendUnreliable(kk) {
        this.transport.sendUnreliable(kk)
      }
      close(kk, ek) {
        this.transport.close(kk, ek)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14224: (kk, ek, Ck) => {
    var Xk = Ck(14161);

    function Sk(kk) {
      var ek = Object.create(null);
      return kk && Object.keys(kk).forEach((function(Ck) {
        if ("default" !== Ck) {
          var Xk = Object.getOwnPropertyDescriptor(kk, Ck);
          Object.defineProperty(ek, Ck, Xk.get ? Xk : {
            enumerable: !0,
            get: function() {
              return kk[Ck]
            }
          })
        }
      })), ek.default = kk, Object.freeze(ek)
    }
    var Tk = Sk(Ck(14228));
    ek.HTTP = class {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = kk, this.headers = ek
      }
      get(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", kk, ek)
      }
      post(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", kk, ek)
      }
      del(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", kk, ek)
      }
      put(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", kk, ek)
      }
      request(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Tk[kk](this.client.getHttpEndpoint(ek), this.getOptions(Ck)).catch((kk => {
          var ek;
          if (kk.aborted) throw new Xk.AbortError("Request aborted");
          const Ck = kk.statusCode,
            Sk = (null === (ek = kk.data) || void 0 === ek ? void 0 : ek.error) || kk.statusMessage || kk.message;
          if (!Ck && !Sk) throw kk;
          throw new Xk.ServerError(Ck, Sk)
        }))
      }
      getOptions(kk) {
        return kk.headers = Object.assign({}, this.headers, kk.headers), this.authToken && (kk.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (kk.withCredentials = !0), kk
      }
    }
  },
  14192: (kk, ek) => {
    var Ck, Xk;
    ek.Protocol = void 0, (Ck = ek.Protocol || (ek.Protocol = {}))[Ck.HANDSHAKE = 9] = "HANDSHAKE", Ck[Ck.JOIN_ROOM = 10] = "JOIN_ROOM", Ck[Ck.ERROR = 11] = "ERROR", Ck[Ck.LEAVE_ROOM = 12] = "LEAVE_ROOM", Ck[Ck.ROOM_DATA = 13] = "ROOM_DATA", Ck[Ck.ROOM_STATE = 14] = "ROOM_STATE", Ck[Ck.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Ck[Ck.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Ck[Ck.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", ek.ErrorCode = void 0, (Xk = ek.ErrorCode || (ek.ErrorCode = {}))[Xk.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Xk[Xk.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Xk[Xk.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Xk[Xk.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Xk[Xk.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Xk[Xk.AUTH_FAILED = 4215] = "AUTH_FAILED", Xk[Xk.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  14166: (kk, ek, Ck) => {
    var Xk = Ck(14168),
      Sk = Ck(14192),
      Tk = Ck(14198),
      wk = Ck(14206),
      ik = Ck(14208),
      Gk = Ck(14178),
      Vk = Ck(14215),
      Yk = Ck(14161),
      dk = Ck(14222);
    class uk {
      constructor(kk, ek) {
        this.onStateChange = ik.createSignal(), this.onError = ik.createSignal(), this.aU = ik.createSignal(), this.onJoin = ik.createSignal(), this.hasJoined = !1, this.onMessageHandlers = wk.createNanoEvents(), this.roomId = null, this.name = kk, this.packr = new dk.Packr, this.packr.encode(void 0), ek && (this.KJ = new(Tk.getSerializer("schema")), this.rootSchema = ek, this.KJ.state = new ek), this.onError(((kk, ek) => {
          var Ck;
          return null === (Ck = console.warn) || void 0 === Ck ? void 0 : Ck.call(console, `colyseus.js - onError => (${kk}) ${ek}`)
        })), this.aU((() => this.zd()))
      }
      connect(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Sk = arguments.length > 3 ? arguments[3] : void 0,
          Tk = arguments.length > 4 ? arguments[4] : void 0;
        const wk = new Xk.Connection(Sk.protocol);
        if (Ck.connection = wk, wk.events.onmessage = uk.prototype.onMessageCallback.bind(Ck), wk.events.onclose = function(kk) {
            var Xk;
            if (!Ck.hasJoined) return null === (Xk = console.warn) || void 0 === Xk || Xk.call(console, `Room connection was closed unexpectedly (${kk.code}): ${kk.reason}`), void Ck.onError.invoke(kk.code, kk.reason);
            kk.code === Yk.CloseCode.DEVMODE_RESTART && ek ? ek() : (Ck.aU.invoke(kk.code, kk.reason), Ck.destroy())
          }, wk.events.onerror = function(kk) {
            var ek;
            null === (ek = console.warn) || void 0 === ek || ek.call(console, `Room, onError (${kk.code}): ${kk.reason}`), Ck.onError.invoke(kk.code, kk.reason)
          }, "h3" === Sk.protocol) {
          const ek = new URL(kk);
          wk.connect(ek.origin, Sk)
        } else wk.connect(kk, Tk)
      }
      leave() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((ek => {
          this.aU((kk => ek(kk))), this.connection ? kk ? (this.packr.buffer[0] = Sk.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.aU.invoke(Yk.CloseCode.CONSENTED)
        }))
      }
      jd(kk, ek) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(kk), ek)
      }
      send(kk, ek) {
        const Ck = {
          offset: 1
        };
        this.packr.buffer[0] = Sk.Protocol.ROOM_DATA, "string" === typeof kk ? Gk.encode.string(this.packr.buffer, kk, Ck) : Gk.encode.number(this.packr.buffer, kk, Ck), this.packr.position = 0;
        const Xk = void 0 !== ek ? this.packr.pack(ek, 2048 + Ck.offset) : this.packr.buffer.subarray(0, Ck.offset);
        this.connection.send(Xk)
      }
      sendUnreliable(kk, ek) {
        const Ck = {
          offset: 1
        };
        this.packr.buffer[0] = Sk.Protocol.ROOM_DATA, "string" === typeof kk ? Gk.encode.string(this.packr.buffer, kk, Ck) : Gk.encode.number(this.packr.buffer, kk, Ck), this.packr.position = 0;
        const Xk = void 0 !== ek ? this.packr.pack(ek, 2048 + Ck.offset) : this.packr.buffer.subarray(0, Ck.offset);
        this.connection.sendUnreliable(Xk)
      }
      Bp(kk, ek) {
        const Ck = {
          offset: 1
        };
        if (this.packr.buffer[0] = Sk.Protocol.ROOM_DATA_BYTES, "string" === typeof kk ? Gk.encode.string(this.packr.buffer, kk, Ck) : Gk.encode.number(this.packr.buffer, kk, Ck), ek.byteLength + Ck.offset > this.packr.buffer.byteLength) {
          const kk = new Uint8Array(Ck.offset + ek.byteLength);
          kk.set(this.packr.buffer), this.packr.useBuffer(kk)
        }
        this.packr.buffer.set(ek, Ck.offset), this.connection.send(this.packr.buffer.subarray(0, Ck.offset + ek.byteLength))
      }
      get state() {
        return this.KJ.getState()
      }
      zd() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.aU.clear(), this.onMessageHandlers.events = {}, this.KJ instanceof Vk.uE && (this.KJ.Vd.root.callbacks = {})
      }
      onMessageCallback(kk) {
        const ek = new Uint8Array(kk.data),
          Ck = {
            offset: 1
          },
          Xk = ek[0];
        if (Xk === Sk.Protocol.JOIN_ROOM) {
          const kk = Gk.decode.utf8Read(ek, Ck, ek[Ck.offset++]);
          if (this.serializerId = Gk.decode.utf8Read(ek, Ck, ek[Ck.offset++]), !this.KJ) {
            const kk = Tk.getSerializer(this.serializerId);
            this.KJ = new kk
          }
          ek.byteLength > Ck.offset && this.KJ.handshake && this.KJ.handshake(ek, Ck), this.reconnectionToken = `${this.roomId}:${kk}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Sk.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Xk === Sk.Protocol.ERROR) {
          const kk = Gk.decode.number(ek, Ck),
            Xk = Gk.decode.string(ek, Ck);
          this.onError.invoke(kk, Xk)
        } else if (Xk === Sk.Protocol.LEAVE_ROOM) this.leave();
        else if (Xk === Sk.Protocol.ROOM_STATE) this.KJ.setState(ek, Ck), this.onStateChange.invoke(this.KJ.getState());
        else if (Xk === Sk.Protocol.ROOM_STATE_PATCH) this.KJ.patch(ek, Ck), this.onStateChange.invoke(this.KJ.getState());
        else if (Xk === Sk.Protocol.ROOM_DATA) {
          const kk = Gk.decode.stringCheck(ek, Ck) ? Gk.decode.string(ek, Ck) : Gk.decode.number(ek, Ck),
            Xk = ek.byteLength > Ck.offset ? dk.unpack(ek, {
              start: Ck.offset
            }) : void 0;
          this.dispatchMessage(kk, Xk)
        } else if (Xk === Sk.Protocol.ROOM_DATA_BYTES) {
          const kk = Gk.decode.stringCheck(ek, Ck) ? Gk.decode.string(ek, Ck) : Gk.decode.number(ek, Ck);
          this.dispatchMessage(kk, ek.subarray(Ck.offset))
        }
      }
      dispatchMessage(kk, ek) {
        var Ck;
        const Xk = this.getMessageHandlerKey(kk);
        this.onMessageHandlers.events[Xk] ? this.onMessageHandlers.emit(Xk, ek) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", kk, ek) : null === (Ck = console.warn) || void 0 === Ck || Ck.call(console, `colyseus.js: onMessage() not registered for type '${kk}'.`)
      }
      destroy() {
        this.KJ && this.KJ.teardown()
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
    ek.lK = uk
  },
  14242: (kk, ek, Ck) => {
    var Xk = Ck(14156);
    let Sk;

    function Tk() {
      if (!Sk) try {
        Sk = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (kk) {}
      return Sk || "undefined" === typeof globalThis.indexedDB || (Sk = new wk), Sk || (Sk = {
        cache: {},
        setItem: function(kk, ek) {
          this.cache[kk] = ek
        },
        getItem: function(kk) {
          this.cache[kk]
        },
        removeItem: function(kk) {
          delete this.cache[kk]
        }
      }), Sk
    }
    class wk {
      constructor() {
        this.dbPromise = new Promise((kk => {
          const ek = indexedDB.open("_colyseus_storage", 1);
          ek.onupgradeneeded = () => ek.result.createObjectStore("store"), ek.onsuccess = () => kk(ek.result)
        }))
      }
      tx(kk, ek) {
        return Xk.__awaiter(this, void 0, void 0, (function*() {
          const Ck = (yield this.dbPromise).transaction("store", kk).objectStore("store");
          return ek(Ck)
        }))
      }
      setItem(kk, ek) {
        return this.tx("readwrite", (Ck => Ck.put(ek, kk))).then()
      }
      getItem(kk) {
        return Xk.__awaiter(this, void 0, void 0, (function*() {
          const ek = yield this.tx("readonly", (ek => ek.get(kk)));
          return new Promise((kk => {
            ek.onsuccess = () => kk(ek.result)
          }))
        }))
      }
      removeItem(kk) {
        return this.tx("readwrite", (ek => ek.delete(kk))).then()
      }
    }
    ek.getItem = function(kk, ek) {
      const Ck = Tk().getItem(kk);
      "undefined" !== typeof Promise && Ck instanceof Promise ? Ck.then((kk => ek(kk))) : ek(Ck)
    }, ek.removeItem = function(kk) {
      Tk().removeItem(kk)
    }, ek.setItem = function(kk, ek) {
      Tk().setItem(kk, ek)
    }
  },
  14206: (kk, ek) => {
    ek.createNanoEvents = () => ({
      emit(kk) {
        let ek = this.events[kk] || [];
        for (var Ck = arguments.length, Xk = new Array(Ck > 1 ? Ck - 1 : 0), Sk = 1; Sk < Ck; Sk++) Xk[Sk - 1] = arguments[Sk];
        for (let Tk = 0, wk = ek.length; Tk < wk; Tk++) ek[Tk](...Xk)
      },
      events: {},
      on(kk, ek) {
        var Ck;
        return (null === (Ck = this.events[kk]) || void 0 === Ck ? void 0 : Ck.push(ek)) || (this.events[kk] = [ek]), () => {
          var Ck;
          this.events[kk] = null === (Ck = this.events[kk]) || void 0 === Ck ? void 0 : Ck.filter((kk => ek !== kk))
        }
      }
    })
  },
  14208: (kk, ek) => {
    class Ck {
      constructor() {
        this.handlers = []
      }
      register(kk) {
        return this.handlers.push(kk), this
      }
      invoke() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        this.handlers.forEach((kk => kk.apply(this, ek)))
      }
      invokeAsync() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        return Promise.all(this.handlers.map((kk => kk.apply(this, ek))))
      }
      remove(kk) {
        const ek = this.handlers.indexOf(kk);
        this.handlers[ek] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    ek.EventEmitter = Ck, ek.createSignal = function() {
      const kk = new Ck;

      function ek(ek) {
        return kk.register(ek, null === this)
      }
      return ek.once = ek => {
        const Ck = function() {
          for (var Xk = arguments.length, Sk = new Array(Xk), Tk = 0; Tk < Xk; Tk++) Sk[Tk] = arguments[Tk];
          ek.apply(this, Sk), kk.remove(Ck)
        };
        kk.register(Ck)
      }, ek.remove = ek => kk.remove(ek), ek.invoke = function() {
        return kk.invoke(...arguments)
      }, ek.invokeAsync = function() {
        return kk.invokeAsync(...arguments)
      }, ek.clear = () => kk.clear(), ek
    }
  },
  14161: (kk, ek) => {
    var Ck;
    ek.CloseCode = void 0, (Ck = ek.CloseCode || (ek.CloseCode = {}))[Ck.CONSENTED = 4e3] = "CONSENTED", Ck[Ck.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Xk extends Error {
      constructor(kk, ek) {
        super(ek), this.name = "ServerError", this.code = kk
      }
    }
    class Sk extends Error {
      constructor(kk) {
        super(kk), this.name = "AbortError"
      }
    }
    ek.AbortError = Sk, ek.ServerError = Xk
  },
  14138: (kk, ek, Ck) => {
    Ck(14141);
    var Xk = Ck(14150),
      Sk = Ck(14192),
      Tk = Ck(14166),
      wk = Ck(14235),
      ik = Ck(14161),
      Gk = Ck(14215),
      Vk = Ck(14257),
      Yk = Ck(14198);
    Yk.registerSerializer("schema", Gk.uE), Yk.registerSerializer("none", Vk.NoneSerializer), ek.Client = Xk.Client, ek.MatchMakeError = Xk.MatchMakeError, Object.defineProperty(ek, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Sk.ErrorCode
      }
    }), Object.defineProperty(ek, "Protocol", {
      enumerable: !0,
      get: function() {
        return Sk.Protocol
      }
    }), ek.lK = Tk.lK, ek.Auth = wk.Auth, ek.ServerError = ik.ServerError, ek.uE = Gk.uE, ek.getStateCallbacks = Gk.getStateCallbacks, ek.registerSerializer = Yk.registerSerializer
  },
  14141: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = kk => null !== kk && "object" === typeof kk && kk.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14257: (kk, ek) => {
    ek.NoneSerializer = class {
      setState(kk) {}
      getState() {
        return null
      }
      patch(kk) {}
      teardown() {}
      handshake(kk) {}
    }
  },
  14215: (kk, ek, Ck) => {
    var Xk = Ck(14178);
    ek.uE = class {
      setState(kk, ek) {
        this.Vd.decode(kk, ek)
      }
      getState() {
        return this.state
      }
      patch(kk, ek) {
        return this.Vd.decode(kk, ek)
      }
      teardown() {
        this.Vd.root.clearRefs()
      }
      handshake(kk, ek) {
        this.state ? (Xk.Reflection.decode(kk, ek), this.Vd = new Xk.Decoder(this.state)) : (this.Vd = Xk.Reflection.decode(kk, ek), this.state = this.Vd.state)
      }
    }, ek.getStateCallbacks = function(kk) {
      try {
        return Xk.getDecoderStateCallbacks(kk.KJ.Vd)
      } catch (ek) {
        return
      }
    }
  },
  14198: (kk, ek) => {
    const Ck = {};
    ek.getSerializer = function(kk) {
      const ek = Ck[kk];
      if (!ek) throw new Error("missing serializer: " + kk);
      return ek
    }, ek.registerSerializer = function(kk, ek) {
      Ck[kk] = ek
    }
  },
  14176: (kk, ek, Ck) => {
    var Xk = Ck(14156),
      Sk = Ck(14178);
    ek.H3TransportTransport = class {
      constructor(kk) {
        this.events = kk, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ck = ek.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(ek.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(kk, Ck), this.wt.ready.then((kk => {
          console.log("WebTransport ready!", kk), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((kk => {
            this.reader = kk.value.readable.getReader(), this.writer = kk.value.writable.getWriter(), this.sendSeatReservation(ek.room.roomId, ek.sessionId, ek.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const ek = Sk.encode.number(this.lengthPrefixBuffer, kk.length, {
            offset: 0
          }),
          Ck = new Uint8Array(ek + kk.length);
        Ck.set(this.lengthPrefixBuffer.subarray(0, ek), 0), Ck.set(kk, ek), this.writer.write(Ck)
      }
      sendUnreliable(kk) {
        const ek = Sk.encode.number(this.lengthPrefixBuffer, kk.length, {
            offset: 0
          }),
          Ck = new Uint8Array(ek + kk.length);
        Ck.set(this.lengthPrefixBuffer.subarray(0, ek), 0), Ck.set(kk, ek), this.unreliableWriter.write(Ck)
      }
      close(kk, ek) {
        try {
          this.wt.close({
            closeCode: kk,
            reason: ek
          })
        } catch (Ck) {
          console.error(Ck)
        }
      }
      readIncomingData() {
        return Xk.__awaiter(this, void 0, void 0, (function*() {
          let kk;
          for (; this.isOpen;) {
            try {
              kk = yield this.reader.read();
              const ek = kk.value,
                Ck = {
                  offset: 0
                };
              do {
                const kk = Sk.decode.number(ek, Ck);
                this.events.onmessage({
                  data: ek.subarray(Ck.offset, Ck.offset + kk)
                }), Ck.offset += kk
              } while (Ck.offset < ek.length)
            } catch (ek) {
              -1 === ek.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ek);
              break
            }
            if (kk.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Xk.__awaiter(this, void 0, void 0, (function*() {
          let kk;
          for (; this.isOpen;) {
            try {
              kk = yield this.unreliableReader.read();
              const ek = kk.value,
                Ck = {
                  offset: 0
                };
              do {
                const kk = Sk.decode.number(ek, Ck);
                this.events.onmessage({
                  data: ek.subarray(Ck.offset, Ck.offset + kk)
                }), Ck.offset += kk
              } while (Ck.offset < ek.length)
            } catch (ek) {
              -1 === ek.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ek);
              break
            }
            if (kk.done) break
          }
        }))
      }
      sendSeatReservation(kk, ek, Ck) {
        const Xk = {
            offset: 0
          },
          Tk = [];
        Sk.encode.string(Tk, kk, Xk), Sk.encode.string(Tk, ek, Xk), Ck && Sk.encode.string(Tk, Ck, Xk), this.writer.write(new Uint8Array(Tk).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14181: (kk, ek, Ck) => {
    var Xk = Ck(14189);
    const Sk = globalThis.WebSocket || Xk;
    ek.WebSocketTransport = class {
      constructor(kk) {
        this.events = kk
      }
      send(kk) {
        this.ws.send(kk)
      }
      sendUnreliable(kk) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(kk, ek) {
        try {
          this.ws = new Sk(kk, {
            headers: ek,
            protocols: this.protocols
          })
        } catch (Ck) {
          this.ws = new Sk(kk, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(kk, ek) {
        this.ws.close(kk, ek)
      }
      get isOpen() {
        return this.ws.readyState === Sk.OPEN
      }
    }
  },
  14189: kk => {
    kk.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14228: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      ek.headers = kk.headers || {}, ek.statusMessage = kk.statusText, ek.statusCode = kk.status, ek.data = kk.response
    }

    function Sk(kk, ek, Ck) {
      return new Promise((function(Sk, Tk) {
        Ck = Ck || {};
        var wk, ik, Gk, Vk = new XMLHttpRequest,
          Yk = Ck.body,
          dk = Ck.headers || {};
        for (wk in Ck.timeout && (Vk.timeout = Ck.timeout), Vk.ontimeout = Vk.onerror = function(kk) {
            kk.timeout = "timeout" == kk.type, Tk(kk)
          }, Vk.onabort = function(kk) {
            kk.aborted = !0, Tk(kk)
          }, Vk.open(kk, ek.href || ek), Vk.onload = function() {
            for (Gk = Vk.getAllResponseHeaders().trim().split(/[\r\n]+/), Xk(Vk, Vk); ik = Gk.shift();) ik = ik.split(": "), Vk.headers[ik.shift().toLowerCase()] = ik.join(": ");
            if ((ik = Vk.headers["content-type"]) && ~ik.indexOf("application/json")) try {
              Vk.data = JSON.parse(Vk.data, Ck.reviver)
            } catch (kk) {
              return Xk(Vk, kk), Tk(kk)
            }(Vk.status >= 400 ? Tk : Sk)(Vk)
          }, typeof FormData < "u" && Yk instanceof FormData || Yk && "object" == typeof Yk && (dk["content-type"] = "application/json", Yk = JSON.stringify(Yk)), Vk.withCredentials = !!Ck.withCredentials, dk) Vk.setRequestHeader(wk, dk[wk]);
        Vk.send(Yk), Ck.signal && Ck.signal.addEventListener("abort", (function() {
          Vk.abort()
        }))
      }))
    }
    Ck.r(ek), Ck.d(ek, {
      del: () => Gk,
      get: () => Tk,
      patch: () => ik,
      post: () => wk,
      put: () => Vk,
      send: () => Sk
    });
    var Tk = Sk.bind(Sk, "GET"),
      wk = Sk.bind(Sk, "POST"),
      ik = Sk.bind(Sk, "PATCH"),
      Gk = Sk.bind(Sk, "DELETE"),
      Vk = Sk.bind(Sk, "PUT")
  },
  14222: (kk, ek, Ck) => {
    var Xk, Sk, Tk;
    Ck.r(ek), Ck.d(ek, {
      ALWAYS: () => me,
      C1: () => Uk,
      DECIMAL_FIT: () => ge,
      DECIMAL_ROUND: () => Oe,
      Decoder: () => Ge,
      Encoder: () => He,
      FLOAT32_OPTIONS: () => Ke,
      NEVER: () => ve,
      Packr: () => je,
      RESERVE_START_SPACE: () => Fe,
      RESET_BUFFER_MODE: () => Be,
      REUSE_BUFFER_MODE: () => Ne,
      Unpackr: () => Zk,
      addExtension: () => Ee,
      clearSource: () => we,
      decode: () => ue,
      decodeIter: () => kC,
      encode: () => We,
      encodeIter: () => eC,
      isNativeAccelerationEnabled: () => sk,
      mapsAsObjects: () => XC,
      pack: () => te,
      roundFloat32: () => Ae,
      unpack: () => Ye,
      unpackMultiple: () => de,
      useRecords: () => CC
    });
    try {
      Xk = new TextDecoder
    } catch (SC) {}
    var wk = 0;
    const ik = [];
    var Gk, Vk, Yk, dk, uk, Kk = ik,
      Qk = 0,
      Jk = {},
      Pk = 0,
      xk = 0,
      ck = [],
      Ak = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class yk {}
    const Uk = new yk;
    Uk.name = "MessagePack 0xC1";
    var Rk, lk, pk, nk = !1,
      fk = 2;
    try {
      new Function("")
    } catch (SC) {
      fk = 1 / 0
    }
    class Zk {
      constructor(kk) {
        kk && (!1 === kk.useRecords && void 0 === kk.mapsAsObjects && (kk.mapsAsObjects = !0), kk.sequential && !1 !== kk.trusted && (kk.trusted = !0, kk.structures || 0 == kk.useRecords || (kk.structures = [], kk.maxSharedStructures || (kk.maxSharedStructures = 0))), kk.structures ? kk.structures.sharedLength = kk.structures.length : kk.getStructures && ((kk.structures = []).uninitialized = !0, kk.structures.sharedLength = 0), kk.int64AsNumber && (kk.int64AsType = "number")), Object.assign(this, kk)
      }
      unpack(kk, ek) {
        if (Sk) return Te((() => (we(), this ? this.unpack(kk, ek) : Zk.prototype.unpack.call(Ak, kk, ek))));
        kk.buffer || kk.constructor !== ArrayBuffer || (kk = "undefined" !== typeof Buffer ? Buffer.from(kk) : new Uint8Array(kk)), "object" === typeof ek ? (Tk = ek.end || kk.length, wk = ek.start || 0) : (wk = 0, Tk = ek > -1 ? ek : kk.length), Qk = 0, xk = 0, Vk = null, Kk = ik, Yk = null, Sk = kk;
        try {
          uk = kk.dataView || (kk.dataView = new DataView(kk.buffer, kk.byteOffset, kk.byteLength))
        } catch (SC) {
          if (Sk = null, kk instanceof Uint8Array) throw SC;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (kk && "object" == typeof kk ? kk.constructor.name : typeof kk))
        }
        if (this instanceof Zk) {
          if (Jk = this, this.structures) return Gk = this.structures, ak(ek);
          (!Gk || Gk.length > 0) && (Gk = [])
        } else Jk = Ak, (!Gk || Gk.length > 0) && (Gk = []);
        return ak(ek)
      }
      unpackMultiple(kk, ek) {
        let Ck, Xk = 0;
        try {
          nk = !0;
          let Sk = kk.length,
            Tk = this ? this.unpack(kk, Sk) : Ve.unpack(kk, Sk);
          if (!ek) {
            for (Ck = [Tk]; wk < Sk;) Xk = wk, Ck.push(ak());
            return Ck
          }
          if (!1 === ek(Tk, Xk, wk)) return;
          for (; wk < Sk;)
            if (Xk = wk, !1 === ek(ak(), Xk, wk)) return
        } catch (SC) {
          throw SC.lastPosition = Xk, SC.values = Ck, SC
        } finally {
          nk = !1, we()
        }
      }
      _mergeStructures(kk, ek) {
        lk && (kk = lk.call(this, kk)), kk = kk || [], Object.isFrozen(kk) && (kk = kk.map((kk => kk.slice(0))));
        for (let Ck = 0, Xk = kk.length; Ck < Xk; Ck++) {
          let ek = kk[Ck];
          ek && (ek.isShared = !0, Ck >= 32 && (ek.highByte = Ck - 32 >> 5))
        }
        kk.sharedLength = kk.length;
        for (let Ck in ek || [])
          if (Ck >= 0) {
            let Xk = kk[Ck],
              Sk = ek[Ck];
            Sk && (Xk && ((kk.restoreStructures || (kk.restoreStructures = []))[Ck] = Xk), kk[Ck] = Sk)
          } return this.structures = kk
      }
      decode(kk, ek) {
        return this.unpack(kk, ek)
      }
    }

    function ak(kk) {
      try {
        if (!Jk.trusted && !nk) {
          let kk = Gk.sharedLength || 0;
          kk < Gk.length && (Gk.length = kk)
        }
        let ek;
        if (Jk.randomAccessStructure && Sk[wk] < 64 && Sk[wk] >= 32 && Rk ? (ek = Rk(Sk, wk, Tk, Jk), Sk = null, kk && kk.lazy || !ek || (ek = ek.toJSON()), wk = Tk) : ek = bk(), Yk && (wk = Yk.postBundlePosition, Yk = null), nk && (Gk.restoreStructures = null), wk == Tk) Gk && Gk.restoreStructures && qk(), Gk = null, Sk = null, dk && (dk = null);
        else {
          if (wk > Tk) throw new Error("Unexpected end of MessagePack data");
          if (!nk) {
            let kk;
            try {
              kk = JSON.stringify(ek, ((kk, ek) => "bigint" === typeof ek ? `${ek}n` : ek)).slice(0, 100)
            } catch (SC) {
              kk = "(JSON view not available " + SC + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + kk)
          }
        }
        return ek
      } catch (SC) {
        throw Gk && Gk.restoreStructures && qk(), we(), (SC instanceof RangeError || SC.message.startsWith("Unexpected end of buffer") || wk > Tk) && (SC.incomplete = !0), SC
      }
    }

    function qk() {
      for (let kk in Gk.restoreStructures) Gk[kk] = Gk.restoreStructures[kk];
      Gk.restoreStructures = null
    }

    function bk() {
      let kk = Sk[wk++];
      if (kk < 160) {
        if (kk < 128) {
          if (kk < 64) return kk;
          {
            let ek = Gk[63 & kk] || Jk.getStructures && Lk()[63 & kk];
            return ek ? (ek.read || (ek.read = Mk(ek, 63 & kk)), ek.read()) : kk
          }
        }
        if (kk < 144) {
          if (kk -= 128, Jk.mapsAsObjects) {
            let ek = {};
            for (let Ck = 0; Ck < kk; Ck++) {
              let kk = Fk();
              "__proto__" === kk && (kk = "__proto_"), ek[kk] = bk()
            }
            return ek
          } {
            let ek = new Map;
            for (let Ck = 0; Ck < kk; Ck++) ek.set(bk(), bk());
            return ek
          }
        } {
          kk -= 144;
          let ek = new Array(kk);
          for (let Ck = 0; Ck < kk; Ck++) ek[Ck] = bk();
          return Jk.freezeData ? Object.freeze(ek) : ek
        }
      }
      if (kk < 192) {
        let ek = kk - 160;
        if (xk >= wk) return Vk.slice(wk - Pk, (wk += ek) - Pk);
        if (0 == xk && Tk < 140) {
          let kk = ek < 16 ? mk(ek) : vk(ek);
          if (null != kk) return kk
        }
        return zk(ek)
      } {
        let ek;
        switch (kk) {
          case 192:
            return null;
          case 193:
            return Yk ? (ek = bk(), ek > 0 ? Yk[1].slice(Yk.position1, Yk.position1 += ek) : Yk[0].slice(Yk.position0, Yk.position0 -= ek)) : Uk;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (ek = Sk[wk++], void 0 === ek) throw new Error("Unexpected end of buffer");
            return gk(ek);
          case 197:
            return ek = uk.getUint16(wk), wk += 2, gk(ek);
          case 198:
            return ek = uk.getUint32(wk), wk += 4, gk(ek);
          case 199:
            return Nk(Sk[wk++]);
          case 200:
            return ek = uk.getUint16(wk), wk += 2, Nk(ek);
          case 201:
            return ek = uk.getUint32(wk), wk += 4, Nk(ek);
          case 202:
            if (ek = uk.getFloat32(wk), Jk.useFloat32 > 2) {
              let kk = ie[(127 & Sk[wk]) << 1 | Sk[wk + 1] >> 7];
              return wk += 4, (kk * ek + (ek > 0 ? .5 : -.5) | 0) / kk
            }
            return wk += 4, ek;
          case 203:
            return ek = uk.getFloat64(wk), wk += 8, ek;
          case 204:
            return Sk[wk++];
          case 205:
            return ek = uk.getUint16(wk), wk += 2, ek;
          case 206:
            return ek = uk.getUint32(wk), wk += 4, ek;
          case 207:
            return "number" === Jk.int64AsType ? (ek = 4294967296 * uk.getUint32(wk), ek += uk.getUint32(wk + 4)) : "string" === Jk.int64AsType ? ek = uk.getBigUint64(wk).toString() : "auto" === Jk.int64AsType ? (ek = uk.getBigUint64(wk), ek <= BigInt(2) << BigInt(52) && (ek = Number(ek))) : ek = uk.getBigUint64(wk), wk += 8, ek;
          case 208:
            return uk.getInt8(wk++);
          case 209:
            return ek = uk.getInt16(wk), wk += 2, ek;
          case 210:
            return ek = uk.getInt32(wk), wk += 4, ek;
          case 211:
            return "number" === Jk.int64AsType ? (ek = 4294967296 * uk.getInt32(wk), ek += uk.getUint32(wk + 4)) : "string" === Jk.int64AsType ? ek = uk.getBigInt64(wk).toString() : "auto" === Jk.int64AsType ? (ek = uk.getBigInt64(wk), ek >= BigInt(-2) << BigInt(52) && ek <= BigInt(2) << BigInt(52) && (ek = Number(ek))) : ek = uk.getBigInt64(wk), wk += 8, ek;
          case 212:
            if (ek = Sk[wk++], 114 == ek) return ee(63 & Sk[wk++]);
            {
              let kk = ck[ek];
              if (kk) return kk.read ? (wk++, kk.read(bk())) : kk.noBuffer ? (wk++, kk()) : kk(Sk.subarray(wk, ++wk));
              throw new Error("Unknown extension " + ek)
            }
          case 213:
            return ek = Sk[wk], 114 == ek ? (wk++, ee(63 & Sk[wk++], Sk[wk++])) : Nk(2);
          case 214:
            return Nk(4);
          case 215:
            return Nk(8);
          case 216:
            return Nk(16);
          case 217:
            return ek = Sk[wk++], xk >= wk ? Vk.slice(wk - Pk, (wk += ek) - Pk) : hk(ek);
          case 218:
            return ek = uk.getUint16(wk), xk >= (wk += 2) ? Vk.slice(wk - Pk, (wk += ek) - Pk) : Dk(ek);
          case 219:
            return ek = uk.getUint32(wk), xk >= (wk += 4) ? Vk.slice(wk - Pk, (wk += ek) - Pk) : Ek(ek);
          case 220:
            return ek = uk.getUint16(wk), wk += 2, tk(ek);
          case 221:
            return ek = uk.getUint32(wk), wk += 4, tk(ek);
          case 222:
            return ek = uk.getUint16(wk), wk += 2, Wk(ek);
          case 223:
            return ek = uk.getUint32(wk), wk += 4, Wk(ek);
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
    const rk = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Mk(kk, ek) {
      function Ck() {
        if (Ck.count++ > fk) {
          let Ck = kk.read = new Function("r", "return function(){return " + (Jk.freezeData ? "Object.freeze" : "") + "({" + kk.map((kk => "__proto__" === kk ? "__proto_:r()" : rk.test(kk) ? kk + ":r()" : "[" + JSON.stringify(kk) + "]:r()")).join(",") + "})}")(bk);
          return 0 === kk.highByte && (kk.read = jk(ek, kk.read)), Ck()
        }
        let Xk = {};
        for (let ek = 0, Ck = kk.length; ek < Ck; ek++) {
          let Ck = kk[ek];
          "__proto__" === Ck && (Ck = "__proto_"), Xk[Ck] = bk()
        }
        return Jk.freezeData ? Object.freeze(Xk) : Xk
      }
      return Ck.count = 0, 0 === kk.highByte ? jk(ek, Ck) : Ck
    }
    const jk = (kk, ek) => function() {
      let Ck = Sk[wk++];
      if (0 === Ck) return ek();
      let Xk = kk < 32 ? -(kk + (Ck << 5)) : kk + (Ck << 5),
        Tk = Gk[Xk] || Lk()[Xk];
      if (!Tk) throw new Error("Record id is not defined for " + Xk);
      return Tk.read || (Tk.read = Mk(Tk, kk)), Tk.read()
    };

    function Lk() {
      let kk = Te((() => (Sk = null, Jk.getStructures())));
      return Gk = Jk._mergeStructures(kk, Gk)
    }
    var zk = Ik,
      hk = Ik,
      Dk = Ik,
      Ek = Ik;
    let sk = !1;

    function Ik(kk) {
      let ek;
      if (kk < 16 && (ek = mk(kk))) return ek;
      if (kk > 64 && Xk) return Xk.decode(Sk.subarray(wk, wk += kk));
      const Ck = wk + kk,
        Tk = [];
      for (ek = ""; wk < Ck;) {
        const kk = Sk[wk++];
        if (0 === (128 & kk)) Tk.push(kk);
        else if (192 === (224 & kk)) {
          const ek = 63 & Sk[wk++];
          Tk.push((31 & kk) << 6 | ek)
        } else if (224 === (240 & kk)) {
          const ek = 63 & Sk[wk++],
            Ck = 63 & Sk[wk++];
          Tk.push((31 & kk) << 12 | ek << 6 | Ck)
        } else if (240 === (248 & kk)) {
          let ek = (7 & kk) << 18 | (63 & Sk[wk++]) << 12 | (63 & Sk[wk++]) << 6 | 63 & Sk[wk++];
          ek > 65535 && (ek -= 65536, Tk.push(ek >>> 10 & 1023 | 55296), ek = 56320 | 1023 & ek), Tk.push(ek)
        } else Tk.push(kk);
        Tk.length >= 4096 && (ek += Hk.apply(String, Tk), Tk.length = 0)
      }
      return Tk.length > 0 && (ek += Hk.apply(String, Tk)), ek
    }

    function tk(kk) {
      let ek = new Array(kk);
      for (let Ck = 0; Ck < kk; Ck++) ek[Ck] = bk();
      return Jk.freezeData ? Object.freeze(ek) : ek
    }

    function Wk(kk) {
      if (Jk.mapsAsObjects) {
        let ek = {};
        for (let Ck = 0; Ck < kk; Ck++) {
          let kk = Fk();
          "__proto__" === kk && (kk = "__proto_"), ek[kk] = bk()
        }
        return ek
      } {
        let ek = new Map;
        for (let Ck = 0; Ck < kk; Ck++) ek.set(bk(), bk());
        return ek
      }
    }
    var Hk = String.fromCharCode;

    function vk(kk) {
      let ek = wk,
        Ck = new Array(kk);
      for (let Xk = 0; Xk < kk; Xk++) {
        const kk = Sk[wk++];
        if ((128 & kk) > 0) return void(wk = ek);
        Ck[Xk] = kk
      }
      return Hk.apply(String, Ck)
    }

    function mk(kk) {
      if (kk < 4) {
        if (kk < 2) {
          if (0 === kk) return "";
          {
            let kk = Sk[wk++];
            return (128 & kk) > 1 ? void(wk -= 1) : Hk(kk)
          }
        } {
          let ek = Sk[wk++],
            Ck = Sk[wk++];
          if ((128 & ek) > 0 || (128 & Ck) > 0) return void(wk -= 2);
          if (kk < 3) return Hk(ek, Ck);
          let Xk = Sk[wk++];
          return (128 & Xk) > 0 ? void(wk -= 3) : Hk(ek, Ck, Xk)
        }
      } {
        let ek = Sk[wk++],
          Ck = Sk[wk++],
          Xk = Sk[wk++],
          Tk = Sk[wk++];
        if ((128 & ek) > 0 || (128 & Ck) > 0 || (128 & Xk) > 0 || (128 & Tk) > 0) return void(wk -= 4);
        if (kk < 6) {
          if (4 === kk) return Hk(ek, Ck, Xk, Tk);
          {
            let kk = Sk[wk++];
            return (128 & kk) > 0 ? void(wk -= 5) : Hk(ek, Ck, Xk, Tk, kk)
          }
        }
        if (kk < 8) {
          let ik = Sk[wk++],
            Gk = Sk[wk++];
          if ((128 & ik) > 0 || (128 & Gk) > 0) return void(wk -= 6);
          if (kk < 7) return Hk(ek, Ck, Xk, Tk, ik, Gk);
          let Vk = Sk[wk++];
          return (128 & Vk) > 0 ? void(wk -= 7) : Hk(ek, Ck, Xk, Tk, ik, Gk, Vk)
        } {
          let ik = Sk[wk++],
            Gk = Sk[wk++],
            Vk = Sk[wk++],
            Yk = Sk[wk++];
          if ((128 & ik) > 0 || (128 & Gk) > 0 || (128 & Vk) > 0 || (128 & Yk) > 0) return void(wk -= 8);
          if (kk < 10) {
            if (8 === kk) return Hk(ek, Ck, Xk, Tk, ik, Gk, Vk, Yk);
            {
              let kk = Sk[wk++];
              return (128 & kk) > 0 ? void(wk -= 9) : Hk(ek, Ck, Xk, Tk, ik, Gk, Vk, Yk, kk)
            }
          }
          if (kk < 12) {
            let dk = Sk[wk++],
              uk = Sk[wk++];
            if ((128 & dk) > 0 || (128 & uk) > 0) return void(wk -= 10);
            if (kk < 11) return Hk(ek, Ck, Xk, Tk, ik, Gk, Vk, Yk, dk, uk);
            let Kk = Sk[wk++];
            return (128 & Kk) > 0 ? void(wk -= 11) : Hk(ek, Ck, Xk, Tk, ik, Gk, Vk, Yk, dk, uk, Kk)
          } {
            let dk = Sk[wk++],
              uk = Sk[wk++],
              Kk = Sk[wk++],
              Qk = Sk[wk++];
            if ((128 & dk) > 0 || (128 & uk) > 0 || (128 & Kk) > 0 || (128 & Qk) > 0) return void(wk -= 12);
            if (kk < 14) {
              if (12 === kk) return Hk(ek, Ck, Xk, Tk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk);
              {
                let kk = Sk[wk++];
                return (128 & kk) > 0 ? void(wk -= 13) : Hk(ek, Ck, Xk, Tk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, kk)
              }
            } {
              let Jk = Sk[wk++],
                Pk = Sk[wk++];
              if ((128 & Jk) > 0 || (128 & Pk) > 0) return void(wk -= 14);
              if (kk < 15) return Hk(ek, Ck, Xk, Tk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk);
              let xk = Sk[wk++];
              return (128 & xk) > 0 ? void(wk -= 15) : Hk(ek, Ck, Xk, Tk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk)
            }
          }
        }
      }
    }

    function Ok() {
      let kk, ek = Sk[wk++];
      if (ek < 192) kk = ek - 160;
      else switch (ek) {
        case 217:
          kk = Sk[wk++];
          break;
        case 218:
          kk = uk.getUint16(wk), wk += 2;
          break;
        case 219:
          kk = uk.getUint32(wk), wk += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Ik(kk)
    }

    function gk(kk) {
      return Jk.copyBuffers ? Uint8Array.prototype.slice.call(Sk, wk, wk += kk) : Sk.subarray(wk, wk += kk)
    }

    function Nk(kk) {
      let ek = Sk[wk++];
      if (ck[ek]) {
        let Ck;
        return ck[ek](Sk.subarray(wk, Ck = wk += kk), (kk => {
          wk = kk;
          try {
            return bk()
          } finally {
            wk = Ck
          }
        }))
      }
      throw new Error("Unknown extension type " + ek)
    }
    var Bk = new Array(4096);

    function Fk() {
      let kk = Sk[wk++];
      if (!(kk >= 160 && kk < 192)) return wk--, ke(bk());
      if (kk -= 160, xk >= wk) return Vk.slice(wk - Pk, (wk += kk) - Pk);
      if (!(0 == xk && Tk < 180)) return zk(kk);
      let ek, Ck = 4095 & (kk << 5 ^ (kk > 1 ? uk.getUint16(wk) : kk > 0 ? Sk[wk] : 0)),
        Xk = Bk[Ck],
        ik = wk,
        Gk = wk + kk - 3,
        Yk = 0;
      if (Xk && Xk.bytes == kk) {
        for (; ik < Gk;) {
          if (ek = uk.getUint32(ik), ek != Xk[Yk++]) {
            ik = 1879048192;
            break
          }
          ik += 4
        }
        for (Gk += 3; ik < Gk;)
          if (ek = Sk[ik++], ek != Xk[Yk++]) {
            ik = 1879048192;
            break
          } if (ik === Gk) return wk = ik, Xk.string;
        Gk -= 3, ik = wk
      }
      for (Xk = [], Bk[Ck] = Xk, Xk.bytes = kk; ik < Gk;) ek = uk.getUint32(ik), Xk.push(ek), ik += 4;
      for (Gk += 3; ik < Gk;) ek = Sk[ik++], Xk.push(ek);
      let dk = kk < 16 ? mk(kk) : vk(kk);
      return Xk.string = null != dk ? dk : zk(kk)
    }

    function ke(kk) {
      if ("string" === typeof kk) return kk;
      if ("number" === typeof kk || "boolean" === typeof kk || "bigint" === typeof kk) return kk.toString();
      if (null == kk) return kk + "";
      if (Jk.allowArraysInMapKeys && Array.isArray(kk) && kk.flat().every((kk => ["string", "number", "boolean", "bigint"].includes(typeof kk)))) return kk.flat().toString();
      throw new Error("Invalid property type for record: " + typeof kk)
    }
    const ee = (kk, ek) => {
      let Ck = bk().map(ke),
        Xk = kk;
      void 0 !== ek && (kk = kk < 32 ? -((ek << 5) + kk) : (ek << 5) + kk, Ck.highByte = ek);
      let Sk = Gk[kk];
      return Sk && (Sk.isShared || nk) && ((Gk.restoreStructures || (Gk.restoreStructures = []))[kk] = Sk), Gk[kk] = Ck, Ck.read = Mk(Ck, Xk), Ck.read()
    };
    ck[0] = () => {}, ck[0].noBuffer = !0, ck[66] = kk => {
      let ek = kk.length,
        Ck = BigInt(128 & kk[0] ? kk[0] - 256 : kk[0]);
      for (let Xk = 1; Xk < ek; Xk++) Ck <<= BigInt(8), Ck += BigInt(kk[Xk]);
      return Ck
    };
    let Ce = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    ck[101] = () => {
      let kk = bk();
      return (Ce[kk[0]] || Error)(kk[1], {
        cause: kk[2]
      })
    }, ck[105] = kk => {
      if (!1 === Jk.structuredClone) throw new Error("Structured clone extension is disabled");
      let ek = uk.getUint32(wk - 4);
      dk || (dk = new Map);
      let Ck, Xk = Sk[wk];
      Ck = Xk >= 144 && Xk < 160 || 220 == Xk || 221 == Xk ? [] : {};
      let Tk = {
        target: Ck
      };
      dk.set(ek, Tk);
      let ik = bk();
      return Tk.used ? Object.assign(Ck, ik) : (Tk.target = ik, ik)
    }, ck[112] = kk => {
      if (!1 === Jk.structuredClone) throw new Error("Structured clone extension is disabled");
      let ek = uk.getUint32(wk - 4),
        Ck = dk.get(ek);
      return Ck.used = !0, Ck.target
    }, ck[115] = () => new Set(bk());
    const Xe = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((kk => kk + "Array"));
    let Se = "object" === typeof globalThis ? globalThis : window;
    ck[116] = kk => {
      let ek = kk[0],
        Ck = Xe[ek];
      if (!Ck) {
        if (16 === ek) {
          let ek = new ArrayBuffer(kk.length - 1);
          return new Uint8Array(ek).set(kk.subarray(1)), ek
        }
        throw new Error("Could not find typed array for code " + ek)
      }
      return new Se[Ck](Uint8Array.prototype.slice.call(kk, 1).buffer)
    }, ck[120] = () => {
      let kk = bk();
      return new RegExp(kk[0], kk[1])
    };
    const oe = [];

    function Te(kk) {
      pk && pk();
      let ek = Tk,
        Ck = wk,
        Xk = Qk,
        ik = Pk,
        ck = xk,
        Ak = Vk,
        yk = Kk,
        Uk = dk,
        Rk = Yk,
        lk = new Uint8Array(Sk.slice(0, Tk)),
        fk = Gk,
        Zk = Gk.slice(0, Gk.length),
        ak = Jk,
        qk = nk,
        bk = kk();
      return Tk = ek, wk = Ck, Qk = Xk, Pk = ik, xk = ck, Vk = Ak, Kk = yk, dk = Uk, Yk = Rk, Sk = lk, nk = qk, (Gk = fk).splice(0, Gk.length, ...Zk), Jk = ak, uk = new DataView(Sk.buffer, Sk.byteOffset, Sk.byteLength), bk
    }

    function we() {
      Sk = null, dk = null, Gk = null
    }
    ck[98] = kk => {
      let ek = (kk[0] << 24) + (kk[1] << 16) + (kk[2] << 8) + kk[3],
        Ck = wk;
      return wk += ek - kk.length, Yk = oe, (Yk = [Ok(), Ok()]).position0 = 0, Yk.position1 = 0, Yk.postBundlePosition = wk, wk = Ck, bk()
    }, ck[255] = kk => 4 == kk.length ? new Date(1e3 * (16777216 * kk[0] + (kk[1] << 16) + (kk[2] << 8) + kk[3])) : 8 == kk.length ? new Date(((kk[0] << 22) + (kk[1] << 14) + (kk[2] << 6) + (kk[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & kk[3]) + 16777216 * kk[4] + (kk[5] << 16) + (kk[6] << 8) + kk[7])) : 12 == kk.length ? new Date(((kk[0] << 24) + (kk[1] << 16) + (kk[2] << 8) + kk[3]) / 1e6 + 1e3 * ((128 & kk[4] ? -281474976710656 : 0) + 1099511627776 * kk[6] + 4294967296 * kk[7] + 16777216 * kk[8] + (kk[9] << 16) + (kk[10] << 8) + kk[11])) : new Date("invalid");
    const ie = new Array(147);
    for (let oC = 0; oC < 256; oC++) ie[oC] = +("1e" + Math.floor(45.15 - .30103 * oC));
    const Ge = Zk;
    var Ve = new Zk({
      useRecords: !1
    });
    const Ye = Ve.unpack,
      de = Ve.unpackMultiple,
      ue = Ve.unpack,
      Ke = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Qe, Je, Pe, xe = new Float32Array(1),
      ce = new Uint8Array(xe.buffer, 0, 4);

    function Ae(kk) {
      xe[0] = kk;
      let ek = ie[(127 & ce[3]) << 1 | ce[2] >> 7];
      return (ek * kk + (kk > 0 ? .5 : -.5) | 0) / ek
    }
    try {
      Qe = new TextEncoder
    } catch (SC) {}
    const ye = "undefined" !== typeof Buffer,
      Ue = ye ? function(kk) {
        return Buffer.allocUnsafeSlow(kk)
      } : Uint8Array,
      Re = ye ? Buffer : Uint8Array,
      le = ye ? 4294967296 : 2144337920;
    let pe, ne, fe, Ze, ae, qe = 0,
      be = null;
    const re = /[\u0080-\uFFFF]/,
      Me = Symbol("record-id");
    class je extends Zk {
      constructor(kk) {
        let ek, Ck, Xk, Sk;
        super(kk), this.offset = 0;
        let Tk = Re.prototype.utf8Write ? function(kk, ek) {
            return pe.utf8Write(kk, ek, pe.byteLength - ek)
          } : !(!Qe || !Qe.encodeInto) && function(kk, ek) {
            return Qe.encodeInto(kk, pe.subarray(ek)).written
          },
          wk = this;
        kk || (kk = {});
        let ik = kk && kk.sequential,
          Gk = kk.structures || kk.saveStructures,
          Vk = kk.maxSharedStructures;
        if (null == Vk && (Vk = Gk ? 32 : 0), Vk > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        kk.structuredClone && void 0 == kk.moreTypes && (this.moreTypes = !0);
        let Yk = kk.maxOwnStructures;
        null == Yk && (Yk = Gk ? 32 : 64), this.structures || 0 == kk.useRecords || (this.structures = []);
        let dk = Vk > 32 || Yk + Vk > 64,
          uk = Vk + 64,
          Kk = Vk + Yk + 64;
        if (Kk > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Qk = [],
          Jk = 0,
          Pk = 0;
        this.pack = this.encode = function(kk, Tk) {
          if (pe || (pe = new Ue(8192), fe = pe.dataView || (pe.dataView = new DataView(pe.buffer, 0, 8192)), qe = 0), Ze = pe.length - 10, Ze - qe < 2048 ? (pe = new Ue(pe.length), fe = pe.dataView || (pe.dataView = new DataView(pe.buffer, 0, pe.length)), Ze = pe.length - 10, qe = 0) : qe = qe + 7 & 2147483640, ek = qe, Tk & Fe && (qe += 255 & Tk), Sk = wk.structuredClone ? new Map : null, wk.bundleStrings && "string" !== typeof kk ? (be = [], be.size = 1 / 0) : be = null, Xk = wk.structures, Xk) {
            Xk.uninitialized && (Xk = wk._mergeStructures(wk.getStructures()));
            let kk = Xk.sharedLength || 0;
            if (kk > Vk) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Xk.sharedLength);
            if (!Xk.transitions) {
              Xk.transitions = Object.create(null);
              for (let ek = 0; ek < kk; ek++) {
                let kk = Xk[ek];
                if (!kk) continue;
                let Ck, Sk = Xk.transitions;
                for (let ek = 0, Xk = kk.length; ek < Xk; ek++) {
                  let Xk = kk[ek];
                  Ck = Sk[Xk], Ck || (Ck = Sk[Xk] = Object.create(null)), Sk = Ck
                }
                Sk[Me] = ek + 64
              }
              this.lastNamedStructuresLength = kk
            }
            ik || (Xk.nextId = kk + 64)
          }
          let Gk;
          Ck && (Ck = !1);
          try {
            wk.randomAccessStructure && kk && kk.constructor && kk.constructor === Object ? Zk(kk) : Ak(kk);
            let Ck = be;
            if (be && De(ek, Ak, 0), Sk && Sk.idsToInsert) {
              let kk = Sk.idsToInsert.sort(((kk, ek) => kk.offset > ek.offset ? 1 : -1)),
                Xk = kk.length,
                Tk = -1;
              for (; Ck && Xk > 0;) {
                let Sk = kk[--Xk].offset + ek;
                Sk < Ck.stringsPosition + ek && -1 === Tk && (Tk = 0), Sk > Ck.position + ek ? Tk >= 0 && (Tk += 6) : (Tk >= 0 && (fe.setUint32(Ck.position + ek, fe.getUint32(Ck.position + ek) + Tk), Tk = -1), Ck = Ck.previous, Xk++)
              }
              Tk >= 0 && Ck && fe.setUint32(Ck.position + ek, fe.getUint32(Ck.position + ek) + Tk), qe += 6 * kk.length, qe > Ze && pk(qe), wk.offset = qe;
              let ik = function(kk, ek) {
                let Ck, Xk = 6 * ek.length,
                  Sk = kk.length - Xk;
                for (; Ck = ek.pop();) {
                  let ek = Ck.offset,
                    Tk = Ck.id;
                  kk.copyWithin(ek + Xk, ek, Sk), Xk -= 6;
                  let wk = ek + Xk;
                  kk[wk++] = 214, kk[wk++] = 105, kk[wk++] = Tk >> 24, kk[wk++] = Tk >> 16 & 255, kk[wk++] = Tk >> 8 & 255, kk[wk++] = 255 & Tk, Sk = ek
                }
                return kk
              }(pe.subarray(ek, qe), kk);
              return Sk = null, ik
            }
            return wk.offset = qe, Tk & Ne ? (pe.start = ek, pe.end = qe, pe) : pe.subarray(ek, qe)
          } catch (SC) {
            throw Gk = SC, SC
          } finally {
            if (Xk && (xk(), Ck && wk.saveStructures)) {
              let Ck = Xk.sharedLength || 0,
                Sk = pe.subarray(ek, qe),
                ik = se(Xk, wk);
              if (!Gk) return !1 === wk.saveStructures(ik, ik.isCompatible) ? wk.pack(kk, Tk) : (wk.lastNamedStructuresLength = Ck, pe.length > 1073741824 && (pe = null), Sk)
            }
            pe.length > 1073741824 && (pe = null), Tk & Be && (qe = ek)
          }
        };
        const xk = () => {
            Pk < 10 && Pk++;
            let kk = Xk.sharedLength || 0;
            if (Xk.length > kk && !ik && (Xk.length = kk), Jk > 1e4) Xk.transitions = null, Pk = 0, Jk = 0, Qk.length > 0 && (Qk = []);
            else if (Qk.length > 0 && !ik) {
              for (let kk = 0, ek = Qk.length; kk < ek; kk++) Qk[kk][Me] = 0;
              Qk = []
            }
          },
          ck = kk => {
            var ek = kk.length;
            ek < 16 ? pe[qe++] = 144 | ek : ek < 65536 ? (pe[qe++] = 220, pe[qe++] = ek >> 8, pe[qe++] = 255 & ek) : (pe[qe++] = 221, fe.setUint32(qe, ek), qe += 4);
            for (let Ck = 0; Ck < ek; Ck++) Ak(kk[Ck])
          },
          Ak = kk => {
            qe > Ze && (pe = pk(qe));
            var Ck, Xk = typeof kk;
            if ("string" === Xk) {
              let Xk, Sk = kk.length;
              if (be && Sk >= 4 && Sk < 4096) {
                if ((be.size += Sk) > 21760) {
                  let kk, Ck, Xk = (be[0] ? 3 * be[0].length + be[1].length : 0) + 10;
                  qe + Xk > Ze && (pe = pk(qe + Xk)), be.position ? (Ck = be, pe[qe] = 200, qe += 3, pe[qe++] = 98, kk = qe - ek, qe += 4, De(ek, Ak, 0), fe.setUint16(kk + ek - 3, qe - ek - kk)) : (pe[qe++] = 214, pe[qe++] = 98, kk = qe - ek, qe += 4), be = ["", ""], be.previous = Ck, be.size = 0, be.position = kk
                }
                let Ck = re.test(kk);
                return be[Ck ? 0 : 1] += kk, pe[qe++] = 193, void Ak(Ck ? -Sk : Sk)
              }
              Xk = Sk < 32 ? 1 : Sk < 256 ? 2 : Sk < 65536 ? 3 : 5;
              let wk = 3 * Sk;
              if (qe + wk > Ze && (pe = pk(qe + wk)), Sk < 64 || !Tk) {
                let ek, Tk, wk, ik = qe + Xk;
                for (ek = 0; ek < Sk; ek++) Tk = kk.charCodeAt(ek), Tk < 128 ? pe[ik++] = Tk : Tk < 2048 ? (pe[ik++] = Tk >> 6 | 192, pe[ik++] = 63 & Tk | 128) : 55296 === (64512 & Tk) && 56320 === (64512 & (wk = kk.charCodeAt(ek + 1))) ? (Tk = 65536 + ((1023 & Tk) << 10) + (1023 & wk), ek++, pe[ik++] = Tk >> 18 | 240, pe[ik++] = Tk >> 12 & 63 | 128, pe[ik++] = Tk >> 6 & 63 | 128, pe[ik++] = 63 & Tk | 128) : (pe[ik++] = Tk >> 12 | 224, pe[ik++] = Tk >> 6 & 63 | 128, pe[ik++] = 63 & Tk | 128);
                Ck = ik - qe - Xk
              } else Ck = Tk(kk, qe + Xk);
              Ck < 32 ? pe[qe++] = 160 | Ck : Ck < 256 ? (Xk < 2 && pe.copyWithin(qe + 2, qe + 1, qe + 1 + Ck), pe[qe++] = 217, pe[qe++] = Ck) : Ck < 65536 ? (Xk < 3 && pe.copyWithin(qe + 3, qe + 2, qe + 2 + Ck), pe[qe++] = 218, pe[qe++] = Ck >> 8, pe[qe++] = 255 & Ck) : (Xk < 5 && pe.copyWithin(qe + 5, qe + 3, qe + 3 + Ck), pe[qe++] = 219, fe.setUint32(qe, Ck), qe += 4), qe += Ck
            } else if ("number" === Xk)
              if (kk >>> 0 === kk) kk < 32 || kk < 128 && !1 === this.useRecords || kk < 64 && !this.randomAccessStructure ? pe[qe++] = kk : kk < 256 ? (pe[qe++] = 204, pe[qe++] = kk) : kk < 65536 ? (pe[qe++] = 205, pe[qe++] = kk >> 8, pe[qe++] = 255 & kk) : (pe[qe++] = 206, fe.setUint32(qe, kk), qe += 4);
              else if ((kk | 0) === kk) kk >= -32 ? pe[qe++] = 256 + kk : kk >= -128 ? (pe[qe++] = 208, pe[qe++] = kk + 256) : kk >= -32768 ? (pe[qe++] = 209, fe.setInt16(qe, kk), qe += 2) : (pe[qe++] = 210, fe.setInt32(qe, kk), qe += 4);
            else {
              let ek;
              if ((ek = this.useFloat32) > 0 && kk < 4294967296 && kk >= -2147483648) {
                let Ck;
                if (pe[qe++] = 202, fe.setFloat32(qe, kk), ek < 4 || ((Ck = kk * ie[(127 & pe[qe]) << 1 | pe[qe + 1] >> 7]) | 0) === Ck) return void(qe += 4);
                qe--
              }
              pe[qe++] = 203, fe.setFloat64(qe, kk), qe += 8
            } else if ("object" === Xk || "function" === Xk)
              if (kk) {
                if (Sk) {
                  let Ck = Sk.get(kk);
                  if (Ck) {
                    if (!Ck.id) {
                      let kk = Sk.idsToInsert || (Sk.idsToInsert = []);
                      Ck.id = kk.push(Ck)
                    }
                    return pe[qe++] = 214, pe[qe++] = 112, fe.setUint32(qe, Ck.id), void(qe += 4)
                  }
                  Sk.set(kk, {
                    offset: qe - ek
                  })
                }
                let Tk = kk.constructor;
                if (Tk === Object) lk(kk);
                else if (Tk === Array) ck(kk);
                else if (Tk === Map)
                  if (this.mapAsEmptyObject) pe[qe++] = 128;
                  else {
                    (Ck = kk.size) < 16 ? pe[qe++] = 128 | Ck : Ck < 65536 ? (pe[qe++] = 222, pe[qe++] = Ck >> 8, pe[qe++] = 255 & Ck) : (pe[qe++] = 223, fe.setUint32(qe, Ck), qe += 4);
                    for (let [ek, Ck] of kk) Ak(ek), Ak(Ck)
                  }
                else {
                  for (let ek = 0, Ck = Je.length; ek < Ck; ek++) {
                    if (kk instanceof Pe[ek]) {
                      let Ck = Je[ek];
                      if (Ck.write) {
                        Ck.type && (pe[qe++] = 212, pe[qe++] = Ck.type, pe[qe++] = 0);
                        let ek = Ck.write.call(this, kk);
                        return void(ek === kk ? Array.isArray(kk) ? ck(kk) : lk(kk) : Ak(ek))
                      }
                      let Xk, Sk = pe,
                        Tk = fe,
                        wk = qe;
                      pe = null;
                      try {
                        Xk = Ck.pack.call(this, kk, (kk => (pe = Sk, Sk = null, qe += kk, qe > Ze && pk(qe), {
                          target: pe,
                          targetView: fe,
                          position: qe - kk
                        })), Ak)
                      } finally {
                        Sk && (pe = Sk, fe = Tk, qe = wk, Ze = pe.length - 10)
                      }
                      return void(Xk && (Xk.length + qe > Ze && pk(Xk.length + qe), qe = he(Xk, pe, qe, Ck.type)))
                    }
                  }
                  if (Array.isArray(kk)) ck(kk);
                  else {
                    if (kk.toJSON) {
                      const ek = kk.toJSON();
                      if (ek !== kk) return Ak(ek)
                    }
                    if ("function" === Xk) return Ak(this.writeFunction && this.writeFunction(kk));
                    lk(kk)
                  }
                }
              } else pe[qe++] = 192;
            else if ("boolean" === Xk) pe[qe++] = kk ? 195 : 194;
            else if ("bigint" === Xk) {
              if (kk < BigInt(1) << BigInt(63) && kk >= -(BigInt(1) << BigInt(63))) pe[qe++] = 211, fe.setBigInt64(qe, kk);
              else if (kk < BigInt(1) << BigInt(64) && kk > 0) pe[qe++] = 207, fe.setBigUint64(qe, kk);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Ak(kk.toString());
                  if (this.useBigIntExtension && kk < BigInt(2) ** BigInt(1023) && kk > -(BigInt(2) ** BigInt(1023))) {
                    pe[qe++] = 199, qe++, pe[qe++] = 66;
                    let ek, Ck = [];
                    do {
                      let Xk = kk & BigInt(255);
                      ek = (Xk & BigInt(128)) === (kk < BigInt(0) ? BigInt(128) : BigInt(0)), Ck.push(Xk), kk >>= BigInt(8)
                    } while (kk !== BigInt(0) && kk !== BigInt(-1) || !ek);
                    pe[qe - 2] = Ck.length;
                    for (let kk = Ck.length; kk > 0;) pe[qe++] = Number(Ck[--kk]);
                    return
                  }
                  throw new RangeError(kk + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                pe[qe++] = 203, fe.setFloat64(qe, Number(kk))
              }
              qe += 8
            } else {
              if ("undefined" !== Xk) throw new Error("Unknown type: " + Xk);
              this.encodeUndefinedAsNil ? pe[qe++] = 192 : (pe[qe++] = 212, pe[qe++] = 0, pe[qe++] = 0)
            }
          },
          yk = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? kk => {
            let ek;
            if (this.skipValues) {
              ek = [];
              for (let Ck in kk) "function" === typeof kk.hasOwnProperty && !kk.hasOwnProperty(Ck) || this.skipValues.includes(kk[Ck]) || ek.push(Ck)
            } else ek = Object.keys(kk);
            let Ck, Xk = ek.length;
            if (Xk < 16 ? pe[qe++] = 128 | Xk : Xk < 65536 ? (pe[qe++] = 222, pe[qe++] = Xk >> 8, pe[qe++] = 255 & Xk) : (pe[qe++] = 223, fe.setUint32(qe, Xk), qe += 4), this.coercibleKeyAsNumber)
              for (let Sk = 0; Sk < Xk; Sk++) {
                Ck = ek[Sk];
                let Xk = Number(Ck);
                Ak(isNaN(Xk) ? Ck : Xk), Ak(kk[Ck])
              } else
                for (let Sk = 0; Sk < Xk; Sk++) Ak(Ck = ek[Sk]), Ak(kk[Ck])
          } : kk => {
            pe[qe++] = 222;
            let Ck = qe - ek;
            qe += 2;
            let Xk = 0;
            for (let ek in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(ek)) && (Ak(ek), Ak(kk[ek]), Xk++);
            if (Xk > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            pe[Ck++ + ek] = Xk >> 8, pe[Ck + ek] = 255 & Xk
          },
          Uk = !1 === this.useRecords ? yk : kk.progressiveRecords && !dk ? kk => {
            let Ck, Sk, Tk = Xk.transitions || (Xk.transitions = Object.create(null)),
              wk = qe++ - ek;
            for (let ik in kk)
              if ("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(ik)) {
                if (Ck = Tk[ik], Ck) Tk = Ck;
                else {
                  let Gk = Object.keys(kk),
                    Vk = Tk;
                  Tk = Xk.transitions;
                  let Yk = 0;
                  for (let kk = 0, ek = Gk.length; kk < ek; kk++) {
                    let ek = Gk[kk];
                    Ck = Tk[ek], Ck || (Ck = Tk[ek] = Object.create(null), Yk++), Tk = Ck
                  }
                  wk + ek + 1 == qe ? (qe--, nk(Tk, Gk, Yk)) : fk(Tk, Gk, wk, Yk), Sk = !0, Tk = Vk[ik]
                }
                Ak(kk[ik])
              } if (!Sk) {
              let Ck = Tk[Me];
              Ck ? pe[wk + ek] = Ck : fk(Tk, Object.keys(kk), wk, 0)
            }
          } : kk => {
            let ek, Ck = Xk.transitions || (Xk.transitions = Object.create(null)),
              Sk = 0;
            for (let Xk in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(Xk)) && (ek = Ck[Xk], ek || (ek = Ck[Xk] = Object.create(null), Sk++), Ck = ek);
            let Tk = Ck[Me];
            Tk ? Tk >= 96 && dk ? (pe[qe++] = 96 + (31 & (Tk -= 96)), pe[qe++] = Tk >> 5) : pe[qe++] = Tk : nk(Ck, Ck.__keys__ || Object.keys(kk), Sk);
            for (let Xk in kk)("function" !== typeof kk.hasOwnProperty || kk.hasOwnProperty(Xk)) && Ak(kk[Xk])
          },
          Rk = "function" == typeof this.useRecords && this.useRecords,
          lk = Rk ? kk => {
            Rk(kk) ? Uk(kk) : yk(kk)
          } : Uk,
          pk = kk => {
            let Ck;
            if (kk > 16777216) {
              if (kk - ek > le) throw new Error("Packed buffer would be larger than maximum buffer size");
              Ck = Math.min(le, 4096 * Math.round(Math.max((kk - ek) * (kk > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Ck = 1 + (Math.max(kk - ek << 2, pe.length - 1) >> 12) << 12;
            let Xk = new Ue(Ck);
            return fe = Xk.dataView || (Xk.dataView = new DataView(Xk.buffer, 0, Ck)), kk = Math.min(kk, pe.length), pe.copy ? pe.copy(Xk, 0, ek, kk) : Xk.set(pe.slice(ek, kk)), qe -= ek, ek = 0, Ze = Xk.length - 10, pe = Xk
          },
          nk = (kk, ek, Sk) => {
            let Tk = Xk.nextId;
            Tk || (Tk = 64), Tk < uk && this.shouldShareStructure && !this.shouldShareStructure(ek) ? (Tk = Xk.nextOwnId, Tk < Kk || (Tk = uk), Xk.nextOwnId = Tk + 1) : (Tk >= Kk && (Tk = uk), Xk.nextId = Tk + 1);
            let wk = ek.highByte = Tk >= 96 && dk ? Tk - 96 >> 5 : -1;
            kk[Me] = Tk, kk.__keys__ = ek, Xk[Tk - 64] = ek, Tk < uk ? (ek.isShared = !0, Xk.sharedLength = Tk - 63, Ck = !0, wk >= 0 ? (pe[qe++] = 96 + (31 & Tk), pe[qe++] = wk) : pe[qe++] = Tk) : (wk >= 0 ? (pe[qe++] = 213, pe[qe++] = 114, pe[qe++] = 96 + (31 & Tk), pe[qe++] = wk) : (pe[qe++] = 212, pe[qe++] = 114, pe[qe++] = Tk), Sk && (Jk += Pk * Sk), Qk.length >= Yk && (Qk.shift()[Me] = 0), Qk.push(kk), Ak(ek))
          },
          fk = (kk, Ck, Xk, Sk) => {
            let Tk = pe,
              wk = qe,
              ik = Ze,
              Gk = ek;
            pe = ne, qe = 0, ek = 0, pe || (ne = pe = new Ue(8192)), Ze = pe.length - 10, nk(kk, Ck, Sk), ne = pe;
            let Vk = qe;
            if (pe = Tk, qe = wk, Ze = ik, ek = Gk, Vk > 1) {
              let kk = qe + Vk - 1;
              kk > Ze && pk(kk);
              let Ck = Xk + ek;
              pe.copyWithin(Ck + Vk, Ck + 1, qe), pe.set(ne.slice(0, Vk), Ck), qe = kk
            } else pe[Xk + ek] = ne[0]
          },
          Zk = kk => {
            let Sk = ae(kk, pe, ek, qe, Xk, pk, ((kk, ek, Xk) => {
              if (Xk) return Ck = !0;
              qe = ek;
              let Sk = pe;
              return Ak(kk), xk(), Sk !== pe ? {
                position: qe,
                targetView: fe,
                target: pe
              } : qe
            }), this);
            if (0 === Sk) return lk(kk);
            qe = Sk
          }
      }
      useBuffer(kk) {
        pe = kk, fe = pe.dataView || (pe.dataView = new DataView(pe.buffer, pe.byteOffset, pe.byteLength)), qe = 0
      }
      set position(kk) {
        qe = kk
      }
      get position() {
        return qe
      }
      set buffer(kk) {
        pe = kk
      }
      get buffer() {
        return pe
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Le(kk, ek, Ck, Xk) {
      let Sk = kk.byteLength;
      if (Sk + 1 < 256) {
        var {
          target: Tk,
          position: wk
        } = Ck(4 + Sk);
        Tk[wk++] = 199, Tk[wk++] = Sk + 1
      } else if (Sk + 1 < 65536) {
        var {
          target: Tk,
          position: wk
        } = Ck(5 + Sk);
        Tk[wk++] = 200, Tk[wk++] = Sk + 1 >> 8, Tk[wk++] = Sk + 1 & 255
      } else {
        var {
          target: Tk,
          position: wk,
          targetView: ik
        } = Ck(7 + Sk);
        Tk[wk++] = 201, ik.setUint32(wk, Sk + 1), wk += 4
      }
      Tk[wk++] = 116, Tk[wk++] = ek, kk.buffer || (kk = new Uint8Array(kk)), Tk.set(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength), wk)
    }

    function ze(kk, ek) {
      let Ck = kk.byteLength;
      var Xk, Sk;
      if (Ck < 256) {
        var {
          target: Xk,
          position: Sk
        } = ek(Ck + 2);
        Xk[Sk++] = 196, Xk[Sk++] = Ck
      } else if (Ck < 65536) {
        var {
          target: Xk,
          position: Sk
        } = ek(Ck + 3);
        Xk[Sk++] = 197, Xk[Sk++] = Ck >> 8, Xk[Sk++] = 255 & Ck
      } else {
        var {
          target: Xk,
          position: Sk,
          targetView: Tk
        } = ek(Ck + 5);
        Xk[Sk++] = 198, Tk.setUint32(Sk, Ck), Sk += 4
      }
      Xk.set(kk, Sk)
    }

    function he(kk, ek, Ck, Xk) {
      let Sk = kk.length;
      switch (Sk) {
        case 1:
          ek[Ck++] = 212;
          break;
        case 2:
          ek[Ck++] = 213;
          break;
        case 4:
          ek[Ck++] = 214;
          break;
        case 8:
          ek[Ck++] = 215;
          break;
        case 16:
          ek[Ck++] = 216;
          break;
        default:
          Sk < 256 ? (ek[Ck++] = 199, ek[Ck++] = Sk) : Sk < 65536 ? (ek[Ck++] = 200, ek[Ck++] = Sk >> 8, ek[Ck++] = 255 & Sk) : (ek[Ck++] = 201, ek[Ck++] = Sk >> 24, ek[Ck++] = Sk >> 16 & 255, ek[Ck++] = Sk >> 8 & 255, ek[Ck++] = 255 & Sk)
      }
      return ek[Ck++] = Xk, ek.set(kk, Ck), Ck += Sk
    }

    function De(kk, ek, Ck) {
      if (be.length > 0) {
        fe.setUint32(be.position + kk, qe + Ck - be.position - kk), be.stringsPosition = qe - kk;
        let Xk = be;
        be = null, ek(Xk[0]), ek(Xk[1])
      }
    }

    function Ee(kk) {
      if (kk.Class) {
        if (!kk.pack && !kk.write) throw new Error("Extension has no pack or write function");
        if (kk.pack && !kk.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Pe.unshift(kk.Class), Je.unshift(kk)
      }! function(kk) {
        kk.unpack ? ck[kk.type] = kk.unpack : ck[kk.type] = kk
      }(kk)
    }

    function se(kk, ek) {
      return kk.isCompatible = kk => {
        let Ck = !kk || (ek.lastNamedStructuresLength || 0) === kk.length;
        return Ck || ek._mergeStructures(kk), Ck
      }, kk
    }
    Pe = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, yk], Je = [{
      pack(kk, ek, Ck) {
        let Xk = kk.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === kk.getMilliseconds()) && Xk >= 0 && Xk < 4294967296) {
          let {
            target: kk,
            targetView: Ck,
            position: Sk
          } = ek(6);
          kk[Sk++] = 214, kk[Sk++] = 255, Ck.setUint32(Sk, Xk)
        } else if (Xk > 0 && Xk < 4294967296) {
          let {
            target: Ck,
            targetView: Sk,
            position: Tk
          } = ek(10);
          Ck[Tk++] = 215, Ck[Tk++] = 255, Sk.setUint32(Tk, 4e6 * kk.getMilliseconds() + (Xk / 1e3 / 4294967296 | 0)), Sk.setUint32(Tk + 4, Xk)
        } else if (isNaN(Xk)) {
          if (this.onInvalidDate) return ek(0), Ck(this.onInvalidDate());
          let {
            target: kk,
            targetView: Xk,
            position: Sk
          } = ek(3);
          kk[Sk++] = 212, kk[Sk++] = 255, kk[Sk++] = 255
        } else {
          let {
            target: Ck,
            targetView: Sk,
            position: Tk
          } = ek(15);
          Ck[Tk++] = 199, Ck[Tk++] = 12, Ck[Tk++] = 255, Sk.setUint32(Tk, 1e6 * kk.getMilliseconds()), Sk.setBigInt64(Tk + 4, BigInt(Math.floor(Xk)))
        }
      }
    }, {
      pack(kk, ek, Ck) {
        if (this.setAsEmptyObject) return ek(0), Ck({});
        let Xk = Array.from(kk),
          {
            target: Sk,
            position: Tk
          } = ek(this.moreTypes ? 3 : 0);
        this.moreTypes && (Sk[Tk++] = 212, Sk[Tk++] = 115, Sk[Tk++] = 0), Ck(Xk)
      }
    }, {
      pack(kk, ek, Ck) {
        let {
          target: Xk,
          position: Sk
        } = ek(this.moreTypes ? 3 : 0);
        this.moreTypes && (Xk[Sk++] = 212, Xk[Sk++] = 101, Xk[Sk++] = 0), Ck([kk.name, kk.message, kk.cause])
      }
    }, {
      pack(kk, ek, Ck) {
        let {
          target: Xk,
          position: Sk
        } = ek(this.moreTypes ? 3 : 0);
        this.moreTypes && (Xk[Sk++] = 212, Xk[Sk++] = 120, Xk[Sk++] = 0), Ck([kk.source, kk.flags])
      }
    }, {
      pack(kk, ek) {
        this.moreTypes ? Le(kk, 16, ek) : ze(ye ? Buffer.from(kk) : new Uint8Array(kk), ek)
      }
    }, {
      pack(kk, ek) {
        let Ck = kk.constructor;
        Ck !== Re && this.moreTypes ? Le(kk, Xe.indexOf(Ck.name), ek) : ze(kk, ek)
      }
    }, {
      pack(kk, ek) {
        let {
          target: Ck,
          position: Xk
        } = ek(1);
        Ck[Xk] = 193
      }
    }];
    let Ie = new je({
      useRecords: !1
    });
    const te = Ie.pack,
      We = Ie.pack,
      He = je,
      {
        NEVER: ve,
        ALWAYS: me,
        DECIMAL_ROUND: Oe,
        DECIMAL_FIT: ge
      } = Ke,
      Ne = 512,
      Be = 1024,
      Fe = 2048;
    const kC = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!kk || "object" !== typeof kk) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Ck = new Zk(ek);
        let Xk;
        const Sk = kk => {
          let ek;
          Xk && (kk = Buffer.concat([Xk, kk]), Xk = void 0);
          try {
            ek = Ck.unpackMultiple(kk)
          } catch (Sk) {
            if (!Sk.incomplete) throw Sk;
            Xk = kk.slice(Sk.lastPosition), ek = Sk.values
          }
          return ek
        };
        return "function" === typeof kk[Symbol.iterator] ? function*() {
          for (const ek of kk) yield* Sk(ek)
        }() : "function" === typeof kk[Symbol.asyncIterator] ? async function*() {
          for await (const ek of kk) yield* Sk(ek)
        }(): void 0
      },
      eC = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (kk && "object" === typeof kk) {
          if ("function" === typeof kk[Symbol.iterator]) return function*(kk, ek) {
            const Ck = new je(ek);
            for (const Xk of kk) yield Ck.pack(Xk)
          }(kk, ek);
          if ("function" === typeof kk.then || "function" === typeof kk[Symbol.asyncIterator]) return async function*(kk, ek) {
            const Ck = new je(ek);
            for await (const Xk of kk) yield Ck.pack(Xk)
          }(kk, ek);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      CC = !1,
      XC = !0
  },
  14178: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      $changes: () => Jk,
      $childType: () => Pk,
      $decoder: () => Yk,
      $deleteByIndex: () => Kk,
      $encoder: () => Vk,
      $filter: () => dk,
      $getByIndex: () => uk,
      $numFields: () => fk,
      $refId: () => ik,
      $track: () => Gk,
      $values: () => Uk,
      ArraySchema: () => XX,
      Callbacks: () => XS,
      ChangeTree: () => qC,
      CollectionSchema: () => TX,
      Decoder: () => OX,
      Encoder: () => WX,
      FieldBuilder: () => GX,
      MapSchema: () => oX,
      Metadata: () => Oe,
      OPERATION: () => Sk,
      Reflection: () => FX,
      ReflectionField: () => NX,
      ReflectionType: () => BX,
      Root: () => bX,
      Schema: () => aX,
      SetSchema: () => wX,
      StateCallbackStrategy: () => CS,
      StateView: () => zX,
      StreamSchema: () => iX,
      TypeContext: () => se,
      createPool: () => oS,
      decode: () => Ae,
      decodeKeyValueOperation: () => NC,
      decodeSchemaOperation: () => gC,
      defineCustomTypes: () => le,
      defineTypes: () => nX,
      deprecated: () => lX,
      dumpChanges: () => ZX,
      encode: () => Ce,
      encodeArray: () => DC,
      encodeIndexedEntry: () => zC,
      encodeKeyValueOperation: () => hC,
      encodeMapEntry: () => LC,
      encodeSchemaOperation: () => jC,
      hd: () => JX,
      fullStateOnly: () => AX,
      getDecoderStateCallbacks: () => kS,
      getEncodeDescriptor: () => eC,
      getRawChangesCallback: () => eS,
      isBuilder: () => VX,
      patchOnly: () => cX,
      registerType: () => Re,
      schema: () => fX,
      t: () => KX,
      type: () => yX,
      unreliable: () => xX,
      view: () => PX
    });
    const Xk = 255;
    var Sk;

    function Tk(kk) {
      Object.defineProperty(kk, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(kk) {
      kk[kk.ADD = 128] = "ADD", kk[kk.REPLACE = 0] = "REPLACE", kk[kk.DELETE = 64] = "DELETE", kk[kk.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", kk[kk.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", kk[kk.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", kk[kk.CLEAR = 10] = "CLEAR", kk[kk.REVERSE = 15] = "REVERSE", kk[kk.MOVE = 32] = "MOVE", kk[kk.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", kk[kk.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Sk || (Sk = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const wk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const kk = "colyseus.symbolRegistry",
        ek = wk[kk] || (wk[kk] = Object.create(null));
      Symbol.for = function(kk) {
        return ek[kk] || (ek[kk] = Symbol(kk))
      }, Symbol.keyFor = function(kk) {
        for (const Ck in ek)
          if (ek[Ck] === kk) return Ck
      }
    }
    const ik = Symbol.for("$refId"),
      Gk = "~track",
      Vk = "~encoder",
      Yk = "~decoder",
      dk = "~filter",
      uk = "~getByIndex",
      Kk = "~deleteByIndex",
      Qk = "~resyncPrune",
      Jk = Symbol.for("$changes"),
      Pk = Symbol.for("$childType"),
      xk = Symbol.for("$proxyTarget"),
      ck = "~onEncodeEnd",
      Ak = "~reset",
      yk = "~onDecodeEnd",
      Uk = Symbol.for("$values"),
      Rk = "~builder",
      lk = "~descriptors",
      pk = "~__encodeDescriptor",
      nk = "~encoders",
      fk = "~__numFields",
      Zk = "~__refTypeFieldIndexes",
      ak = "~__viewFieldIndexes",
      qk = "$__fieldIndexesByViewTag",
      bk = "~__unreliableFieldIndexes",
      rk = "~__patchOnlyFieldIndexes",
      Mk = "~__fullSyncSkipIndexes",
      jk = "~__fullStateOnlyFieldIndexes",
      Lk = "~__streamFieldIndexes",
      zk = "~__streamPriorities";
    let hk;
    try {
      hk = new TextEncoder
    } catch (TS) {}
    const Dk = new ArrayBuffer(8),
      Ek = new Int32Array(Dk),
      sk = new Float32Array(Dk),
      Ik = new Float64Array(Dk),
      tk = new BigInt64Array(Dk),
      Wk = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(kk, ek) {
        for (var Ck = 0, Xk = 0, Sk = 0, Tk = kk.length; Sk < Tk; Sk++)(Ck = kk.charCodeAt(Sk)) < 128 ? Xk += 1 : Ck < 2048 ? Xk += 2 : Ck < 55296 || Ck >= 57344 ? Xk += 3 : (Sk++, Xk += 4);
        return Xk
      };

    function Hk(kk, ek, Ck) {
      for (var Xk = 0, Sk = 0, Tk = ek.length; Sk < Tk; Sk++)(Xk = ek.charCodeAt(Sk)) < 128 ? kk[Ck.offset++] = Xk : Xk < 2048 ? (kk[Ck.offset] = 192 | Xk >> 6, kk[Ck.offset + 1] = 128 | 63 & Xk, Ck.offset += 2) : Xk < 55296 || Xk >= 57344 ? (kk[Ck.offset] = 224 | Xk >> 12, kk[Ck.offset + 1] = 128 | Xk >> 6 & 63, kk[Ck.offset + 2] = 128 | 63 & Xk, Ck.offset += 3) : (Sk++, Xk = 65536 + ((1023 & Xk) << 10 | 1023 & ek.charCodeAt(Sk)), kk[Ck.offset] = 240 | Xk >> 18, kk[Ck.offset + 1] = 128 | Xk >> 12 & 63, kk[Ck.offset + 2] = 128 | Xk >> 6 & 63, kk[Ck.offset + 3] = 128 | 63 & Xk, Ck.offset += 4)
    }

    function vk(kk, ek, Ck) {
      kk[Ck.offset++] = 255 & ek
    }

    function mk(kk, ek, Ck) {
      kk[Ck.offset++] = 255 & ek, kk[Ck.offset++] = ek >> 8 & 255
    }

    function Ok(kk, ek, Ck) {
      kk[Ck.offset++] = 255 & ek, kk[Ck.offset++] = ek >> 8 & 255
    }

    function gk(kk, ek, Ck) {
      kk[Ck.offset++] = 255 & ek, kk[Ck.offset++] = ek >> 8 & 255, kk[Ck.offset++] = ek >> 16 & 255, kk[Ck.offset++] = ek >> 24 & 255
    }

    function Nk(kk, ek, Ck) {
      const Xk = ek >> 24,
        Sk = ek >> 16,
        Tk = ek >> 8,
        wk = ek;
      kk[Ck.offset++] = 255 & wk, kk[Ck.offset++] = 255 & Tk, kk[Ck.offset++] = 255 & Sk, kk[Ck.offset++] = 255 & Xk
    }

    function Bk(kk, ek, Ck) {
      const Xk = Math.floor(ek / Math.pow(2, 32));
      Nk(kk, ek >>> 0, Ck), Nk(kk, Xk, Ck)
    }

    function Fk(kk, ek, Ck) {
      const Xk = ek / Math.pow(2, 32) | 0;
      Nk(kk, ek >>> 0, Ck), Nk(kk, Xk, Ck)
    }

    function ke(kk, ek, Ck) {
      sk[0] = ek, gk(kk, Ek[0], Ck)
    }

    function ee(kk, ek, Ck) {
      Ik[0] = ek, gk(kk, Ek[0], Ck), gk(kk, Ek[1], Ck)
    }
    const Ce = {
        int8: vk,
        uint8: function(kk, ek, Ck) {
          kk[Ck.offset++] = 255 & ek
        },
        int16: mk,
        uint16: Ok,
        int32: gk,
        uint32: Nk,
        int64: Bk,
        uint64: Fk,
        bigint64: function(kk, ek, Ck) {
          tk[0] = BigInt.asIntN(64, ek), gk(kk, Ek[0], Ck), gk(kk, Ek[1], Ck)
        },
        biguint64: function(kk, ek, Ck) {
          tk[0] = BigInt.asIntN(64, ek), gk(kk, Ek[0], Ck), gk(kk, Ek[1], Ck)
        },
        float32: ke,
        float64: ee,
        boolean: function(kk, ek, Ck) {
          kk[Ck.offset++] = ek ? 1 : 0
        },
        string: function(kk, ek, Ck) {
          ek || (ek = "");
          let Xk = Wk(ek, "utf8"),
            Sk = 0;
          if (Xk < 32) kk[Ck.offset++] = 160 | Xk, Sk = 1;
          else if (Xk < 256) kk[Ck.offset++] = 217, kk[Ck.offset++] = Xk, Sk = 2;
          else if (Xk < 65536) kk[Ck.offset++] = 218, Ok(kk, Xk, Ck), Sk = 3;
          else {
            if (!(Xk < 4294967296)) throw new Error("String too long");
            kk[Ck.offset++] = 219, Nk(kk, Xk, Ck), Sk = 5
          }
          return Hk(kk, ek, Ck), Sk + Xk
        },
        number: function kk(ek, Ck, Xk) {
          return isNaN(Ck) ? kk(ek, 0, Xk) : isFinite(Ck) ? Ck !== (0 | Ck) ? Math.abs(Ck) <= 34028235e31 && (sk[0] = Ck, Math.abs(Math.abs(sk[0]) - Math.abs(Ck)) < 1e-4) ? (ek[Xk.offset++] = 202, ke(ek, Ck, Xk), 5) : (ek[Xk.offset++] = 203, ee(ek, Ck, Xk), 9) : Ck >= 0 ? Ck < 128 ? (ek[Xk.offset++] = 255 & Ck, 1) : Ck < 256 ? (ek[Xk.offset++] = 204, ek[Xk.offset++] = 255 & Ck, 2) : Ck < 65536 ? (ek[Xk.offset++] = 205, Ok(ek, Ck, Xk), 3) : Ck < 4294967296 ? (ek[Xk.offset++] = 206, Nk(ek, Ck, Xk), 5) : (ek[Xk.offset++] = 207, Fk(ek, Ck, Xk), 9) : Ck >= -32 ? (ek[Xk.offset++] = 224 | Ck + 32, 1) : Ck >= -128 ? (ek[Xk.offset++] = 208, vk(ek, Ck, Xk), 2) : Ck >= -32768 ? (ek[Xk.offset++] = 209, mk(ek, Ck, Xk), 3) : Ck >= -2147483648 ? (ek[Xk.offset++] = 210, gk(ek, Ck, Xk), 5) : (ek[Xk.offset++] = 211, Bk(ek, Ck, Xk), 9) : kk(ek, Ck > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Xk)
        },
        utf8Write: Hk,
        utf8Length: Wk
      },
      Xe = new ArrayBuffer(8),
      Se = new Int32Array(Xe),
      oe = new Float32Array(Xe),
      Te = new Float64Array(Xe),
      we = new BigUint64Array(Xe),
      ie = new BigInt64Array(Xe);

    function Ge(kk, ek, Ck) {
      Ck > kk.length - ek.offset && (Ck = kk.length - ek.offset);
      for (var Xk = "", Sk = 0, Tk = ek.offset, wk = ek.offset + Ck; Tk < wk; Tk++) {
        var ik = kk[Tk];
        if (0 !== (128 & ik))
          if (192 !== (224 & ik))
            if (224 !== (240 & ik)) {
              if (240 !== (248 & ik)) {
                console.error("decode.utf8Read(): Invalid byte " + ik + " at offset " + Tk + ". Skip to end of string: " + (ek.offset + Ck));
                break
              }(Sk = (7 & ik) << 18 | (63 & kk[++Tk]) << 12 | (63 & kk[++Tk]) << 6 | 63 & kk[++Tk]) >= 65536 ? (Sk -= 65536, Xk += String.fromCharCode(55296 + (Sk >>> 10), 56320 + (1023 & Sk))) : Xk += String.fromCharCode(Sk)
            } else Xk += String.fromCharCode((15 & ik) << 12 | (63 & kk[++Tk]) << 6 | 63 & kk[++Tk]);
        else Xk += String.fromCharCode((31 & ik) << 6 | 63 & kk[++Tk]);
        else Xk += String.fromCharCode(ik)
      }
      return ek.offset += Ck, Xk
    }

    function Ve(kk, ek) {
      return Ye(kk, ek) << 24 >> 24
    }

    function Ye(kk, ek) {
      return kk[ek.offset++]
    }

    function de(kk, ek) {
      return ue(kk, ek) << 16 >> 16
    }

    function ue(kk, ek) {
      return kk[ek.offset++] | kk[ek.offset++] << 8
    }

    function Ke(kk, ek) {
      return kk[ek.offset++] | kk[ek.offset++] << 8 | kk[ek.offset++] << 16 | kk[ek.offset++] << 24
    }

    function Qe(kk, ek) {
      return Ke(kk, ek) >>> 0
    }

    function Je(kk, ek) {
      return Se[0] = Ke(kk, ek), oe[0]
    }

    function Pe(kk, ek) {
      return Se[0] = Ke(kk, ek), Se[1] = Ke(kk, ek), Te[0]
    }

    function xe(kk, ek) {
      const Ck = Qe(kk, ek);
      return Ke(kk, ek) * Math.pow(2, 32) + Ck
    }

    function ce(kk, ek) {
      const Ck = Qe(kk, ek);
      return Qe(kk, ek) * Math.pow(2, 32) + Ck
    }
    const Ae = {
        utf8Read: Ge,
        int8: Ve,
        uint8: Ye,
        int16: de,
        uint16: ue,
        int32: Ke,
        uint32: Qe,
        float32: Je,
        float64: Pe,
        int64: xe,
        uint64: ce,
        bigint64: function(kk, ek) {
          return Se[0] = Ke(kk, ek), Se[1] = Ke(kk, ek), ie[0]
        },
        biguint64: function(kk, ek) {
          return Se[0] = Ke(kk, ek), Se[1] = Ke(kk, ek), we[0]
        },
        boolean: function(kk, ek) {
          return Ye(kk, ek) > 0
        },
        string: function(kk, ek) {
          const Ck = kk[ek.offset++];
          let Xk;
          return Ck < 192 ? Xk = 31 & Ck : 217 === Ck ? Xk = Ye(kk, ek) : 218 === Ck ? Xk = ue(kk, ek) : 219 === Ck && (Xk = Qe(kk, ek)), Ge(kk, ek, Xk)
        },
        number: function(kk, ek) {
          const Ck = kk[ek.offset++];
          return Ck < 128 ? Ck : 202 === Ck ? Je(kk, ek) : 203 === Ck ? Pe(kk, ek) : 204 === Ck ? Ye(kk, ek) : 205 === Ck ? ue(kk, ek) : 206 === Ck ? Qe(kk, ek) : 207 === Ck ? ce(kk, ek) : 208 === Ck ? Ve(kk, ek) : 209 === Ck ? de(kk, ek) : 210 === Ck ? Ke(kk, ek) : 211 === Ck ? xe(kk, ek) : Ck > 223 ? -1 * (255 - Ck + 1) : void 0
        },
        stringCheck: function(kk, ek) {
          const Ck = kk[ek.offset];
          return Ck < 192 && Ck > 160 || 217 === Ck || 218 === Ck || 219 === Ck
        }
      },
      ye = {},
      Ue = new Map;

    function Re(kk, ek) {
      ek.constructor && (Object.prototype.hasOwnProperty.call(ek, "constructor") && null == ek.constructor[Symbol.metadata] && Tk(ek.constructor), Ue.set(ek.constructor, kk), ye[kk] = ek), ek.encode && (Ce[kk] = ek.encode), ek.decode && (Ae[kk] = ek.decode)
    }

    function le(kk) {
      for (const ek in kk) Re(ek, kk[ek]);
      return kk => yX(kk)
    }
    const pe = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function ne() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function fe(kk) {
      return kk._stream ??= ne()
    }

    function Ze(kk, ek, Ck) {
      0 === ek.activeViews.size && fe(kk).broadcastPending.add(Ck)
    }

    function ae(kk, ek, Ck, Xk) {
      const Tk = kk._stream;
      if (void 0 === Tk) return !0;
      let wk = !1;
      return Tk.broadcastPending.delete(Xk) ? wk = !0 : Tk.sentBroadcast.delete(Xk) && Tk.broadcastDeletes.add(Xk), ek.forEachActiveView((kk => {
        const ek = Tk.pendingByView.get(kk.id);
        if (ek?.has(Xk)) return ek.delete(Xk), void(wk = !0);
        const ik = Tk.sentByView.get(kk.id);
        if (ik?.has(Xk)) {
          ik.delete(Xk);
          let ek = kk.changes.get(Ck);
          void 0 === ek && (ek = new Map, kk.changes.set(Ck, ek)), ek.set(Xk, Sk.DELETE)
        }
      })), wk
    }

    function qe(kk, ek) {
      const Ck = kk._stream?.pendingByView;
      if (void 0 === Ck) return !1;
      for (const [Xk, Sk] of Ck)
        if (Sk.size > 0 && void 0 !== ek.activeViews.get(Xk)?.deref()) return !0;
      return !1
    }

    function be(kk) {
      const ek = kk._stream;
      return void 0 !== ek && (ek.broadcastPending.size > 0 || ek.broadcastDeletes.size > 0)
    }

    function re(kk, ek, Ck) {
      const Xk = fe(kk);
      let Sk = Xk.pendingByView.get(ek);
      void 0 === Sk && (Sk = new Set, Xk.pendingByView.set(ek, Sk)), Sk.add(Ck)
    }

    function Me(kk, ek) {
      const Ck = kk._stream;
      void 0 !== Ck && (Ck.pendingByView.delete(ek), Ck.sentByView.delete(ek), Ck.priorityByView?.delete(ek))
    }
    const je = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Le(kk) {
      if (null == kk || "object" !== typeof kk) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: ek,
        max: Ck
      } = kk;
      if ("number" !== typeof ek || "number" !== typeof Ck || !(Ck > ek) || !Number.isFinite(ek) || !Number.isFinite(Ck)) throw new Error(`t.quantized(): require finite min < max (got min=${ek}, max=${Ck}).`);
      const Xk = kk.bits ?? 16;
      if (8 !== Xk && 16 !== Xk && 32 !== Xk) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Xk}).`);
      const Sk = kk.mode ?? "clamp";
      if ("clamp" !== Sk && "wrap" !== Sk) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Sk)}).`);
      const Tk = "wrap" === Sk,
        wk = Math.pow(2, Xk);
      return {
        min: ek,
        max: Ck,
        bits: Xk,
        wrap: Tk,
        wire: je[Xk],
        range: Ck - ek,
        span: Tk ? wk : ek === -Ck ? wk - 2 : wk - 1
      }
    }

    function ze(kk) {
      return null !== kk && "object" === typeof kk && void 0 !== kk.quantized
    }

    function he(kk, ek) {
      if (kk.wrap) {
        if (!Number.isFinite(ek)) return 0;
        const Ck = kk.range;
        let Xk = (ek - kk.min) % Ck;
        Xk < 0 && (Xk += Ck);
        const Sk = kk.span;
        return Math.floor(Xk / Ck * Sk + .5) % Sk
      }
      if (ek !== ek) return 0;
      const Ck = ek < kk.min ? kk.min : ek > kk.max ? kk.max : ek;
      return Math.floor((Ck - kk.min) / kk.range * kk.span + .5)
    }

    function De(kk, ek) {
      return kk.min + ek / kk.span * kk.range
    }

    function Ee(kk) {
      const ek = Ce[kk.wire];
      return (Ck, Xk, Sk) => ek(Ck, he(kk, Xk), Sk)
    }
    class se {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(kk) {
        const ek = Object.getPrototypeOf(kk);
        if (ek !== aX) {
          let Ck = se.inheritedTypes.get(ek);
          Ck || (Ck = new Set, se.inheritedTypes.set(ek, Ck)), Ck.add(kk)
        }
      }
      static cache(kk) {
        let ek = se.cachedContexts.get(kk);
        return ek || (ek = new se(kk), se.cachedContexts.set(kk, ek)), ek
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(kk) && (this.types[ek] = kk, null == kk[Symbol.metadata] && Oe.initialize(kk), this.schemas.set(kk, ek), !0)
      }
      getTypeId(kk) {
        return this.schemas.get(kk)
      }
      discoverTypes(kk) {
        if (!this.add(kk)) return;
        se.inheritedTypes.get(kk)?.forEach((kk => {
          this.discoverTypes(kk)
        }));
        let ek = kk;
        for (;
          (ek = Object.getPrototypeOf(ek)) && ek !== aX && ek !== Function.prototype;) this.discoverTypes(ek);
        const Ck = kk[Symbol.metadata];
        (Ck[ak] || Ck[Lk]) && (this.hasFilters = !0);
        for (const Xk in Ck) {
          const kk = Ck[Xk].type;
          if ("string" !== typeof kk && !ze(kk))
            if ("function" === typeof kk) this.discoverTypes(kk);
            else {
              const ek = Object.values(kk)[0];
              if ("string" === typeof ek) continue;
              this.discoverTypes(ek)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Ie(kk) {
      const ek = We(kk);
      return ek ? {
        complexTypeKlass: ye[ek],
        childType: kk[ek]
      } : {
        complexTypeKlass: !1,
        childType: kk
      }
    }

    function te(kk, ek) {
      const Ck = He(kk),
        Xk = We(Ck),
        Sk = Xk && We(Ck[Xk]);
      if (Sk) throw new Error(`${ek?`${ek}: `:""}@colyseus/schema: nested collections are not supported ("${Xk}" of "${Sk}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Sk} in a Schema class.`);
      return Ck
    }

    function We(kk) {
      return "object" === typeof kk && null !== kk ? Object.keys(kk).find((kk => void 0 !== ye[kk])) : void 0
    }

    function He(kk) {
      if ("object" !== typeof kk || null === kk) return kk;
      if (Array.isArray(kk)) return {
        array: He(kk[0])
      };
      const ek = function(kk) {
        const ek = Object.keys(kk),
          Ck = ek.filter((kk => /\d+/.test(kk)));
        if (Ck.length > 0 && Ck.length === ek.length / 2 && kk[kk[Ck[0]]] == Ck[0]) return "number";
        if (ek.length > 0 && ek.every((ek => kk[ek] === ek))) return "string"
      }(kk);
      if (ek) return ek;
      if (ze(kk)) return "string" === typeof kk.quantized.wire ? kk : {
        quantized: Le(kk.quantized)
      };
      if (void 0 !== kk.type) return He(kk.type);
      const Ck = We(kk);
      return Ck && (kk[Ck] = He(kk[Ck])), kk
    }
    const ve = [Zk, bk, rk, Mk, jk, Lk, nk];

    function me(kk, ek, Ck) {
      kk[ek] || Object.defineProperty(kk, ek, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), kk[ek].push(Ck)
    }
    const Oe = {
        addField(kk, ek, Ck, Xk, Sk) {
          if (ek >= 63) throw new Error(`Can't define field '${Ck}'.\nSchema instances may only have up to 63 fields.`);
          kk[ek] = Object.assign(kk[ek] || {}, {
            type: Xk,
            index: ek,
            name: Ck
          }), Object.defineProperty(kk, lk, {
            value: kk[lk] || {},
            enumerable: !1,
            configurable: !0
          }), kk[lk][Ck] = Sk || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(kk, fk, {
            value: ek,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(kk, Ck, {
            value: ek,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof kk[ek].type || ze(kk[ek].type) || (void 0 === kk[Zk] && Object.defineProperty(kk, Zk, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), kk[Zk].push(ek));
          const Tk = kk[ek].type;
          if (Tk && "object" === typeof Tk && void 0 !== Tk.stream) {
            if (void 0 !== Tk.array) throw new Error(pe);
            kk[ek].stream = !0, kk[Lk] || Object.defineProperty(kk, Lk, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), kk[Lk].includes(ek) || kk[Lk].push(ek);
            const Sk = Xk?.priority;
            "function" === typeof Sk && Oe.setStreamPriority(kk, Ck, Sk)
          }
        },
        setTag(kk, ek, Ck) {
          const Xk = kk[ek];
          if (kk[Xk].tag = Ck, kk[ak] || (Object.defineProperty(kk, ak, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(kk, qk, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), kk[ak].push(Xk), Ck < 0) kk[qk][Ck] || (kk[qk][Ck] = []), kk[qk][Ck].push(Xk);
          else
            for (let Sk = Ck; Sk > 0; Sk &= Sk - 1) {
              const ek = Sk & -Sk;
              kk[qk][ek] || (kk[qk][ek] = []), kk[qk][ek].push(Xk)
            }
        },
        setUnreliable(kk, ek) {
          const Ck = kk[ek];
          if ("string" !== typeof kk[Ck].type) throw new Error(`@unreliable cannot be applied to ref-type field "${ek}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          kk[Ck].unreliable = !0, kk[bk] || Object.defineProperty(kk, bk, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[bk].push(Ck)
        },
        setPatchOnly(kk, ek) {
          const Ck = kk[ek];
          if (kk[Ck].fullStateOnly) throw new Error(`field "${ek}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          kk[Ck].patchOnly = !0, me(kk, rk, Ck), me(kk, Mk, Ck)
        },
        setDeprecated(kk, ek) {
          const Ck = kk[ek];
          kk[Ck].deprecated = !0, me(kk, Mk, Ck), Object.defineProperty(kk, Ck, {
            value: kk[Ck],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(kk, ek) {
          const Ck = kk[ek];
          if (kk[Ck].patchOnly) throw new Error(`field "${ek}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          kk[Ck].fullStateOnly = !0, me(kk, jk, Ck)
        },
        setStream(kk, ek) {
          const Ck = kk[ek];
          kk[Ck].stream = !0, kk[Lk] || Object.defineProperty(kk, Lk, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[Lk].push(Ck)
        },
        setStreamPriority(kk, ek, Ck) {
          const Xk = kk[ek];
          kk[zk] || Object.defineProperty(kk, zk, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), kk[zk][Xk] = Ck
        },
        getStreamPriority: (kk, ek) => kk?.[zk]?.[ek],
        defineField(kk, ek, Ck, Xk, Sk) {
          const Tk = te(Sk, `${kk.name}.${Xk}`),
            {
              complexTypeKlass: wk,
              childType: ik
            } = Ie(Tk);
          Oe.addField(ek, Ck, Xk, Tk, RX(Xk, Ck, ik, wk)), ek[lk][Xk] && Object.defineProperty(kk.prototype, Xk, ek[lk][Xk]), ("string" === typeof Tk || ze(Tk)) && (ek[nk] || Object.defineProperty(ek, nk, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ek[nk][Ck] = "string" === typeof Tk ? Ce[Tk] : Ee(Tk.quantized))
        },
        setFields(kk, ek) {
          const Ck = kk.prototype.constructor;
          se.register(Ck);
          const Xk = Object.getPrototypeOf(Ck),
            Sk = Xk && Xk[Symbol.metadata],
            Tk = Oe.initialize(Ck);
          Ck[Gk] || (Ck[Gk] = aX[Gk]), Ck[Vk] || (Ck[Vk] = aX[Vk]), Ck[Yk] || (Ck[Yk] = aX[Yk]), Ck.prototype.toJSON || (Ck.prototype.toJSON = aX.prototype.toJSON);
          let wk = Tk[fk] ?? (Sk && Sk[fk]) ?? -1;
          wk++, Tk[nk] || Object.defineProperty(Tk, nk, {
            value: Sk?.[nk] ? [...Sk[nk]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const ik in ek) {
            if (void 0 !== Tk[ik]) throw new Error(`@colyseus/schema: Duplicate '${ik}' definition on '${Ck.name||"(anonymous)"}'.`);
            Oe.defineField(Ck, Tk, wk, ik, ek[ik]), wk++
          }
          return kk
        },
        isDeprecated: (kk, ek) => !0 === kk[ek].deprecated,
        initialize(kk) {
          const ek = Object.getPrototypeOf(kk),
            Ck = ek[Symbol.metadata];
          let Xk = kk[Symbol.metadata] ?? Object.create(null);
          if (ek !== aX && Xk === Ck && (Xk = Object.create(null), Ck)) {
            Object.setPrototypeOf(Xk, Ck), Object.defineProperty(Xk, fk, {
              value: Ck[fk],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Ck[ak] && (Object.defineProperty(Xk, ak, {
              value: [...Ck[ak]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Xk, qk, {
              value: {
                ...Ck[qk]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const kk of ve) {
              const ek = Ck[kk];
              void 0 !== ek && Object.defineProperty(Xk, kk, {
                value: [...ek],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Xk, lk, {
              value: {
                ...Ck[lk]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(kk, Symbol.metadata, {
            value: Xk,
            writable: !1,
            configurable: !0
          }), Xk
        },
        isValidInstance: kk => kk.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(kk.constructor[Symbol.metadata], fk),
        getFields(kk) {
          const ek = kk[Symbol.metadata],
            Ck = {};
          for (let Xk = 0; Xk <= ek[fk]; Xk++) Ck[ek[Xk].name] = ek[Xk].type;
          return Ck
        },
        hasViewTagAtIndex: (kk, ek) => kk?.[ak]?.includes(ek),
        hasUnreliableAtIndex: (kk, ek) => kk?.[bk]?.includes(ek),
        hasPatchOnlyAtIndex: (kk, ek) => kk?.[rk]?.includes(ek),
        hasFullStateOnlyAtIndex: (kk, ek) => kk?.[jk]?.includes(ek),
        hasStreamAtIndex: (kk, ek) => kk?.[Lk]?.includes(ek)
      },
      ge = (kk, ek, Ck) => kk(ek, Ck);
    class Ne {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(kk) {
        this.ops = new Uint8Array(Math.max(kk + 1, 1))
      }
      record(kk, ek) {
        const Ck = this.ops[kk];
        0 === Ck ? this.ops[kk] = ek : (Ck === Sk.DELETE || Ck === Sk.ADD && ek === Sk.DELETE_AND_ADD) && (this.ops[kk] = Sk.DELETE_AND_ADD), kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      recordDelete(kk, ek) {
        this.ops[kk] = ek, kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      recordRaw(kk, ek) {
        this.record(kk, ek)
      }
      operationAt(kk) {
        const ek = this.ops[kk];
        return 0 === ek ? void 0 : ek
      }
      setOperationAt(kk, ek) {
        this.ops[kk] = ek
      }
      forEach(kk) {
        this.forEachWithCtx(kk, ge)
      }
      forEachWithCtx(kk, ek) {
        let Ck = this.dirtyLow,
          Xk = this.dirtyHigh;
        const Sk = this.ops;
        for (; 0 !== Ck;) {
          const Xk = Ck & -Ck,
            Tk = 31 - Math.clz32(Xk);
          Ck ^= Xk, ek(kk, Tk, Sk[Tk])
        }
        for (; 0 !== Xk;) {
          const Ck = Xk & -Xk,
            Tk = 31 - Math.clz32(Ck) + 32;
          Xk ^= Ck, ek(kk, Tk, Sk[Tk])
        }
      }
      size() {
        return Fe(this.dirtyLow) + Fe(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Be {
      qL = new Map;
      pureOps = [];
      record(kk, ek) {
        const Ck = this.qL.get(kk);
        void 0 === Ck ? this.qL.set(kk, ek) : (Ck === Sk.DELETE || Ck === Sk.ADD && ek === Sk.DELETE_AND_ADD) && this.qL.set(kk, Sk.DELETE_AND_ADD)
      }
      recordDelete(kk, ek) {
        this.qL.set(kk, ek)
      }
      recordRaw(kk, ek) {
        this.qL.set(kk, ek)
      }
      recordPure(kk) {
        this.pureOps.push([this.qL.size, kk])
      }
      operationAt(kk) {
        return this.qL.get(kk)
      }
      setOperationAt(kk, ek) {
        this.qL.has(kk) && this.qL.set(kk, ek)
      }
      forEach(kk) {
        this.forEachWithCtx(kk, ge)
      }
      forEachWithCtx(kk, ek) {
        const Ck = this.pureOps;
        if (Ck.length > 0) {
          let Xk = 0,
            Sk = 0;
          for (const [Tk, wk] of this.qL) {
            for (; Xk < Ck.length && Ck[Xk][0] <= Sk;) {
              const Sk = Ck[Xk++][1];
              ek(kk, -Sk, Sk)
            }
            ek(kk, Tk, wk), Sk++
          }
          for (; Xk < Ck.length;) {
            const Sk = Ck[Xk++][1];
            ek(kk, -Sk, Sk)
          }
        } else
          for (const [Xk, Sk] of this.qL) ek(kk, Xk, Sk)
      }
      size() {
        return this.qL.size + this.pureOps.length
      }
      has() {
        return this.qL.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.qL.clear(), this.pureOps.length = 0
      }
      shift(kk) {
        const ek = new Map;
        for (const [Ck, Xk] of this.qL) ek.set(Ck + kk, Xk);
        this.qL = ek
      }
    }

    function Fe(kk) {
      return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
    }

    function kC(kk) {
      if (void 0 === kk) return 0;
      let ek = 0;
      for (let Ck = 0, Xk = kk.length; Ck < Xk; Ck++) {
        const Xk = kk[Ck];
        Xk < 32 && (ek |= 1 << Xk)
      }
      return ek
    }

    function eC(kk) {
      const ek = kk.constructor;
      if (Object.prototype.hasOwnProperty.call(ek, pk)) return ek[pk];
      const Ck = ek[Symbol.metadata],
        Xk = Oe.isValidInstance(kk),
        Sk = (Ck?.[ak]?.length ?? 0) > 0,
        Tk = function(kk) {
          const ek = [],
            Ck = [],
            Xk = [],
            Sk = [],
            Tk = kk?.[fk];
          if (void 0 === Tk) return {
            names: ek,
            types: Ck,
            tags: Xk,
            encoders: Sk
          };
          const wk = kk[nk];
          for (let ik = 0; ik <= Tk; ik++) {
            const Tk = kk[ik];
            void 0 !== Tk ? (ek[ik] = Tk.name, Ck[ik] = Tk.type, Xk[ik] = Tk.tag, Sk[ik] = wk?.[ik]) : (ek[ik] = void 0, Ck[ik] = void 0, Xk[ik] = void 0, Sk[ik] = void 0)
          }
          return {
            names: ek,
            types: Ck,
            tags: Xk,
            encoders: Sk
          }
        }(Ck),
        wk = Xk && !Sk ? void 0 : ek[dk],
        ik = {
          encoder: ek[Vk],
          filter: wk,
          metadata: Ck,
          isSchema: Xk,
          filterBitmask: Xk ? kC(Ck?.[ak]) : 0,
          hasAnyFullStateOnly: (Ck?.[jk]?.length ?? 0) > 0,
          hasAnyUnreliable: (Ck?.[bk]?.length ?? 0) > 0,
          hasAnyStream: (Ck?.[Lk]?.length ?? 0) > 0,
          hasAnyView: Sk,
          fullStateOnlyBitmask: kC(Ck?.[jk]),
          unreliableBitmask: kC(Ck?.[bk]),
          streamBitmask: kC(Ck?.[Lk]),
          names: Tk.names,
          types: Tk.types,
          tags: Tk.tags,
          encoders: Tk.encoders
        };
      return Object.defineProperty(ek, pk, {
        value: ik,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), ik
    }

    function CC(kk, ek) {
      if (void 0 !== kk.parentRef && ek(kk.parentRef, kk._parentIndex)) return !0;
      for (let Ck = kk.extraParents; void 0 !== Ck; Ck = Ck.next)
        if (ek(Ck.ref, Ck.index)) return !0;
      return !1
    }
    const XC = (kk, ek) => {
        kk.isFieldUnreliable(ek) ? kk.ensureUnreliableRecorder().record(ek, Sk.ADD) : kk.record(ek, Sk.ADD)
      },
      SC = (kk, ek) => kk(ek);

    function oC(kk, ek, Ck) {
      const Xk = kk.refTarget;
      if (void 0 !== Xk[Pk]) {
        if (kk.isPatchOnly) return;
        if (Array.isArray(Xk.items)) {
          const kk = Xk.items;
          for (let Xk = 0, Sk = kk.length; Xk < Sk; Xk++) void 0 !== kk[Xk] && Ck(ek, Xk)
        } else if (void 0 !== Xk.journal)
          for (const [kk, Sk] of Xk.journal.keyByIndex) Xk.$items.has(Sk) && Ck(ek, kk);
        else if (void 0 !== Xk.$items)
          for (const kk of Xk.$items.keys()) Ck(ek, kk)
      } else {
        const Sk = kk.metadata;
        if (!Sk) return;
        const Tk = Sk[fk] ?? -1,
          wk = Sk[Mk],
          ik = kk.encDescriptor.names;
        for (let kk = 0; kk <= Tk; kk++) {
          const Sk = ik[kk];
          if (void 0 === Sk) continue;
          if (wk && wk.includes(kk)) continue;
          const Tk = Xk[Sk];
          void 0 !== Tk && null !== Tk && Ck(ek, kk)
        }
      }
    }

    function TC(kk, ek, Ck, Xk) {
      ! function(kk, ek, Ck) {
        if (!ek) return;
        const Xk = ek[Jk],
          Sk = !Xk._isSchema;
        let Tk;
        Sk ? (ek = Xk.parent, Ck = Xk.parentIndex, Tk = ek?.[Jk].metadata) : Tk = Xk.metadata;
        const wk = (Tk?.[rk]?.includes(Ck) ? pC : 0) | (Tk?.[jk]?.includes(Ck) ? nC : 0),
          ik = Xk.flags & aC | wk,
          Gk = kk.flags;
        kk.flags = Gk | ik;
        ik & ~Gk & nC && (kk.reset(), kk.unreliableRecorder?.reset());
        const Vk = kk.root?.types;
        if (!Vk?.hasFilters) return;
        const Yk = Tk?.[ak]?.includes(Ck) ?? !1,
          dk = Tk?.[Lk]?.includes(Ck) ?? !1,
          uk = Xk.isFiltered || Yk || dk;
        if (kk.isFiltered = uk, dk && !Sk) {
          kk.isStreamCollection = !0;
          const ek = fe(kk.ref);
          if (void 0 === ek.priority) {
            const kk = Oe.getStreamPriority(Tk, Ck);
            void 0 !== kk && (ek.priority = kk)
          }
          kk.root?.registerStream(kk.ref)
        }
        if (uk) {
          const ek = iC(kk);
          kk.isVisibilitySharedWithParent = Xk.isFiltered && ek && !dk && (!Yk || Sk && Tk[Ck].tag !== QX)
        }
      }(kk, ek, Ck), kk.isFullStateOnly || (kk.has() && kk.root?.enqueueChangeTree(kk), kk.unreliableRecorder?.has() && kk.root?.enqueueUnreliable(kk), kk.has() || kk.unreliableRecorder?.has() || kk.root?.enqueueChangeTree(kk))
    }

    function wC(kk) {
      const ek = kk.pendingFilterRefresh;
      for (let Ck = 0; Ck < ek.length; Ck++) {
        const kk = ek[Ck];
        0 !== (kk.flags & ZC) && GC(kk)
      }
      ek.length = 0
    }

    function iC(kk) {
      return kk._isSchema || "string" !== typeof kk.refTarget[Pk]
    }

    function GC(kk) {
      kk.flags &= ~ZC;
      const ek = kk.root;
      if (void 0 === ek || void 0 === kk.parentRef) return;
      const Ck = iC(kk);
      let Xk = KC(kk, kk.parentRef, kk._parentIndex, Ck);
      for (let Tk = kk.extraParents; void 0 !== Tk && Xk !== uC; Tk = Tk.next) Xk |= KC(kk, Tk.ref, Tk.index, Ck);
      if (0 === Xk) return;
      kk.isVisibilitySharedWithParent = 0 !== (Xk & dC);
      const Sk = 0 === (Xk & YC);
      Sk !== kk.isFiltered && (kk.isFiltered = Sk, Sk || kk.isFullStateOnly || (kk.forEachLiveWithCtx(kk, XC), kk.has() && ek.enqueueChangeTree(kk), kk.unreliableRecorder?.has() && ek.enqueueUnreliable(kk)), kk.forEachChildWithCtx(kk, QC))
    }
    const VC = 1,
      YC = 2,
      dC = 4,
      uC = VC | YC | dC;

    function KC(kk, ek, Ck, Xk) {
      const Sk = ek[Jk];
      if (Sk.root !== kk.root || ! function(kk, ek, Ck) {
          const Xk = ek.refTarget;
          if (ek.isArray) {
            const ek = Xk.items,
              Sk = ek[Ck];
            if (void 0 !== Sk && Sk[Jk] === kk) return !0;
            for (let Ck = 0, Xk = ek.length; Ck < Xk; Ck++) {
              const Xk = ek[Ck];
              if (void 0 !== Xk && Xk[Jk] === kk) return !0
            }
            return !1
          }
          const Sk = ek.getValue(Ck);
          return void 0 !== Sk && Sk[Jk] === kk
        }(kk, Sk, Ck)) return 0;
      Sk.flags & ZC && GC(Sk);
      let Tk = VC;
      if (Sk._isSchema) {
        void 0 !== Sk.encDescriptor.tags[Ck] || Sk.isFieldStream(Ck) || (Sk.isFiltered ? Xk && (Tk |= dC) : Tk |= YC)
      } else if (Sk.isFiltered) {
        if (Xk && !Sk.isStreamCollection) {
          const kk = Sk.parent?.[Jk];
          (kk?._isSchema ? kk.encDescriptor.tags[Sk.parentIndex] : void 0) !== QX && (Tk |= dC)
        }
      } else Tk |= YC;
      return Tk
    }
    const QC = (kk, ek, Ck) => {
      GC(ek)
    };

    function JC(kk, ek, Ck, Xk) {
      if (kk.addParent(ek, Xk), !Ck) return;
      const Sk = Ck.add(kk);
      Ck !== kk.root && (kk.root = Ck, TC(kk, ek, Xk));
      const Tk = ek?.[Jk];
      if (void 0 !== Tk && void 0 !== Tk.subscribedViews && void 0 !== ek[Pk] && function(kk, ek, Ck, Xk) {
          const Sk = kk.subscribedViews;
          if (void 0 === Sk) return;
          const Tk = kk.isStreamCollection,
            wk = Tk ? kk.ref : void 0,
            ik = Tk ? void 0 : Ck[Jk];
          for (let Gk = 0, Vk = Sk.length; Gk < Vk; Gk++) {
            let kk = Sk[Gk];
            for (; 0 !== kk;) {
              const Ck = kk & -kk;
              kk ^= Ck;
              const Vk = 32 * Gk + (31 - Math.clz32(Ck)),
                Yk = Xk.activeViews.get(Vk),
                dk = Yk?.deref();
              void 0 !== dk ? Tk ? re(wk, Vk, ek) : void 0 !== ik && dk.markVisible(ik) : Sk[Gk] &= ~Ck
            }
          }
        }(Tk, Xk, kk.ref, Ck), Sk) {
        let ek = AC[yC];
        void 0 === ek && (ek = {
          parentRef: void 0,
          root: void 0
        }, AC[yC] = ek), ek.parentRef = kk.ref, ek.root = Ck, yC++, xC(kk, ek, UC), yC--
      }
    }

    function PC(kk, ek, Ck) {
      kk(ek, Ck)
    }

    function xC(kk, ek, Ck) {
      const Xk = kk.refTarget;
      if (Xk[Pk]) {
        if ("string" !== typeof Xk[Pk]) {
          const kk = Xk.items;
          if (void 0 !== kk)
            for (let Xk = 0, Sk = kk.length; Xk < Sk; Xk++) {
              const Sk = kk[Xk];
              Sk && Ck(ek, Sk[Jk], Xk)
            } else {
              const kk = Xk.$items,
                Sk = Xk._collectionIndexes;
              for (const Xk of kk.keys()) {
                const Tk = kk.get(Xk);
                Tk && Ck(ek, Tk[Jk], Sk?.[Xk] ?? Xk)
              }
            }
        }
      } else {
        const Sk = kk.metadata,
          Tk = Sk?.[Zk];
        if (!Tk) return;
        const wk = kk.encDescriptor.names;
        for (let kk = 0, ik = Tk.length; kk < ik; kk++) {
          const Sk = Tk[kk],
            ik = Xk[wk[Sk]];
          ik && Ck(ek, ik[Jk], Sk)
        }
      }
    }

    function cC(kk, ek, Ck) {
      ek.root !== kk ? ek.setRoot(kk) : kk.add(ek)
    }
    const AC = [];
    let yC = 0;

    function UC(kk, ek, Ck) {
      if (ek.root === kk.root) return kk.root.add(ek), void kk.root.moveNextToParent(ek);
      ek.setParent(kk.parentRef, kk.root, Ck)
    }

    function RC(kk, ek, Ck) {
      const Xk = (3 & Ck) << 3;
      return Ck < 4 ? kk >>> Xk & 255 : ek >>> Xk & 255
    }
    const lC = (kk, ek, Ck) => kk(ek, Ck);
    const pC = 16,
      nC = 32,
      fC = 128,
      ZC = 256,
      aC = pC | nC;
    class qC {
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
        return 0 !== (this.flags & pC)
      }
      set isPatchOnly(kk) {
        this.flags = kk ? this.flags | pC : this.flags & ~pC
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & nC)
      }
      set isFullStateOnly(kk) {
        this.flags = kk ? this.flags | nC : this.flags & ~nC
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(kk) {
        this.flags = kk ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & fC)
      }
      set needsRestage(kk) {
        this.flags = kk ? this.flags | fC : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Ne(this.metadata?.[fk] ?? 0) : new Be), this.unreliableRecorder
      }
      isFieldUnreliable(kk) {
        const ek = this.encDescriptor;
        return !!ek.hasAnyUnreliable && (kk < 32 ? 0 !== (ek.unreliableBitmask & 1 << kk) : Oe.hasUnreliableAtIndex(this.metadata, kk))
      }
      isFieldFullStateOnly(kk) {
        if (this.isFullStateOnly) return !0;
        const ek = this.encDescriptor;
        return !!ek.hasAnyFullStateOnly && (kk < 32 ? 0 !== (ek.fullStateOnlyBitmask & 1 << kk) : Oe.hasFullStateOnlyAtIndex(this.metadata, kk))
      }
      isFieldStream(kk) {
        const ek = this.encDescriptor;
        return !!ek.hasAnyStream && (kk < 32 ? 0 !== (ek.streamBitmask & 1 << kk) : Oe.hasStreamAtIndex(this.metadata, kk))
      }
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        this.ref = kk, this.refTarget = ek;
        const Ck = eC(kk);
        this.encDescriptor = Ck, this.metadata = Ck.metadata;
        const Xk = Ck.isSchema;
        if (this._isSchema = Xk, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Xk) {
          const kk = this.metadata?.[fk] ?? 0;
          kk > 7 && (this.ops = new Uint8Array(kk + 1))
        } else this.collDirty = new Map
      }
      _opAt(kk) {
        const ek = this.ops;
        if (void 0 !== ek) return ek[kk];
        const Ck = (3 & kk) << 3;
        return kk < 4 ? this.opsLow >>> Ck & 255 : this.opsHigh >>> Ck & 255
      }
      _opPut(kk, ek) {
        const Ck = this.ops;
        if (void 0 !== Ck) return void(Ck[kk] = ek);
        const Xk = (3 & kk) << 3,
          Sk = ~(255 << Xk);
        kk < 4 ? this.opsLow = this.opsLow & Sk | ek << Xk : this.opsHigh = this.opsHigh & Sk | ek << Xk
      }
      _markDirty(kk) {
        kk < 32 ? this.dirtyLow |= 1 << kk : this.dirtyHigh |= 1 << kk - 32
      }
      record(kk, ek) {
        if (this._isSchema) {
          const Ck = this._opAt(kk);
          0 === Ck ? this._opPut(kk, ek) : (Ck === Sk.DELETE || Ck === Sk.ADD && ek === Sk.DELETE_AND_ADD) && this._opPut(kk, Sk.DELETE_AND_ADD), this._markDirty(kk)
        } else {
          const Ck = this.collDirty,
            Xk = Ck.get(kk);
          let Tk;
          Tk = void 0 === Xk ? ek : Xk === Sk.DELETE || Xk === Sk.ADD && ek === Sk.DELETE_AND_ADD ? Sk.DELETE_AND_ADD : Xk, Ck.set(kk, Tk)
        }
      }
      recordDelete(kk, ek) {
        this._isSchema ? (this._opPut(kk, ek), this._markDirty(kk)) : this.collDirty.set(kk, ek)
      }
      recordRaw(kk, ek) {
        this._isSchema ? (this._opPut(kk, ek), this._markDirty(kk)) : this.collDirty.set(kk, ek)
      }
      recordPure(kk) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, kk])
      }
      operationAt(kk) {
        if (this._isSchema) {
          const ek = this._opAt(kk);
          return 0 === ek ? void 0 : ek
        }
        return this.collDirty.get(kk)
      }
      setOperationAt(kk, ek) {
        if (this._isSchema) this._opPut(kk, ek);
        else {
          const Ck = this.collDirty;
          Ck.has(kk) && Ck.set(kk, ek)
        }
      }
      forEach(kk) {
        this.forEachWithCtx(kk, lC)
      }
      forEachWithCtx(kk, ek) {
        if (this._isSchema) {
          let Ck = this.dirtyLow,
            Xk = this.dirtyHigh;
          const Sk = this.ops;
          if (void 0 !== Sk) {
            for (; 0 !== Ck;) {
              const Xk = Ck & -Ck,
                Tk = 31 - Math.clz32(Xk);
              Ck ^= Xk, ek(kk, Tk, Sk[Tk])
            }
            for (; 0 !== Xk;) {
              const Ck = Xk & -Xk,
                Tk = 31 - Math.clz32(Ck) + 32;
              Xk ^= Ck, ek(kk, Tk, Sk[Tk])
            }
          } else {
            const Xk = this.opsLow,
              Sk = this.opsHigh;
            for (; 0 !== Ck;) {
              const Tk = Ck & -Ck,
                wk = 31 - Math.clz32(Tk);
              Ck ^= Tk, ek(kk, wk, RC(Xk, Sk, wk))
            }
          }
          return
        }
        const Ck = this.collDirty,
          Xk = this.collPureOps;
        if (void 0 !== Xk && Xk.length > 0) {
          let Sk = 0,
            Tk = 0;
          for (const [wk, ik] of Ck) {
            for (; Sk < Xk.length && Xk[Sk][0] <= Tk;) {
              const Ck = Xk[Sk++][1];
              ek(kk, -Ck, Ck)
            }
            ek(kk, wk, ik), Tk++
          }
          for (; Sk < Xk.length;) {
            const Ck = Xk[Sk++][1];
            ek(kk, -Ck, Ck)
          }
        } else
          for (const [Sk, Tk] of Ck) ek(kk, Sk, Tk)
      }
      size() {
        return this._isSchema ? Fe(this.dirtyLow) + Fe(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(kk, ek) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Ck = this.collDirty,
          Xk = new Map,
          Tk = !this.paused && !this.isFullStateOnly;
        if (kk > 0)
          for (const [Sk, wk] of Ck) Sk < kk && Xk.set(Sk, wk);
        if (Tk)
          for (let wk = 0; wk < ek; wk++) Xk.set(kk + wk, Sk.ADD);
        for (const [Sk, wk] of Ck) Sk >= kk && Xk.set(Sk + ek, wk);
        this.collDirty = Xk, Tk && this.root?.enqueueChangeTree(this)
      }
      removeAt(kk, ek) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Ck = this.collDirty,
          Xk = kk + ek;
        let Sk = !1;
        for (const wk of Ck.keys())
          if (wk >= Xk) {
            Sk = !0;
            break
          } if (!Sk) {
          for (let ek = kk; ek < Xk; ek++) Ck.delete(ek);
          return
        }
        const Tk = new Map;
        for (const [wk, ik] of Ck) wk < kk ? Tk.set(wk, ik) : wk >= Xk && Tk.set(wk - ek, ik);
        this.collDirty = Tk
      }
      unshift(kk) {
        this.insertAt(0, kk)
      }
      setRoot(kk) {
        ! function(kk, ek) {
          kk.root = ek;
          const Ck = ek.add(kk);
          TC(kk, kk.parent, kk.parentIndex), Ck && xC(kk, ek, cC)
        }(this, kk)
      }
      setParent(kk, ek, Ck) {
        JC(this, kk, ek, Ck)
      }
      forEachChild(kk) {
        xC(this, kk, PC)
      }
      forEachChildWithCtx(kk, ek) {
        xC(this, kk, ek)
      }
      forEachLive(kk) {
        oC(this, kk, SC)
      }
      forEachLiveWithCtx(kk, ek) {
        oC(this, kk, ek)
      }
      operation(kk) {
        this.paused || this.isFullStateOnly || (this.recordPure(kk), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(kk, ek, Ck) {
        if (!this.paused && !this.isFieldFullStateOnly(kk)) {
          if (this.isFieldUnreliable(kk) && !this.isNew) {
            const Xk = this.ensureUnreliableRecorder();
            return Ck ? Xk.recordRaw(kk, ek) : Xk.record(kk, ek), void this.root?.enqueueUnreliable(this)
          }
          Ck ? this.recordRaw(kk, ek) : this.record(kk, ek), this.root?.enqueueChangeTree(this)
        }
      }
      change(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk.ADD;
        this._routeAndRecord(kk, ek, !1)
      }
      indexedOperation(kk, ek) {
        this._routeAndRecord(kk, ek, !0)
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
        const ek = this.paused;
        this.paused = !0;
        try {
          return kk()
        } finally {
          this.paused = ek
        }
      }
      markDirty(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk.ADD;
        const Ck = this.paused;
        this.paused = !1;
        try {
          this.change(kk, ek)
        } finally {
          this.paused = Ck
        }
      }
      getValue(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[uk](kk, ek)
      }
      delete(kk, ek) {
        if (void 0 === kk) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${kk}'`)
          } catch (TS) {
            console.warn(TS)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(kk)) return this.getValue(kk);
        const Ck = this.isFieldUnreliable(kk) && !this.isNew;
        Ck ? this.ensureUnreliableRecorder().recordDelete(kk, ek ?? Sk.DELETE) : this.recordDelete(kk, ek ?? Sk.DELETE);
        const Xk = this.getValue(kk);
        return Xk && Xk[Jk] && this.root?.remove(Xk[Jk]), Ck ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Xk
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[ck]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[ck]?.()
      }
      discard() {
        this._isSchema || this.refTarget[ck]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const kk = kk => {
          if (kk < 0) return;
          const ek = this.getValue(kk);
          ek && ek[Jk] && ek[Jk].discardAll()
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
      addParent(kk, ek) {
        ! function(kk, ek, Ck) {
          if (kk.parentRef) {
            if (kk.parentRef[Jk] === ek[Jk]) return void(kk._parentIndex = Ck);
            if (CC(kk, ((kk, Ck) => kk[Jk] === ek[Jk]))) return void(kk._parentIndex = Ck)
          }
          void 0 === kk.parentRef ? (kk.parentRef = ek, kk._parentIndex = Ck) : (kk.extraParents = {
            ref: kk.parentRef,
            index: kk._parentIndex,
            next: kk.extraParents
          }, kk.parentRef = ek, kk._parentIndex = Ck)
        }(this, kk, ek)
      }
      setParentIndex(kk, ek) {
        ! function(kk, ek, Ck) {
          if (void 0 !== kk.extraParents)
            if (kk.parentRef[Jk] !== ek[Jk]) {
              for (let Xk = kk.extraParents; void 0 !== Xk; Xk = Xk.next)
                if (Xk.ref[Jk] === ek[Jk]) return void(Xk.index = Ck)
            } else kk._parentIndex = Ck;
          else kk._parentIndex = Ck
        }(this, kk, ek)
      }
      removeParent() {
        return function(kk, ek) {
          if (kk.parentRef && kk.parentRef[Jk] === ek[Jk]) return kk.extraParents ? (kk.parentRef = kk.extraParents.ref, kk._parentIndex = kk.extraParents.index, kk.extraParents = kk.extraParents.next) : (kk.parentRef = void 0, kk._parentIndex = void 0), !0;
          let Ck = kk.extraParents,
            Xk = null;
          for (; Ck;) {
            if (Ck.ref[Jk] === ek[Jk]) return Xk ? Xk.next = Ck.next : kk.extraParents = Ck.next, !0;
            Xk = Ck, Ck = Ck.next
          }
          return void 0 === kk.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(kk) {
        return function(kk, ek) {
          if (void 0 !== kk.parentRef && ek(kk.parentRef, kk._parentIndex)) return {
            ref: kk.parentRef,
            index: kk._parentIndex
          };
          for (let Ck = kk.extraParents; void 0 !== Ck; Ck = Ck.next)
            if (ek(Ck.ref, Ck.index)) return {
              ref: Ck.ref,
              index: Ck.index
            }
        }(this, kk)
      }
      hasParent(kk) {
        return CC(this, kk)
      }
      indexInParent(kk) {
        return function(kk, ek) {
          if (kk.parentRef && kk.parentRef[Jk] === ek[Jk]) return kk._parentIndex;
          for (let Ck = kk.extraParents; void 0 !== Ck; Ck = Ck.next)
            if (Ck.ref[Jk] === ek[Jk]) return Ck.index
        }(this, kk)
      }
      getAllParents() {
        return function(kk) {
          const ek = [];
          kk.parentRef && ek.push({
            ref: kk.parentRef,
            index: kk._parentIndex
          });
          let Ck = kk.extraParents;
          for (; Ck;) ek.push({
            ref: Ck.ref,
            index: Ck.index
          }), Ck = Ck.next;
          return ek
        }(this)
      }
    }
    class bC {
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
        const ek = this.ref;
        if (ek[Pk]) {
          if ("string" !== typeof ek[Pk])
            for (const [Ck, Xk] of ek.entries()) Xk && kk(Xk[Jk], ek._collectionIndexes?.[Ck] ?? Ck);
          return
        }
        const Ck = ek.constructor,
          Xk = Ck?.[Symbol.metadata];
        if (!Xk) return;
        const Sk = Xk[Zk] ?? [];
        for (let Tk = 0; Tk < Sk.length; Tk++) {
          const Ck = Sk[Tk],
            wk = ek[Xk[Ck].name];
          wk && kk(wk[Jk], Ck)
        }
      }
      forEachChildWithCtx(kk, ek) {
        this.forEachChild(((Ck, Xk) => ek(kk, Ck, Xk)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function rC(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      var Ck;
      Object.defineProperty(kk, Jk, {
        value: (Ck = ek, new bC(Ck)),
        enumerable: !1,
        writable: !0
      })
    }

    function MC(kk, ek, Ck, Xk, Tk, wk, Gk) {
      void 0 !== Gk ? Gk(ek, Xk, wk) : "string" === typeof Ck ? Ce[Ck]?.(ek, Xk, wk) : null != Ck[Symbol.metadata] ? (Ce.number(ek, Xk[ik], wk), (Tk & Sk.ADD) === Sk.ADD && kk.tryEncodeTypeId(ek, Ck, Xk.constructor, wk)) : Ce.number(ek, Xk[ik], wk)
    }
    const jC = function(kk, ek, Ck, Xk, Tk, wk, ik, Gk) {
        if (ek[wk.offset++] = 255 & (Xk | Tk), Tk === Sk.DELETE) return;
        const Vk = Ck.encDescriptor,
          Yk = Ck.ref,
          dk = Yk[Uk][Xk] ?? Yk[Vk.names[Xk]];
        MC(kk, ek, Vk.types[Xk], dk, Tk, wk, Vk.encoders[Xk])
      },
      LC = function(kk, ek, Ck, Xk, Tk, wk) {
        if (ek[wk.offset++] = 255 & Tk, Ce.number(ek, Xk, wk), Tk === Sk.DELETE) return;
        const ik = Ck.ref;
        if ((Tk & Sk.ADD) === Sk.ADD) {
          const kk = ik.$indexes.get(Xk);
          Ce.string(ek, kk, wk)
        }
        MC(kk, ek, ik[Pk], ik[uk](Xk), Tk, wk)
      },
      zC = function(kk, ek, Ck, Xk, Tk, wk) {
        if (ek[wk.offset++] = 255 & Tk, Ce.number(ek, Xk, wk), Tk === Sk.DELETE) return;
        const ik = Ck.ref;
        MC(kk, ek, ik[Pk], ik[uk](Xk), Tk, wk)
      },
      hC = function(kk, ek, Ck, Xk, Tk, wk) {
        const ik = Ck.ref;
        (Tk & Sk.ADD) === Sk.ADD && "function" === typeof ik.set ? LC(kk, ek, Ck, Xk, Tk, wk) : zC(kk, ek, Ck, Xk, Tk, wk)
      },
      DC = function(kk, ek, Ck, Xk, Tk, wk, Gk, Vk) {
        const Yk = Ck.refTarget,
          dk = Yk[Pk],
          Kk = "string" !== typeof dk;
        let Qk;
        if (Vk && Ck.isFiltered && Kk) {
          const kk = Yk.tmpItems[Xk];
          if (!kk) return;
          if (Qk = kk[ik], Tk === Sk.DELETE) Tk = Sk.DELETE_BY_REFID;
          else if ((Tk & Sk.ADD) === Sk.ADD) Tk = Sk.ADD_BY_REFID;
          else if ((Tk & Sk.MOVE) === Sk.MOVE) return
        } else if (Tk === Sk.DELETE && Kk) {
          const kk = Yk.tmpItems[Xk];
          if (!kk) return;
          Qk = kk[ik], Tk = Sk.DELETE_BY_REFID
        } else Qk = Xk;
        if (ek[wk.offset++] = 255 & Tk, Ce.number(ek, Qk, wk), Tk === Sk.DELETE || Tk === Sk.DELETE_BY_REFID) return;
        MC(kk, ek, dk, Yk[uk](Xk, Gk), Tk, wk)
      };

    function EC(kk, ek, Ck, Xk, Tk, wk, Gk) {
      const Vk = kk.resyncVisited;
      let Yk = Vk.get(kk.currentRefId);
      if (void 0 === Yk && Vk.set(kk.currentRefId, Yk = new Set), Yk.add(Xk), void 0 !== Tk && Ck === Sk.ADD && Tk !== wk) {
        const Ck = Tk[ik];
        void 0 !== Ck && (kk.root.removeRef(Ck), Gk?.push({
          ref: ek,
          refId: kk.currentRefId,
          op: Sk.DELETE,
          dynamicIndex: Xk,
          value: void 0,
          previousValue: Tk
        }))
      }
    }

    function sC(kk, ek, Ck, Xk) {
      const Sk = ek[ik];
      if (void 0 === Sk || Ck.has(Sk)) return;
      Ck.add(Sk);
      const Tk = ek.constructor[Symbol.metadata],
        wk = Tk?.[Zk];
      if (void 0 === wk) return;
      const Gk = Tk[rk];
      for (let ik = 0; ik < wk.length; ik++) {
        const Sk = wk[ik];
        if (void 0 !== Gk && Gk.includes(Sk)) continue;
        const Vk = Tk[Sk],
          Yk = ek[Vk.name];
        Yk && (aX.is(Vk.type) ? sC(kk, Yk, Ck, Xk) : IC(kk, Yk, Ck, Xk))
      }
    }

    function IC(kk, ek, Ck, Xk) {
      const Tk = ek[xk] ?? ek,
        wk = Tk[ik];
      if (void 0 === wk || Ck.has(wk)) return;
      Ck.add(wk);
      const Gk = kk.resyncVisited.get(wk);
      if (void 0 === Gk) return;
      const Vk = kk.root;
      Tk[Qk](Gk, ((kk, Ck) => {
        Xk?.push({
          ref: ek,
          refId: wk,
          op: Sk.DELETE,
          dynamicIndex: Ck,
          value: void 0,
          previousValue: kk
        });
        const Tk = kk?.[ik];
        void 0 !== Tk && Vk.removeRef(Tk)
      }), (ek => {
        aX.isSchema(ek) && sC(kk, ek, Ck, Xk)
      }))
    }
    const tC = 1,
      WC = 2,
      HC = 3,
      vC = 4,
      mC = 5;

    function OC(kk, ek, Ck, Xk, Tk, wk, Gk, Vk, Yk) {
      const dk = kk.root;
      let uk;
      if ((ek & Sk.DELETE) === Sk.DELETE) {
        const kk = Tk?.[ik];
        void 0 !== kk && dk.removeRef(kk), ek !== Sk.DELETE_AND_ADD && Ck[Kk](Xk), uk = void 0
      }
      if (ek === Sk.DELETE);
      else if ("string" === typeof wk) uk = Ae[wk](Gk, Vk);
      else if (ze(wk)) uk = function(kk, ek, Ck) {
        return De(kk, (0, Ae[kk.wire])(ek, Ck))
      }(wk.quantized, Gk, Vk);
      else if (aX.is(wk)) {
        const Ck = Ae.number(Gk, Vk);
        if (uk = dk.refs.get(Ck), (ek & Sk.ADD) === Sk.ADD) {
          const Xk = kk.getInstanceType(Gk, Vk, wk);
          uk || (uk = kk.createInstanceOfType(Xk)), dk.addRef(Ck, uk, uk !== Tk || ek === Sk.DELETE_AND_ADD && uk === Tk)
        }
      } else {
        const Ck = (Qk = Object.keys(wk)[0], ye[Qk]),
          Xk = Ae.number(Gk, Vk);
        null !== kk.resyncVisited && function(kk, ek) {
          const Ck = kk.resyncVisited;
          Ck.has(ek) || Ck.set(ek, new Set)
        }(kk, Xk);
        const Kk = dk.refs.has(Xk) ? Tk || dk.refs.get(Xk) : Ck.constructor.initializeForDecoder();
        if (uk = Kk.clone(!0), uk[Pk] = Object.values(wk)[0], Tk) {
          let kk = Tk[ik];
          if (void 0 !== kk && Xk !== kk) {
            (ek & Sk.DELETE) !== Sk.DELETE && dk.removeRef(kk);
            const Ck = Tk.entries();
            let Xk;
            for (;
              (Xk = Ck.next()) && !Xk.done;) {
              const [ek, Ck] = Xk.value;
              "object" === typeof Ck && (kk = Ck[ik]), Yk?.push({
                ref: Tk,
                refId: kk,
                op: Sk.DELETE,
                field: ek,
                value: void 0,
                previousValue: Ck
              })
            }
          }
        }
        dk.addRef(Xk, uk, Kk !== Tk || ek === Sk.DELETE_AND_ADD && Kk === Tk)
      }
      var Qk;
      return uk
    }
    const gC = function(kk, ek, Ck, Xk, Sk) {
        const Tk = ek[Ck.offset++],
          wk = Xk.constructor[Symbol.metadata],
          ik = Tk >> 6 << 6,
          Gk = Tk % (ik || 255),
          Vk = wk[Gk];
        if (void 0 === Vk) return console.warn("@colyseus/schema: field not defined at", {
          index: Gk,
          ref: Xk.constructor.name,
          metadata: wk
        }), -1;
        const Yk = !0 === Vk.deprecated,
          dk = Yk ? void 0 : Xk[uk](Gk),
          Kk = OC(kk, ik, Xk, Gk, dk, Vk.type, ek, Ck, Sk);
        Yk || (null !== Kk && void 0 !== Kk && (Xk[Vk.name] = Kk), dk !== Kk && Sk?.push({
          ref: Xk,
          refId: kk.currentRefId,
          op: ik,
          field: Vk.name,
          value: Kk,
          previousValue: dk
        }))
      },
      NC = function(kk, ek, Ck, Xk, Tk) {
        const wk = Xk[xk] ?? Xk,
          ik = ek[Ck.offset++];
        if (ik === Sk.CLEAR) return kk.removeChildRefs(wk, Tk), void wk.clear();
        const Gk = Ae.number(ek, Ck),
          Vk = wk[Pk],
          Yk = wk.constructor.COLLECTION_KIND;
        let dk;
        (ik & Sk.ADD) === Sk.ADD ? Yk === tC ? (dk = Ae.string(ek, Ck), wk.setIndex(Gk, dk)) : dk = Gk : dk = wk.getIndex(Gk);
        const Kk = wk[uk](Gk),
          Qk = OC(kk, ik, Xk, Gk, Kk, Vk, ek, Ck, Tk);
        if (null !== kk.resyncVisited && EC(kk, Xk, ik, dk, Kk, Qk, Tk), null !== Qk && void 0 !== Qk) switch (Yk) {
          case tC:
            wk.$items.set(dk, Qk);
            break;
          case WC:
            wk.$setAt(Gk, Qk, null !== kk.resyncVisited && ik === Sk.ADD ? Sk.REPLACE : ik);
            break;
          case HC:
          case vC:
          case mC:
            wk.$items.has(Gk) || (wk.$items.set(Gk, Qk), "number" === typeof wk.$refId && Gk >= wk.$refId && (wk.$refId = Gk + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${wk.constructor?.name} \u2014 item at index ${Gk} was not stored.`)
        }
        Kk !== Qk && Tk?.push({
          ref: Xk,
          refId: kk.currentRefId,
          op: ik,
          dynamicIndex: dk,
          value: Qk,
          previousValue: Kk
        })
      },
      BC = function(kk, ek, Ck, Xk, Tk) {
        const wk = Xk[xk] ?? Xk;
        let ik, Gk = ek[Ck.offset++];
        if (Gk === Sk.CLEAR) return kk.removeChildRefs(wk, Tk), void wk.clear();
        if (Gk === Sk.REVERSE) return void wk.items.reverse();
        if (Gk === Sk.DELETE_BY_REFID) {
          const Gk = Ae.number(ek, Ck),
            Vk = kk.root.refs.get(Gk);
          if (void 0 === Vk) return;
          if (kk.root.removeRef(Gk), ik = wk.findIndex((kk => kk === Vk)), -1 === ik) return;
          return wk[Kk](ik), void Tk?.push({
            ref: Xk,
            refId: kk.currentRefId,
            op: Sk.DELETE,
            dynamicIndex: ik,
            value: void 0,
            previousValue: Vk
          })
        }
        if (Gk === Sk.ADD_BY_REFID) {
          const Xk = Ae.number(ek, Ck),
            Sk = kk.root.refs.get(Xk);
          Sk && (ik = wk.findIndex((kk => kk === Sk))), -1 !== ik && void 0 !== ik || (ik = wk.length)
        } else ik = Ae.number(ek, Ck);
        const Vk = wk[Pk];
        let Yk = ik;
        const dk = wk.items[ik],
          uk = OC(kk, Gk, Xk, ik, dk, Vk, ek, Ck, Tk);
        null !== kk.resyncVisited && EC(kk, Xk, Gk, ik, dk, uk, Tk), null !== uk && void 0 !== uk && uk !== dk && wk.$setAt(ik, uk, null !== kk.resyncVisited && Gk === Sk.ADD ? Sk.REPLACE : Gk), dk !== uk && Tk?.push({
          ref: Xk,
          refId: kk.currentRefId,
          op: Gk,
          dynamicIndex: Yk,
          value: uk,
          previousValue: dk
        })
      };
    class FC extends Error {}

    function kX(kk, ek, Ck, Xk) {
      if (!(kk instanceof ek)) throw new FC(`a '${ek.name}' was expected, but '${kk&&kk.constructor.name}' was provided in ${Ck.constructor.name}#${Xk}`)
    }
    const eX = (kk, ek) => {
        const Ck = kk.toString(),
          Xk = ek.toString();
        return Ck < Xk ? -1 : Ck > Xk ? 1 : 0
      },
      CX = {
        get: (kk, ek) => "symbol" === typeof ek || isNaN(ek) ? Reflect.get(kk, ek) : kk.items[ek],
        set: (kk, ek, Ck) => {
          if ("symbol" !== typeof ek && !isNaN(ek)) {
            if (void 0 === Ck || null === Ck) kk.$deleteAt(ek);
            else {
              let Xk;
              if (Ck[Jk]) {
                kX(Ck, kk[Pk], kk, ek);
                const Tk = kk.items[ek];
                kk.isMovingItems ? (Xk = kk.$wireIndex(Number(ek)), void 0 !== Tk ? Ck[Jk].isNew ? kk[Jk].indexedOperation(Xk, Sk.MOVE_AND_ADD) : (kk[Jk].getChange(Xk) & Sk.DELETE) === Sk.DELETE ? kk[Jk].indexedOperation(Xk, Sk.DELETE_AND_MOVE) : kk[Jk].indexedOperation(Xk, Sk.MOVE) : Ck[Jk].isNew && kk[Jk].indexedOperation(Xk, Sk.ADD), Ck[Jk].setParent(kk, kk[Jk].root, Xk)) : Xk = kk.$changeAt(Number(ek), Ck), void 0 !== Tk && Tk[Jk].root?.remove(Tk[Jk])
              } else Xk = kk.$changeAt(Number(ek), Ck);
              kk.items[ek] = Ck, void 0 !== Xk && (kk.tmpItems[Xk] = Ck)
            }
            return !0
          }
          return Reflect.set(kk, ek, Ck)
        },
        deleteProperty: (kk, ek) => ("number" === typeof ek ? kk.$deleteAt(ek) : delete kk[ek], !0),
        has: (kk, ek) => "symbol" === typeof ek || isNaN(Number(ek)) ? Reflect.has(kk, ek) : Reflect.has(kk.items, ek)
      };
    class XX {
      [Jk];
      [ik];
      [xk];
      [Pk];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Vk] = DC;
      static[Yk] = BC;
      static COLLECTION_KIND = WC;
      static[dk](kk, ek, Ck) {
        if (!Ck) return !0;
        const Xk = kk[xk] ?? kk;
        return "string" === typeof Xk[Pk] || Ck.isChangeTreeVisible(Xk.tmpItems[ek]?.[Jk])
      }
      static is(kk) {
        return Array.isArray(kk) || void 0 !== kk.array
      }
      static from(kk) {
        return new XX(...Array.from(kk))
      }
      constructor() {
        this[Pk] = void 0, this[xk] = this;
        const kk = new Proxy(this, CX);
        return Object.defineProperty(this, Jk, {
          value: new qC(kk, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), kk
      }
      static initializeForDecoder() {
        const kk = Object.create(XX.prototype);
        kk.items = [], kk.isMovingItems = !1, kk._needsCompaction = !1, kk[Pk] = void 0, kk[xk] = kk;
        const ek = new Proxy(kk, CX);
        return rC(kk, ek), ek
      }
      set length(kk) {
        0 === kk ? this.clear() : kk < this.items.length ? this.splice(kk, this.length - kk) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Jk].pause()
      }
      resumeTracking() {
        this[Jk].resume()
      }
      untracked(kk) {
        return this[Jk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Jk].paused
      }
      push() {
        const kk = this[xk],
          ek = kk.items,
          Ck = kk.tmpItems,
          Xk = kk[Jk],
          Tk = kk[Pk];
        let wk = Ck.length;
        for (let ik = 0, Gk = arguments.length; ik < Gk; ik++, wk++) {
          const Gk = ik < 0 || arguments.length <= ik ? void 0 : arguments[ik];
          if (void 0 === Gk || null === Gk) return;
          "object" === typeof Gk && Tk && kX(Gk, Tk, kk, ik), Xk.indexedOperation(wk, Sk.ADD), ek.push(Gk), Ck.push(Gk), Gk[Jk]?.setParent(this, Xk.root, wk)
        }
        return wk
      }
      pop() {
        const kk = this[xk],
          ek = kk.tmpItems,
          Ck = kk.deletedIndexes;
        let Xk = -1;
        for (let Tk = ek.length - 1; Tk >= 0; Tk--)
          if (!0 !== Ck[Tk]) {
            Xk = Tk;
            break
          } if (Xk < 0) return;
        const Sk = kk.$isUnsentAdd(Xk);
        return kk[Jk].delete(Xk), Sk ? kk.$cancelAdd(Xk) : Ck[Xk] = !0, kk.items.pop()
      }
      at(kk) {
        return kk < 0 && (kk += this.length), this.items[kk]
      }
      $wireIndex(kk) {
        const ek = this.deletedIndexes;
        if (0 === ek.length) return kk;
        const Ck = this.tmpItems;
        let Xk = 0;
        for (let Sk = 0; Sk < Ck.length; Sk++)
          if (!0 !== ek[Sk]) {
            if (Xk === kk) return Sk;
            Xk++
          } return Ck.length + (kk - Xk)
      }
      $isUnsentAdd(kk) {
        const ek = this[Jk];
        return 0 === (576 & ek.flags) && !ek.paused && "string" !== typeof this[Pk] && ek.operationAt(kk) === Sk.ADD
      }
      $cancelAdd(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ck = this[Jk],
          Xk = this.tmpItems[kk];
        this.tmpItems.splice(kk, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(kk, 1), Ck.removeAt(kk, 1);
        const Sk = Xk?.[Jk];
        void 0 !== Sk && void 0 === Sk.root && Sk.removeParent(this), ek && this.$reindexChildren(kk)
      }
      $reindexChildren(kk, ek) {
        if (!this[Jk].hasFilteredFields) return;
        if ("string" === typeof this[Pk]) return;
        const Ck = this.tmpItems,
          Xk = Ck.length;
        if (void 0 !== ek)
          for (; kk < Xk && Ck[kk] === ek[kk];) kk++;
        for (let Sk = kk; Sk < Xk; Sk++) Ck[Sk]?.[Jk]?.setParentIndex(this, Sk)
      }
      $changeAt(kk, ek) {
        if (void 0 === ek || null === ek) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[kk] === ek) return;
        const Ck = void 0 !== this.items[kk] ? "object" === typeof ek ? Sk.DELETE_AND_ADD : Sk.REPLACE : Sk.ADD,
          Xk = this.$wireIndex(kk),
          Tk = this[Jk];
        return Tk.change(Xk, Ck), ek[Jk]?.setParent(this, Tk.root, Xk), Xk
      }
      $deleteAt(kk, ek) {
        this[Jk].delete(this.$wireIndex(kk), ek)
      }
      $setAt(kk, ek, Ck) {
        Ck === Sk.ADD && void 0 !== this.items[kk] ? this.items.splice(kk, 0, ek) : Ck === Sk.DELETE_AND_MOVE ? (this.items.splice(kk, 1), this.items[kk] = ek) : (kk > this.items.length && (this._needsCompaction = !0), this.items[kk] = ek)
      }
      clear() {
        const kk = this[xk];
        if (0 === kk.items.length) return;
        const ek = kk[Jk];
        ek.forEachChild(((kk, Ck) => {
          ek.root?.remove(kk)
        })), ek.discard(), ek.operation(Sk.CLEAR), kk.items.length = 0, kk.tmpItems.length = 0
      } [Ak]() {
        const kk = this[xk] ?? this,
          ek = kk[Jk];
        if (ek.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Ck = kk.items;
        for (let Xk = 0; Xk < Ck.length; Xk++) Ck[Xk]?.[Ak]?.();
        kk.items.length = 0, kk.tmpItems.length = 0, kk.deletedIndexes.length = 0, ek.recycle(), kk[ik] = void 0
      }
      concat() {
        return new XX(...this.items.concat(...arguments))
      }
      join(kk) {
        return this.items.join(kk)
      }
      reverse() {
        const kk = this[xk],
          ek = kk[Jk];
        if (ek.has() || kk.deletedIndexes.length > 0) {
          const ek = kk.items.slice().reverse();
          return this.clear(), this.push(...ek), this
        }
        return ek.operation(Sk.REVERSE), kk.items.reverse(), kk.tmpItems.reverse(), kk.$reindexChildren(0), this
      }
      shift() {
        const kk = this[xk],
          ek = kk.items;
        if (0 === ek.length) return;
        const Ck = kk[Jk],
          Xk = kk.deletedIndexes;
        let Tk = 0;
        for (; !0 === Xk[Tk];) Tk++;
        const wk = kk.$isUnsentAdd(Tk);
        return Ck.delete(Tk, Sk.DELETE), wk ? kk.$cancelAdd(Tk) : Xk[Tk] = !0, ek.shift()
      }
      slice(kk, ek) {
        const Ck = new XX;
        return Ck.push(...this.items.slice(kk, ek)), Ck
      }
      sort() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eX;
        const ek = this[xk];
        ek.isMovingItems = !0;
        const Ck = ek[Jk];
        return ek.items.sort(kk).forEach(((kk, ek) => Ck.change(ek, Sk.REPLACE))), ek.tmpItems.sort(kk), ek.$reindexChildren(0), ek.isMovingItems = !1, this
      }
      splice(kk, ek) {
        const Ck = this[xk],
          Xk = Ck[Jk],
          Tk = Ck.items,
          wk = Ck.tmpItems,
          ik = Ck.deletedIndexes,
          Gk = Tk.length,
          Vk = wk.length;
        for (var Yk = arguments.length, dk = new Array(Yk > 2 ? Yk - 2 : 0), uk = 2; uk < Yk; uk++) dk[uk - 2] = arguments[uk];
        const Kk = dk.length,
          Qk = [];
        for (let Sk = 0; Sk < Vk; Sk++) !0 !== ik[Sk] && Qk.push(Sk);
        let Pk;
        if (Gk > kk) {
          void 0 === ek && (ek = Gk - kk);
          for (let Tk = kk; Tk < kk + ek; Tk++) {
            const kk = Qk[Tk],
              ek = Ck.$isUnsentAdd(kk);
            Xk.delete(kk, Sk.DELETE), ek ? (Pk ??= []).push(kk) : ik[kk] = !0
          }
        } else ek = 0;
        if (Kk > 0) {
          const Tk = Qk[kk] ?? Gk,
            Vk = Math.min(Kk, ek);
          for (let kk = 0; kk < Vk; kk++) {
            const ek = Tk + kk;
            let Ck;
            const Gk = void 0 !== Pk ? Pk.indexOf(ek) : -1; - 1 !== Gk ? (Pk.splice(Gk, 1), Ck = Sk.ADD) : Ck = ik[ek] ? Sk.DELETE_AND_ADD : Sk.ADD, Xk.indexedOperation(ek, Ck), wk[ek] = dk[kk], ik[ek] = !1, dk[kk][Jk]?.setParent(this, Xk.root, ek)
          }
          const Yk = Kk - Vk;
          if (Yk > 0) {
            const kk = Tk + Vk;
            Xk.insertAt(kk, Yk);
            for (let ek = 0; ek < Yk; ek++) dk[Vk + ek][Jk]?.setParent(this, Xk.root, kk + ek);
            ik.length > 0 && ik.splice(kk, 0, ...new Array(Yk).fill(!1)), wk.splice(kk, 0, ...dk.slice(Vk)), Ck.$reindexChildren(kk + Yk)
          }
        }
        if (void 0 !== Pk && Pk.length > 0) {
          for (let kk = Pk.length - 1; kk >= 0; kk--) Ck.$cancelAdd(Pk[kk], !1);
          Ck.$reindexChildren(Pk[0])
        }
        return Xk.root?.enqueueChangeTree(Xk), Tk.splice(kk, ek, ...dk)
      }
      unshift() {
        const kk = this[xk],
          ek = kk[Jk];
        ek.unshift(arguments.length);
        for (let Xk = 0; Xk < arguments.length; Xk++)(Xk < 0 || arguments.length <= Xk ? void 0 : arguments[Xk])?.[Jk]?.setParent(this, ek.root, Xk);
        const Ck = kk.deletedIndexes;
        return Ck.length > 0 && Ck.unshift(...new Array(arguments.length).fill(!1)), kk.tmpItems.unshift(...arguments), kk.$reindexChildren(arguments.length), kk.items.unshift(...arguments)
      }
      indexOf(kk, ek) {
        return this.items.indexOf(kk, ek)
      }
      lastIndexOf(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(kk, ek)
      }
      every(kk, ek) {
        return this.items.every(kk, ek)
      }
      some(kk, ek) {
        return this.items.some(kk, ek)
      }
      forEach(kk, ek) {
        return this.items.forEach(kk, ek)
      }
      map(kk, ek) {
        return this.items.map(kk, ek)
      }
      filter(kk, ek) {
        return this.items.filter(kk, ek)
      }
      reduce(kk, ek) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(kk, ek) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(kk, ek) {
        return this.items.find(kk, ek)
      }
      findIndex(kk, ek) {
        return this.items.findIndex(kk, ek)
      }
      fill(kk, ek, Ck) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(kk, ek, Ck) {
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
        return XX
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
      includes(kk, ek) {
        return this.items.includes(kk, ek)
      }
      flatMap(kk, ek) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(kk) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(kk, ek) {
        const Ck = this.items.slice();
        return kk < 0 && (kk += this.length), Ck[kk] = ek, new XX(...Ck)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(kk) {
        return this.items.slice().sort(kk)
      }
      toSpliced(kk, ek) {
        for (var Ck = arguments.length, Xk = new Array(Ck > 2 ? Ck - 2 : 0), Sk = 2; Sk < Ck; Sk++) Xk[Sk - 2] = arguments[Sk];
        const Tk = this.items.slice();
        return Tk.splice.apply(Tk, arguments), Tk
      }
      shuffle() {
        return this.move((kk => {
          let ek = this.items.length;
          for (; 0 != ek;) {
            let kk = Math.floor(Math.random() * ek);
            ek--, [this[ek], this[kk]] = [this[kk], this[ek]]
          }
        }))
      }
      move(kk) {
        return this.isMovingItems = !0, kk(this), this.isMovingItems = !1, this
      } [uk](kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = this[xk] ?? this;
        return ek || Ck.deletedIndexes[kk] ? Ck.items[kk] : Ck.tmpItems[kk] || Ck.items[kk]
      } [Kk](kk) {
        const ek = this[xk] ?? this;
        ek.items[kk] = void 0, ek._needsCompaction = !0
      } [ck]() {
        const kk = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, kk), this.deletedIndexes.length = 0)
      } [yk]() {
        const kk = this[xk] ?? this;
        kk._needsCompaction && (kk._needsCompaction = !1, kk.items = kk.items.filter((kk => void 0 !== kk)))
      } [Qk](kk, ek, Ck) {
        const Xk = this[xk] ?? this,
          Sk = Xk.items;
        let Tk = !1;
        for (let wk = 0; wk < Sk.length; wk++) {
          const ik = Sk[wk];
          kk.has(wk) ? Ck(ik) : (Tk = !0, ek(ik, wk), Xk[Kk](wk))
        }
        Tk && Xk[yk]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((kk => "function" === typeof kk.toJSON ? kk.toJSON() : kk))
      }
      clone(kk) {
        let ek;
        return kk ? (ek = new XX, ek.push(...this.items)) : ek = new XX(...this.map((kk => kk[Jk] ? kk.clone() : kk))), ek
      }
    }
    Re("array", {
      constructor: XX
    });
    class SX {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(kk) {
        const ek = this.indexByKey[kk];
        return void 0 === ek ? void 0 : ek
      }
      assign(kk) {
        const ek = this.nextIndex++;
        return this.indexByKey[kk] = ek, this.keyByIndex.set(ek, kk), ek
      }
      snapshot(kk, ek) {
        (this.snapshots ??= new Map).set(kk, ek)
      }
      forgetSnapshot(kk) {
        this.snapshots?.delete(kk)
      }
      snapshotAt(kk) {
        return this.snapshots?.get(kk)
      }
      setIndex(kk, ek) {
        this.keyByIndex.set(kk, ek), this.indexByKey[ek] = kk
      }
      keyOf(kk) {
        return this.keyByIndex.get(kk)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [kk] of this.snapshots) {
            const ek = this.keyByIndex.get(kk);
            void 0 !== ek && (delete this.indexByKey[ek], this.keyByIndex.delete(kk))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class oX {
      [Jk];
      [ik];
      childType;
      [Pk];
      $items = new Map;
      journal = new SX;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= ne()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= ne()).priority = kk
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Vk] = LC;
      static[Yk] = NC;
      static COLLECTION_KIND = tC;
      static[dk](kk, ek, Ck) {
        if (!Ck || "string" === typeof kk[Pk]) return !0;
        const Xk = kk[uk](ek) ?? kk.journal.snapshotAt(ek);
        return Ck.isChangeTreeVisible(Xk[Jk])
      }
      static is(kk) {
        return void 0 !== kk.map
      }
      constructor(kk) {
        if (Object.defineProperty(this, Jk, {
            value: new qC(this),
            enumerable: !1,
            writable: !0
          }), this[Pk] = void 0, kk)
          if (kk instanceof Map || kk instanceof oX) kk.forEach(((kk, ek) => this.set(ek, kk)));
          else
            for (const ek in kk) this.set(ek, kk[ek])
      }
      static initializeForDecoder() {
        const kk = Object.create(oX.prototype);
        return kk.$items = new Map, kk.journal = new SX, kk[Pk] = void 0, rC(kk), kk
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return oX
      }
      set(kk, ek) {
        if (void 0 === ek || null === ek) throw new Error(`MapSchema#set('${kk}', ${ek}): trying to set ${ek} value on '${kk}'.`);
        "object" === typeof ek && this[Pk] && kX(ek, this[Pk], this, kk), kk = kk.toString();
        const Ck = this[Jk],
          Xk = void 0 !== ek[Jk],
          Tk = this.journal;
        let wk, ik = Tk.indexOf(kk);
        if (void 0 !== ik) {
          wk = Sk.REPLACE;
          const Ck = this.$items.get(kk);
          if (Ck === ek) return;
          Xk && (wk = Sk.DELETE_AND_ADD, void 0 !== Ck && Ck[Jk].root?.remove(Ck[Jk])), void 0 !== Tk.snapshotAt(ik) && Tk.forgetSnapshot(ik)
        } else ik = Tk.assign(kk), wk = Sk.ADD;
        return this.$items.set(kk, ek), wk === Sk.ADD && Ck.isStreamCollection ? void 0 !== Ck.root && Ze(this, Ck.root, ik) : Ck.change(ik, wk), Xk && ek[Jk].setParent(this, Ck.root, ik), this
      }
      get(kk) {
        return this.$items.get(kk)
      }
      getOrInsert(kk, ek) {
        return this.$items.has(kk) ? this.$items.get(kk) : (this.set(kk, ek), ek)
      }
      getOrInsertComputed(kk, ek) {
        if (this.$items.has(kk)) return this.$items.get(kk);
        const Ck = ek(kk);
        return this.set(kk, Ck), Ck
      }
      delete(kk) {
        if (!this.$items.has(kk)) return !1;
        const ek = this.journal.indexOf(kk),
          Ck = this.$items.get(kk),
          Xk = this[Jk];
        if (Xk.isStreamCollection) {
          const Sk = Xk.root;
          let Tk = !1;
          return void 0 !== Sk && (Tk = ae(this, Sk, this[ik], ek)), void 0 !== Ck?.[Jk] && Sk?.remove(Ck[Jk]), this.$items.delete(kk), Tk || this.journal.snapshot(ek, Ck), !0
        }
        return this.journal.snapshot(ek, Ck), Xk.delete(ek), this.$items.delete(kk)
      }
      clear() {
        const kk = this[Jk];
        kk.discard(), kk.forEachChild(((ek, Ck) => {
          kk.root?.remove(ek)
        })), this.journal.reset(), this.$items.clear(), kk.operation(Sk.CLEAR)
      } [Ak]() {
        const kk = this[Jk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[Ak]?.())), this.$items.clear(), this.journal.reset(), kk.recycle(), this[ik] = void 0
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
        this[Jk].pause()
      }
      resumeTracking() {
        this[Jk].resume()
      }
      untracked(kk) {
        return this[Jk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Jk].paused
      }
      setIndex(kk, ek) {
        this.journal.setIndex(kk, ek)
      }
      getIndex(kk) {
        return this.journal.keyOf(kk)
      } [uk](kk) {
        const ek = this.journal.keyOf(kk);
        return void 0 !== ek ? this.$items.get(ek) : void 0
      } [Kk](kk) {
        const ek = this.journal.keyOf(kk);
        void 0 !== ek && (this.$items.delete(ek), this.journal.keyByIndex.delete(kk))
      } [Qk](kk, ek, Ck) {
        let Xk = null;
        if (this.$items.forEach(((Sk, Tk) => {
            kk.has(Tk) ? Ck(Sk) : ((Xk ??= new Set).add(Tk), ek(Sk, Tk))
          })), null !== Xk) {
          Xk.forEach((kk => {
            this.$items.delete(kk), delete this.journal.indexByKey[kk]
          }));
          const kk = [];
          this.journal.keyByIndex.forEach(((ek, Ck) => {
            Xk.has(ek) && kk.push(Ck)
          }));
          for (let ek = 0; ek < kk.length; ek++) this.journal.keyByIndex.delete(kk[ek])
        }
      } [ck]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(kk) {
        Me(this, kk)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (kk => {
          let [ek, Ck] = kk;
          return [ek, "function" === typeof Ck.toJSON ? Ck.toJSON() : Ck]
        })))
      }
      clone(kk) {
        let ek;
        return kk ? ek = Object.assign(new oX, this) : (ek = new oX, this.forEach(((kk, Ck) => {
          kk[Jk] ? ek.set(Ck, kk.clone()) : ek.set(Ck, kk)
        }))), ek
      }
    }
    Re("map", {
      constructor: oX
    });
    class TX {
      [Jk];
      [ik];
      [Pk];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= ne()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= ne()).priority = kk
      }
      static[Vk] = zC;
      static[Yk] = NC;
      static COLLECTION_KIND = vC;
      static[dk](kk, ek, Ck) {
        return !Ck || "string" === typeof kk[Pk] || Ck.isChangeTreeVisible((kk[uk](ek) ?? kk.deletedItems[ek])[Jk])
      }
      static is(kk) {
        return void 0 !== kk.collection
      }
      constructor(kk) {
        Object.defineProperty(this, Jk, {
          value: new qC(this),
          enumerable: !1,
          writable: !0
        }), this[Pk] = void 0, kk && kk.forEach((kk => this.add(kk)))
      }
      static initializeForDecoder() {
        const kk = Object.create(TX.prototype);
        return kk.$items = new Map, kk.deletedItems = {}, kk.$refId = 0, kk[Pk] = void 0, rC(kk), kk
      }
      add(kk) {
        const ek = this.$refId++,
          Ck = this[Jk];
        return this.$items.set(ek, kk), Ck.isStreamCollection ? void 0 !== Ck.root && Ze(this, Ck.root, ek) : Ck.change(ek), void 0 !== kk[Jk] && kk[Jk].setParent(this, Ck.root, ek), ek
      }
      at(kk) {
        const ek = Array.from(this.$items.keys())[kk];
        return this.$items.get(ek)
      }
      entries() {
        return this.$items.entries()
      }
      delete(kk) {
        const ek = this.$items.entries();
        let Ck, Xk;
        for (;
          (Xk = ek.next()) && !Xk.done;)
          if (kk === Xk.value[1]) {
            Ck = Xk.value[0];
            break
          } if (void 0 === Ck) return !1;
        const Sk = this[Jk];
        if (Sk.isStreamCollection) {
          const kk = Sk.root,
            ek = this.$items.get(Ck);
          return void 0 !== kk && ae(this, kk, this[ik], Ck), void 0 !== ek?.[Jk] && kk?.remove(ek[Jk]), this.deletedItems[Ck] = ek, this.$items.delete(Ck)
        }
        return this.deletedItems[Ck] = Sk.delete(Ck), this.$items.delete(Ck)
      }
      clear() {
        const kk = this[Jk];
        kk.discard(), kk.forEachChild(((ek, Ck) => {
          kk.root?.remove(ek)
        })), this.$items.clear(), kk.operation(Sk.CLEAR)
      } [Ak]() {
        const kk = this[Jk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[Ak]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, kk.recycle(), this[ik] = void 0
      }
      has(kk) {
        return Array.from(this.$items.values()).some((ek => ek === kk))
      }
      forEach(kk) {
        this.$items.forEach(((ek, Ck, Xk) => kk(ek, Ck, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Jk].pause()
      }
      resumeTracking() {
        this[Jk].resume()
      }
      untracked(kk) {
        return this[Jk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Jk].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(kk, ek) {}
      getIndex(kk) {
        return kk
      } [uk](kk) {
        return this.$items.get(kk)
      } [Kk](kk) {
        this.$items.delete(kk)
      } [Qk](kk, ek, Ck) {
        let Xk = null;
        if (this.$items.forEach(((Sk, Tk) => {
            kk.has(Tk) ? Ck(Sk) : ((Xk ??= []).push(Tk), ek(Sk, Tk))
          })), null !== Xk)
          for (let Sk = 0; Sk < Xk.length; Sk++) this[Kk](Xk[Sk])
      } [ck]() {
        for (const kk in this.deletedItems) delete this.deletedItems[kk]
      }
      _dropView(kk) {
        Me(this, kk)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach(((ek, Ck) => {
          kk.push("function" === typeof ek.toJSON ? ek.toJSON() : ek)
        })), kk
      }
      clone(kk) {
        let ek;
        return kk ? ek = Object.assign(new TX, this) : (ek = new TX, this.forEach((kk => {
          kk[Jk] ? ek.add(kk.clone()) : ek.add(kk)
        }))), ek
      }
    }
    Re("collection", {
      constructor: TX
    });
    class wX {
      [Jk];
      [ik];
      [Pk];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= ne()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= ne()).priority = kk
      }
      static[Vk] = zC;
      static[Yk] = NC;
      static COLLECTION_KIND = HC;
      static[dk](kk, ek, Ck) {
        return !Ck || "string" === typeof kk[Pk] || Ck.isVisible((kk[uk](ek) ?? kk.deletedItems[ek])[Jk])
      }
      static is(kk) {
        return void 0 !== kk.set
      }
      constructor(kk) {
        Object.defineProperty(this, Jk, {
          value: new qC(this),
          enumerable: !1,
          writable: !0
        }), this[Pk] = void 0, kk && kk.forEach((kk => this.add(kk)))
      }
      static initializeForDecoder() {
        const kk = Object.create(wX.prototype);
        return kk.$items = new Map, kk.deletedItems = {}, kk.$refId = 0, kk[Pk] = void 0, rC(kk), kk
      }
      add(kk) {
        if (this.has(kk)) return !1;
        const ek = this.$refId++,
          Ck = this[Jk];
        return this.$items.set(ek, kk), Ck.isStreamCollection ? void 0 !== Ck.root && Ze(this, Ck.root, ek) : Ck.change(ek, Sk.ADD), void 0 !== kk[Jk] && kk[Jk].setParent(this, Ck.root, ek), ek
      }
      entries() {
        return this.$items.entries()
      }
      delete(kk) {
        const ek = this.$items.entries();
        let Ck, Xk;
        for (;
          (Xk = ek.next()) && !Xk.done;)
          if (kk === Xk.value[1]) {
            Ck = Xk.value[0];
            break
          } if (void 0 === Ck) return !1;
        const Sk = this[Jk];
        if (Sk.isStreamCollection) {
          const kk = Sk.root,
            ek = this.$items.get(Ck);
          return void 0 !== kk && ae(this, kk, this[ik], Ck), void 0 !== ek?.[Jk] && kk?.remove(ek[Jk]), this.deletedItems[Ck] = ek, this.$items.delete(Ck)
        }
        return this.deletedItems[Ck] = Sk.delete(Ck), this.$items.delete(Ck)
      }
      clear() {
        const kk = this[Jk];
        kk.discard(), this.$items.clear(), kk.operation(Sk.CLEAR)
      } [Ak]() {
        const kk = this[Jk];
        if (kk.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((kk => kk?.[Ak]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, kk.recycle(), this[ik] = void 0
      }
      has(kk) {
        const ek = this.$items.values();
        let Ck, Xk = !1;
        for (;
          (Ck = ek.next()) && !Ck.done;)
          if (kk === Ck.value) {
            Xk = !0;
            break
          } return Xk
      }
      forEach(kk) {
        this.$items.forEach(((ek, Ck, Xk) => kk(ek, Ck, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Jk].pause()
      }
      resumeTracking() {
        this[Jk].resume()
      }
      untracked(kk) {
        return this[Jk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Jk].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(kk, ek) {}
      getIndex(kk) {
        return kk
      } [uk](kk) {
        return this.$items.get(kk)
      } [Kk](kk) {
        this.$items.delete(kk)
      } [Qk](kk, ek, Ck) {
        let Xk = null;
        if (this.$items.forEach(((Sk, Tk) => {
            kk.has(Tk) ? Ck(Sk) : ((Xk ??= []).push(Tk), ek(Sk, Tk))
          })), null !== Xk)
          for (let Sk = 0; Sk < Xk.length; Sk++) this[Kk](Xk[Sk])
      } [ck]() {
        for (const kk in this.deletedItems) delete this.deletedItems[kk]
      }
      _dropView(kk) {
        Me(this, kk)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach(((ek, Ck) => {
          kk.push("function" === typeof ek.toJSON ? ek.toJSON() : ek)
        })), kk
      }
      clone(kk) {
        let ek;
        return kk ? ek = Object.assign(new wX, this) : (ek = new wX, this.forEach((kk => {
          kk[Jk] ? ek.add(kk.clone()) : ek.add(kk)
        }))), ek
      }
    }
    Re("set", {
      constructor: wX
    });
    class iX {
      [Jk];
      [ik];
      [Pk];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(kk) {
        (this._stream ??= ne()).maxPerTick = kk
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(kk) {
        (this._stream ??= ne()).priority = kk
      }
      static $isStream = !0;
      static[Vk] = zC;
      static[Yk] = NC;
      static COLLECTION_KIND = mC;
      static[dk](kk, ek, Ck) {
        if (!Ck) return !0;
        const Xk = kk[uk](ek);
        return void 0 !== Xk && Ck.isVisible(Xk[Jk])
      }
      static is(kk) {
        return kk && void 0 !== kk.stream
      }
      constructor() {
        Object.defineProperty(this, Jk, {
          value: new qC(this),
          enumerable: !1,
          writable: !0
        }), this[Pk] = void 0
      }
      static initializeForDecoder() {
        const kk = Object.create(iX.prototype);
        return kk.$items = new Map, kk.$nextPosition = 0, kk._itemIndex = new Map, kk[Pk] = void 0, rC(kk), kk
      }
      add(kk) {
        if (this._itemIndex.has(kk)) return -1;
        const ek = this.$nextPosition++;
        this.$items.set(ek, kk), this._itemIndex.set(kk, ek);
        const Ck = this[Jk].root;
        return void 0 !== kk[Jk] && kk[Jk].setParent(this, Ck, ek), void 0 !== Ck && Ze(this, Ck, ek), ek
      }
      remove(kk) {
        const ek = this._itemIndex.get(kk);
        if (void 0 === ek) return !1;
        this._itemIndex.delete(kk), this.$items.delete(ek);
        const Ck = this[Jk].root;
        return void 0 !== Ck && (ae(this, Ck, this[ik], ek), void 0 !== kk[Jk] && Ck.remove(kk[Jk])), !0
      }
      has(kk) {
        return this._itemIndex.has(kk)
      }
      clear() {
        const kk = this[Jk].root;
        if (void 0 !== kk) {
          ! function(kk, ek, Ck) {
            const Xk = kk._stream;
            if (void 0 !== Xk) {
              Xk.broadcastPending.clear();
              for (const kk of Xk.sentBroadcast) Xk.broadcastDeletes.add(kk);
              Xk.sentBroadcast.clear(), ek.forEachActiveView((kk => {
                Xk.pendingByView.get(kk.id)?.clear();
                const ek = Xk.sentByView.get(kk.id);
                if (void 0 !== ek && ek.size > 0) {
                  let Xk = kk.changes.get(Ck);
                  void 0 === Xk && (Xk = new Map, kk.changes.set(Ck, Xk));
                  for (const kk of ek) Xk.set(kk, Sk.DELETE);
                  ek.clear()
                }
              }))
            }
          }(this, kk, this[ik]);
          for (const ek of this.$items.values()) void 0 !== ek[Jk] && kk.remove(ek[Jk])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(kk) {
        for (const [ek, Ck] of this.$items) kk(Ck, ek, this)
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
      setIndex(kk, ek) {}
      getIndex(kk) {
        return kk
      } [uk](kk) {
        return this.$items.get(kk)
      } [Kk](kk) {
        const ek = this.$items.get(kk);
        void 0 !== ek && (this._itemIndex.delete(ek), this.$items.delete(kk))
      } [Qk]() {} [ck]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const kk = [];
        return this.forEach((ek => {
          kk.push("function" === typeof ek?.toJSON ? ek.toJSON() : ek)
        })), kk
      }
      clone(kk) {
        if (kk) {
          return Object.assign(new iX, this)
        }
        const ek = new iX;
        return ek.maxPerTick = this.maxPerTick, this.forEach((kk => {
          ek.add("function" === typeof kk?.clone ? kk.clone() : kk)
        })), ek
      }
      _dropView(kk) {
        Me(this, kk)
      }
      _unregister() {}
    }
    Re("stream", {
      constructor: iX
    });
    class GX {
      [Rk] = !0;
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
        if (kk && "object" === typeof kk && void 0 !== kk.array) throw new Error(pe);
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

    function VX(kk) {
      return null != kk && !0 === kk[Rk]
    }

    function YX(kk) {
      return () => new GX(kk)
    }

    function dX(kk) {
      if (VX(kk)) {
        const ek = kk._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof ek?`use the type name instead: t.array("${ek}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return kk
    }

    function uX(kk) {
      return new GX({
        quantized: Le(kk)
      })
    }
    const KX = Object.freeze({
        string: YX("string"),
        number: YX("number"),
        boolean: YX("boolean"),
        int8: YX("int8"),
        uint8: YX("uint8"),
        int16: YX("int16"),
        uint16: YX("uint16"),
        int32: YX("int32"),
        uint32: YX("uint32"),
        int64: YX("int64"),
        uint64: YX("uint64"),
        float32: YX("float32"),
        float64: YX("float64"),
        bigint64: YX("bigint64"),
        biguint64: YX("biguint64"),
        ref: kk => new GX(kk),
        array: kk => new GX({
          array: dX(kk)
        }),
        map: kk => new GX({
          map: dX(kk)
        }),
        set: kk => new GX({
          set: dX(kk)
        }),
        collection: kk => new GX({
          collection: dX(kk)
        }),
        stream: kk => {
          const ek = new GX({
            stream: dX(kk)
          });
          return ek._stream = !0, ek
        },
        quantized: uX,
        angle: kk => uX({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: kk?.bits ?? 16
        })
      }),
      QX = -1;

    function JX(kk) {
      return se.register(kk), kk
    }

    function PX() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QX;
      return function(ek, Ck) {
        const Xk = Oe.initialize(ek.constructor);
        Oe.setTag(Xk, Ck, kk)
      }
    }

    function xX(kk, ek) {
      const Ck = Oe.initialize(kk.constructor);
      Oe.setUnreliable(Ck, ek)
    }

    function cX(kk, ek) {
      const Ck = Oe.initialize(kk.constructor);
      Oe.setPatchOnly(Ck, ek)
    }

    function AX(kk, ek) {
      const Ck = Oe.initialize(kk.constructor);
      Oe.setFullStateOnly(Ck, ek)
    }

    function yX(kk, ek) {
      return function(Ck, Xk) {
        const Sk = Ck.constructor;
        if (!kk) throw new Error(`${Sk.name}: @type() reference provided for "${Xk}" is undefined. Make sure you don't have any circular dependencies.`);
        kk = te(kk, `${Sk.name}.${Xk}`), se.register(Sk);
        const Tk = Object.getPrototypeOf(Sk)[Symbol.metadata],
          wk = Oe.initialize(Sk);
        let ik = wk[Xk];
        if (void 0 !== wk[ik]) {
          if (wk[ik].deprecated) return;
          if (void 0 !== wk[ik].type) {
            const kk = new Error(`@colyseus/schema: Duplicate '${Xk}' definition on '${Sk.name}'.\nCheck @type() annotation`);
            throw new Error(`${kk.message} ${kk.stack.split("\n")[4].trim()}`)
          }
        } else ik = wk[fk] ?? (Tk && Tk[fk]) ?? -1, ik++;
        if (ek && ek.manual) Oe.addField(wk, ik, Xk, kk, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: ek,
            childType: Ck
          } = Ie(kk);
          Oe.addField(wk, ik, Xk, kk, RX(Xk, ik, Ck, ek))
        }
        wk[lk][Xk] && Object.defineProperty(Ck, Xk, wk[lk][Xk]), ("string" === typeof kk || ze(kk)) && (wk[nk] || Object.defineProperty(wk, nk, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), wk[nk][ik] = "string" === typeof kk ? Ce[kk] : Ee(kk.quantized))
      }
    }
    const UX = {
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

    function RX(kk, ek, Ck, Xk) {
      let Tk;
      return Tk = Xk ? function(kk, ek, Ck, Xk) {
        const Tk = Xk.constructor === XX,
          wk = Xk.constructor === oX;
        return function(kk) {
          const Xk = this[Uk],
            ik = Xk[ek];
          if (kk !== ik) {
            if (void 0 !== kk && null !== kk) {
              if (!Tk || kk instanceof XX)
                if (!wk || kk instanceof oX) kk[Pk] = Ck;
                else {
                  const ek = new oX;
                  if (ek[Pk] = Ck, kk instanceof Map) kk.forEach(((kk, Ck) => ek.set(Ck, kk)));
                  else
                    for (const Ck in kk) ek.set(Ck, kk[Ck]);
                  kk = ek
                }
              else {
                const ek = new XX;
                ek[Pk] = Ck, ek.push(...kk), kk = ek
              }
              const Xk = this[Jk],
                Vk = this.constructor;
              void 0 !== ik && null !== ik && ik[Jk] ? (Xk.root?.remove(ik[Jk]), Vk[Gk](Xk, ek, Sk.DELETE_AND_ADD)) : Vk[Gk](Xk, ek, Sk.ADD), kk[Jk]?.setParent(this, Xk.root, ek)
            } else void 0 !== ik && null !== ik && this[Jk].delete(ek);
            Xk[ek] = kk
          }
        }
      }(0, ek, Ck, Xk) : "string" === typeof Ck ? function(kk, ek, Ck) {
        const Xk = UX[Ck],
          Tk = "string" === Ck,
          wk = "boolean" === Ck;
        return function(Ck) {
          const ik = this[Uk],
            Vk = ik[ek];
          if (Ck !== Vk) {
            if (void 0 !== Ck && null !== Ck) {
              if (!wk && void 0 !== Xk && typeof Ck !== Xk && (!Tk || null !== Ck)) {
                const ek = Ck && Ck.constructor ? ` (${Ck.constructor.name})` : "";
                throw new FC(`a '${Xk}' was expected, but '${JSON.stringify(Ck)}'${ek} was provided in ${this.constructor.name}#${kk}`)
              }
              this.constructor[Gk](this[Jk], ek, Sk.ADD)
            } else void 0 !== Vk && null !== Vk && this[Jk].delete(ek);
            ik[ek] = Ck
          }
        }
      }(kk, ek, Ck) : ze(Ck) ? function(kk, ek, Ck) {
        return function(Xk) {
          const Tk = this[Uk],
            wk = Tk[ek];
          if (void 0 !== Xk && null !== Xk) {
            if ("number" !== typeof Xk) throw new FC(`a 'number' was expected, but '${JSON.stringify(Xk)}' was provided in ${this.constructor.name}#${kk}`);
            if ((Xk = De(Ck, he(Ck, Xk))) === wk) return;
            this.constructor[Gk](this[Jk], ek, Sk.ADD)
          } else {
            if (Xk === wk) return;
            void 0 !== wk && null !== wk && this[Jk].delete(ek)
          }
          Tk[ek] = Xk
        }
      }(kk, ek, Ck.quantized) : function(kk, ek, Ck) {
        return function(Xk) {
          const Tk = this[Uk],
            wk = Tk[ek];
          if (Xk !== wk) {
            if (void 0 !== Xk && null !== Xk) {
              kX(Xk, Ck, this, kk);
              const Tk = this[Jk],
                ik = this.constructor;
              void 0 !== wk && null !== wk && wk[Jk] ? (Tk.root?.remove(wk[Jk]), ik[Gk](Tk, ek, Sk.DELETE_AND_ADD)) : ik[Gk](Tk, ek, Sk.ADD), Xk[Jk]?.setParent(this, Tk.root, ek)
            } else void 0 !== wk && null !== wk && this[Jk].delete(ek);
            Tk[ek] = Xk
          }
        }
      }(kk, ek, Ck), {
        get: function() {
          return this[Uk][ek]
        },
        set: Tk,
        enumerable: !0,
        configurable: !0
      }
    }

    function lX() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(ek, Ck) {
        const Xk = Oe.initialize(ek.constructor);
        Oe.setDeprecated(Xk, Ck), kk && (Xk[lk] ??= {}, Xk[lk][Ck] = {
          get: function() {
            throw new Error(`${Ck} is deprecated.`)
          },
          set: function(kk) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(ek, Ck, Xk[lk][Ck]))
      }
    }
    let pX = !1;

    function nX(kk, ek, Ck) {
      pX || (pX = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Xk in ek) yX(ek[Xk], Ck)(kk.prototype, Xk);
      return kk
    }

    function fX(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX;
      if (null == kk || "object" !== typeof kk) throw new Error(`schema(): first argument must be a fields object (got ${typeof kk}).`);
      const Xk = {},
        Sk = {},
        Tk = {},
        wk = {},
        ik = (kk, ek) => {
          if (ek.hasDefault)((kk, ek) => {
            "function" === typeof ek ? wk[kk] = ek : ek && "function" === typeof ek.clone ? wk[kk] = () => ek.clone() : Tk[kk] = ek
          })(kk, ek.default);
          else if (!ek.optional) {
            const Ck = function(kk) {
              if (kk && "object" === typeof kk) {
                if (void 0 !== kk.array) return () => new XX;
                if (void 0 !== kk.map) return () => new oX;
                if (void 0 !== kk.set) return () => new wX;
                if (void 0 !== kk.collection) return () => new TX;
                if (void 0 !== kk.stream) return () => new iX
              } else if ("function" === typeof kk && aX.is(kk) && (!kk.prototype.initialize || 0 === kk.prototype.initialize.length)) return () => new kk
            }(ek.type);
            Ck && (wk[kk] = Ck)
          }
        },
        Gk = {},
        Vk = [],
        Yk = [],
        dk = {},
        uk = [],
        Kk = [],
        Qk = {},
        Jk = [];
      for (const Uk in kk) {
        const Ck = kk[Uk],
          Tk = `schema(${ek?`'${ek}'`:""}): field '${Uk}'`;
        if (VX(Ck)) {
          const kk = Ck.toDefinition();
          if (kk.noSync) {
            if (void 0 !== kk.view || kk.unreliable || kk.patchOnly || kk.fullStateOnly || kk.stream) throw new Error(`${Tk} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            ik(Uk, kk);
            continue
          }
          if (kk.patchOnly && kk.fullStateOnly) throw new Error(`${Tk} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const ek = te(kk.type, Tk);
          if ("function" === typeof ek && !aX.is(ek)) throw new Error(`${Tk} is a synced ref to non-Schema class '${ek.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Xk[Uk] = ek, void 0 !== kk.view && (Gk[Uk] = kk.view), kk.unreliable && Vk.push(Uk), kk.patchOnly && Yk.push(Uk), kk.deprecated && (dk[Uk] = kk.deprecatedThrows), kk.fullStateOnly && uk.push(Uk), kk.stream && Kk.push(Uk), void 0 !== kk.streamPriority && (Qk[Uk] = kk.streamPriority), kk.optional && Jk.push(Uk), ik(Uk, kk)
        } else {
          if ("function" !== typeof Ck) throw new Error(`${Tk} must be a t.* builder, Schema subclass, or method (got ${typeof Ck}).`);
          aX.is(Ck) ? (Xk[Uk] = Ck, Ck.prototype.initialize && 0 !== Ck.prototype.initialize.length || (wk[Uk] = () => new Ck)) : Sk[Uk] = Ck
        }
      }
      const Pk = kk => {
          for (const ek in Tk) kk[ek] = Tk[ek];
          for (const ek in wk) kk[ek] = wk[ek]()
        },
        xk = () => {
          const kk = {};
          return Pk(kk), kk
        },
        ck = "function" === typeof Sk.initialize,
        Ak = Sk.initialize ?? Ck._initialize,
        yk = class extends Ck {
          constructor() {
            for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
            const Sk = ek[0];
            void 0 === Sk ? (super(), Pk(this)) : super(Object.assign(xk(), ck ? (kk => {
              const ek = Object.keys(Xk),
                Ck = {};
              for (const Xk in kk) ek.includes(Xk) || (Ck[Xk] = kk[Xk]);
              return Ck
            })(Sk) : Sk)), Ak && new.target === yk && Ak.apply(this, ek)
          }
        };
      ek && Object.defineProperty(yk, "name", {
        value: ek
      }), Oe.setFields(yk, Xk), yk._getDefaultValues = xk, yk._initialize = Ak, Object.assign(yk.prototype, Sk);
      for (const Uk in Gk) PX(Gk[Uk])(yk.prototype, Uk);
      for (const Uk of Vk) xX(yk.prototype, Uk);
      for (const Uk of Yk) cX(yk.prototype, Uk);
      for (const Uk in dk) lX(dk[Uk])(yk.prototype, Uk);
      if (uk.length > 0 || Kk.length > 0) {
        const kk = yk[Symbol.metadata];
        for (const ek of uk) Oe.setFullStateOnly(kk, ek);
        for (const ek of Kk) Oe.setStream(kk, ek);
        for (const ek in Qk) Oe.setStreamPriority(kk, ek, Qk[ek])
      }
      if (Jk.length > 0) {
        const kk = yk[Symbol.metadata];
        for (const ek of Jk) kk[kk[ek]].optional = !0
      }
      return yk.extend = (kk, ek) => fX(kk, ek, yk), yk
    }

    function ZX(kk) {
      const ek = kk[Jk].root,
        Ck = {
          ops: {},
          refs: []
        };
      let Xk = ek.changes.next;
      for (; Xk;) {
        const kk = Xk.changeTree;
        void 0 !== kk ? (Ck.refs.push(`refId#${kk.ref[ik]}`), kk.forEach(((kk, ek) => {
          if (kk < 0 || !ek) return;
          const Xk = Sk[ek];
          Ck.ops[Xk] || (Ck.ops[Xk] = 0), Ck.ops[Xk]++
        })), Xk = Xk.next) : Xk = Xk.next
      }
      return Ck
    }
    class aX {
      static[Vk] = jC;
      static[Yk] = gC;
      [ik];
      [Uk];
      static initialize(kk) {
        Object.defineProperty(kk, Jk, {
          value: new qC(kk),
          enumerable: !1,
          writable: !0
        }), kk[Uk] = []
      }
      static initializeForDecoder() {
        const kk = Object.create(this.prototype);
        return rC(kk), kk[Uk] = [], kk
      }
      static reset(kk) {
        const ek = kk?.[Jk];
        if (void 0 === ek || "function" !== typeof ek.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== ek.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${kk.constructor.name}) with multiple parents.`);
        kk[Ak]()
      } [Ak]() {
        const kk = this.constructor[Symbol.metadata],
          ek = kk?.[Zk] ?? [],
          Ck = this[Uk];
        for (let Xk = 0; Xk < ek.length; Xk++) {
          const kk = Ck[ek[Xk]];
          kk?.[Ak]?.()
        }
        this[Jk].recycle(), this[ik] = void 0
      }
      static is(kk) {
        const ek = kk[Symbol.metadata];
        return "object" === typeof ek && null !== ek
      }
      static isSchema(kk) {
        return "function" === typeof kk?.assign
      }
      static[Gk](kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sk.ADD;
        kk.change(ek, Ck)
      }
      static[dk](kk, ek, Ck) {
        const Xk = kk.constructor[Symbol.metadata],
          Sk = Xk[ek]?.tag;
        return void 0 === Ck ? void 0 === Sk : void 0 === Sk || (Sk === QX ? Ck.isChangeTreeVisible(kk[Jk]) : Ck.hasTagOnTree(kk[Jk], Sk))
      }
      constructor(kk) {
        aX.initialize(this), kk && aX.assignProps(this, kk)
      }
      assign(kk) {
        return aX.assignProps(this, kk), this
      }
      static assignProps(kk, ek) {
        const Ck = kk.constructor[Symbol.metadata];
        if (Ck && void 0 !== Ck[fk])
          for (let Sk = 0; Sk <= Ck[fk]; Sk++) {
            const Xk = Ck[Sk];
            if (!Xk) continue;
            const Tk = ek[Xk.name];
            void 0 !== Tk && (kk[Xk.name] = Tk)
          }
        const Xk = Object.keys(ek);
        for (let Sk = 0; Sk < Xk.length; Sk++) {
          const Tk = Xk[Sk];
          Ck && void 0 !== Ck[Tk] || (kk[Tk] = ek[Tk])
        }
      }
      restore(kk) {
        const ek = this.constructor[Symbol.metadata];
        for (const Ck in ek) {
          const Xk = ek[Ck],
            Sk = Xk.name,
            Tk = Xk.type,
            wk = kk[Sk];
          if (void 0 !== wk && null !== wk)
            if ("string" === typeof Tk) this[Sk] = wk;
            else if (aX.is(Tk)) {
            const kk = new Tk;
            kk.restore(wk), this[Sk] = kk
          } else if ("object" === typeof Tk) {
            const kk = Object.keys(Tk)[0],
              ek = Tk[kk];
            if ("map" === kk) {
              const kk = this[Sk];
              for (const Ck in wk)
                if (aX.is(ek)) {
                  const Xk = new ek;
                  Xk.restore(wk[Ck]), kk.set(Ck, Xk)
                } else kk.set(Ck, wk[Ck])
            } else if ("array" === kk) {
              const kk = this[Sk];
              for (let Ck = 0; Ck < wk.length; Ck++)
                if (aX.is(ek)) {
                  const Xk = new ek;
                  Xk.restore(wk[Ck]), kk.push(Xk)
                } else kk.push(wk[Ck])
            }
          }
        }
        return this
      }
      setDirty(kk, ek) {
        const Ck = this.constructor[Symbol.metadata];
        this[Jk].change(Ck[Ck[kk]].index, ek)
      }
      pauseTracking() {
        this[Jk].pause()
      }
      resumeTracking() {
        this[Jk].resume()
      }
      untracked(kk) {
        return this[Jk].untracked(kk)
      }
      get isTrackingPaused() {
        return this[Jk].paused
      }
      clone() {
        const kk = Object.create(this.constructor.prototype);
        aX.initialize(kk);
        const ek = this.constructor[Symbol.metadata];
        for (const Ck in ek) {
          const Xk = ek[Ck].name;
          "object" === typeof this[Xk] && "function" === typeof this[Xk]?.clone ? kk[Xk] = this[Xk].clone() : kk[Xk] = this[Xk]
        }
        return kk
      }
      toJSON() {
        const kk = {},
          ek = this.constructor[Symbol.metadata];
        for (const Ck in ek) {
          const Xk = ek[Ck],
            Sk = Xk.name;
          Xk.deprecated || null === this[Sk] || "undefined" === typeof this[Sk] || (kk[Sk] = "function" === typeof this[Sk].toJSON ? this[Sk].toJSON() : this[Sk])
        }
        return kk
      }
      discardAllChanges() {
        this[Jk].discardAll()
      } [uk](kk) {
        return this[this.constructor[Symbol.metadata][kk].name]
      } [Kk](kk) {
        this[this.constructor[Symbol.metadata][kk].name] = void 0
      }
      static debugRefIds(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Xk = arguments.length > 3 ? arguments[3] : void 0,
          Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Tk = ek ? ` - ${JSON.stringify(kk.toJSON())}` : "",
          wk = kk[Jk],
          Gk = kk[ik],
          Vk = Xk ? Xk.root.refCount[Gk] : wk.refCount,
          Yk = Vk > 1 ? ` [\xd7${Vk}]` : "";
        let dk = `${function(kk){return new Array(kk).fill(0).map(((ek,Ck)=>Ck===kk-1?"\u2514\u2500 ":"   ")).join("")}(Ck)}${Sk}${kk.constructor.name} (refId: ${Gk})${Yk}${Tk}\n`;
        return wk.forEachChild(((Sk, Tk) => {
          let wk = Tk;
          "number" === typeof Tk && kk.$indexes && (wk = kk.$indexes.get(Tk) ?? Tk);
          const ik = void 0 !== kk.forEach && void 0 !== wk ? `["${wk}"]: ` : "";
          dk += this.debugRefIds(Sk.ref, ek, Ck + 1, Xk, ik)
        })), dk
      }
      static debugRefIdEncodingOrder(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Ck = [],
          Xk = kk[Jk];
        if ("changes" === ek) {
          let kk = Xk.root.changes?.next;
          for (; kk;) kk.changeTree && Ck.push(kk.changeTree.ref[ik]), kk = kk.next;
          return Ck
        }
        const Sk = "allFilteredChanges" === ek,
          Tk = new Set,
          wk = kk => {
            Tk.has(kk) || (Tk.add(kk), kk.isFiltered === Sk && Ck.push(kk.ref[ik]), kk.forEachChild(((kk, ek) => wk(kk))))
          };
        return wk(Xk), Ck
      }
      static debugRefIdsFromDecoder(kk) {
        return this.debugRefIds(kk.state, !1, 0, kk)
      }
      static debugChanges(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = kk[Jk],
          Xk = ek ? "allChanges" : "changes";
        let Tk = `${kk.constructor.name} (${kk[ik]}) -> .${Xk}:\n`;
        return ek ? Ck.forEachLive((kk => {
          Tk += `- [${kk}]: ADD (${JSON.stringify(Ck.getValue(Number(kk),!0))})\n`
        })) : Ck.forEach(((kk, ek) => {
          kk < 0 || !ek || (Tk += `- [${kk}]: ${Sk[ek]} (${JSON.stringify(Ck.getValue(Number(kk),!1))})\n`)
        })), Tk
      }
    }
    Tk(aX);
    const qX = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class bX {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const kk = {};
        for (const ek in this.changeTrees) kk[ek] = this.changeTrees[ek].refCount;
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
        this.types.hasFilters && (kk.flags & ZC || (kk.flags |= ZC, this.pendingFilterRefresh.push(kk)))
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
        const ek = kk.id;
        for (const Ck of this.streamTrees) Ck._dropView(ek)
      }
      forEachActiveView(kk) {
        for (const [ek, Ck] of this.activeViews) {
          const Xk = Ck.deref();
          if (void 0 !== Xk) kk(Xk);
          else {
            this.activeViews.delete(ek);
            for (const kk of this.streamTrees) kk._dropView(ek)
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = kk, this.nextUniqueId = ek
      }
      add(kk) {
        const ek = kk.ref;
        void 0 === ek[ik] && (qX.value = this.nextUniqueId++, Object.defineProperty(ek, ik, qX));
        const Ck = ek[ik],
          Xk = void 0 === this.changeTrees[Ck];
        Xk && (this.changeTrees[Ck] = kk), kk.needsRestage && (kk.needsRestage = !1, kk.forEachLiveWithCtx(kk, XC));
        const Sk = Xk ? 0 : kk.refCount;
        return kk.refCount = Sk + 1, Sk > 0 && this.enqueueFilterRefresh(kk), Xk
      }
      remove(kk) {
        const ek = kk.refCount - 1;
        if (ek <= 0) {
          if (kk.root = void 0, delete this.changeTrees[kk.ref[ik]], kk.isStreamCollection) {
            const ek = kk.ref;
            ek._unregister?.(), this.unregisterStream(ek)
          }
          this.removeFromQueue(kk), this.removeFromUnreliableQueue(kk), kk.refCount = 0, kk.needsRestage = !0, kk.forEachChild(((ek, Ck) => {
            ek.removeParent(kk.ref) && (void 0 === ek.parentRef || ek.refCount > 0 ? this.remove(ek) : this.moveNextToParent(ek))
          }))
        } else kk.refCount = ek, this.enqueueFilterRefresh(kk), this.recursivelyMoveNextToParent(kk);
        return ek
      }
      recursivelyMoveNextToParent(kk) {
        this.moveNextToParent(kk), kk.forEachChild(((kk, ek) => this.recursivelyMoveNextToParent(kk)))
      }
      moveNextToParent(kk) {
        kk.changesNode && this._moveNextToParentInList(this.changes, kk, kk.changesNode, "changesNode"), kk.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, kk, kk.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(kk, ek, Ck, Xk) {
        const Sk = ek.parent;
        if (!Sk || !Sk[Jk]) return;
        const Tk = Sk[Jk][Xk];
        Tk && Tk !== Ck && (Ck.position > Tk.position || (Ck.prev ? Ck.prev.next = Ck.next : kk.next = Ck.next, Ck.next ? Ck.next.prev = Ck.prev : kk.tail = Ck.prev, Ck.prev = kk.tail, Ck.next = void 0, kk.tail.next = Ck, kk.tail = Ck, Ck.position = kk.nextPosition++))
      }
      enqueueChangeTree(kk) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.changesNode) || (kk.changesNode = this._appendToList(this.changes, kk))
      }
      enqueueUnreliable(kk) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.unreliableChangesNode) || (kk.unreliableChangesNode = this._appendToList(this.unreliableChanges, kk))
      }
      _appendToList(kk, ek) {
        const Ck = this._nodePool;
        let Xk;
        return Ck.length > 0 ? (Xk = Ck.pop(), Xk.changeTree = ek, Xk.next = void 0, Xk.prev = void 0) : Xk = {
          changeTree: ek,
          next: void 0,
          prev: void 0,
          position: 0
        }, kk.next ? (Xk.prev = kk.tail, kk.tail.next = Xk, kk.tail = Xk) : (kk.nextPosition = 0, kk.next = Xk, kk.tail = Xk), Xk.position = kk.nextPosition++, Xk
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
      _removeNode(kk, ek, Ck, Xk) {
        return !(!Ck || Ck.changeTree !== ek) && (Ck.prev ? Ck.prev.next = Ck.next : kk.next = Ck.next, Ck.next ? Ck.next.prev = Ck.prev : kk.tail = Ck.prev, ek[Xk] = void 0, this.releaseNode(Ck), !0)
      }
    }

    function rX(kk, ek) {
      if (-1 === ek || ek >= kk.length) return !1;
      const Ck = kk.length - 1;
      for (let Xk = ek; Xk < Ck; Xk++) kk[Xk] = kk[Xk + 1];
      return kk.length = Ck, !0
    }

    function MX(kk, ek, Ck) {
      const Xk = ~Ck,
        Sk = kk.changeTrees;
      for (const Tk in Sk) {
        const kk = Sk[Tk],
          Ck = kk.visibleViews;
        void 0 !== Ck && ek < Ck.length && (Ck[ek] &= Xk);
        const wk = kk.subscribedViews;
        void 0 !== wk && ek < wk.length && (wk[ek] &= Xk);
        const ik = kk.tagViews;
        void 0 !== ik && ik.forEach((kk => {
          ek < kk.length && (kk[ek] &= Xk)
        }))
      }
    }
    const jX = new FinalizationRegistry((kk => {
      let {
        root: ek,
        id: Ck,
        slot: Xk,
        bit: Sk
      } = kk;
      MX(ek, Xk, Sk), ek.activeViews.delete(Ck);
      for (const Tk of ek.streamTrees) Tk._dropView(Ck);
      ek.releaseViewId(Ck)
    }));

    function LX(kk) {
      if (void 0 === kk) return "undefined";
      if (null === kk) return "null";
      const ek = typeof kk;
      return "string" === ek ? JSON.stringify(kk.length > 30 ? `${kk.slice(0,30)}\u2026` : kk) : "object" !== ek && "function" !== ek ? `${ek} ${String(kk)}` : Array.isArray(kk) ? `Array(${kk.length})` : kk.constructor?.name ?? "Object"
    }
    class zX {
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
        void 0 === this._root && (this._root = kk, this.id = kk.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), kk.registerView(this), jX.register(this, {
          root: kk,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), MX(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), jX.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(kk) {
        const ek = kk.visibleViews,
          Ck = this._slot;
        return void 0 !== ek && Ck < ek.length && 0 !== (ek[Ck] & this._bit)
      }
      markVisible(kk) {
        const ek = this._slot;
        let Ck = kk.visibleViews;
        for (void 0 === Ck && (Ck = kk.visibleViews = []); Ck.length <= ek;) Ck.push(0);
        Ck[ek] |= this._bit
      }
      unmarkVisible(kk) {
        const ek = kk.visibleViews;
        if (void 0 === ek) return;
        const Ck = this._slot;
        Ck < ek.length && (ek[Ck] &= ~this._bit)
      }
      isSubscribed(kk) {
        const ek = kk.subscribedViews,
          Ck = this._slot;
        return void 0 !== ek && Ck < ek.length && 0 !== (ek[Ck] & this._bit)
      }
      _setSubscribed(kk) {
        const ek = this._slot;
        let Ck = kk.subscribedViews;
        for (void 0 === Ck && (Ck = kk.subscribedViews = []); Ck.length <= ek;) Ck.push(0);
        Ck[ek] |= this._bit
      }
      _clearSubscribed(kk) {
        const ek = kk.subscribedViews;
        if (void 0 === ek) return;
        const Ck = this._slot;
        Ck < ek.length && (ek[Ck] &= ~this._bit)
      }
      hasTagOnTree(kk, ek) {
        const Ck = kk.tagViews;
        if (void 0 === Ck) return !1;
        const Xk = this._slot,
          Sk = this._bit;
        for (let Tk = ek; 0 !== Tk; Tk &= Tk - 1) {
          const kk = Ck.get(Tk & -Tk);
          if (void 0 !== kk && Xk < kk.length && 0 !== (kk[Xk] & Sk)) return !0
        }
        return !1
      }
      addTag(kk, ek) {
        if (ek === QX) return;
        let Ck = kk.tagViews;
        void 0 === Ck && (Ck = kk.tagViews = new Map);
        const Xk = this._slot,
          Sk = this._bit;
        for (let Tk = ek; Tk > 0; Tk &= Tk - 1) {
          const kk = Tk & -Tk;
          let ek = Ck.get(kk);
          for (void 0 === ek && (ek = [], Ck.set(kk, ek)); ek.length <= Xk;) ek.push(0);
          ek[Xk] |= Sk
        }
      }
      removeTag(kk, ek) {
        if (ek === QX) return;
        const Ck = kk.tagViews;
        if (void 0 === Ck) return;
        const Xk = this._slot,
          Sk = ~this._bit;
        for (let Tk = ek; Tk > 0; Tk &= Tk - 1) {
          const kk = Ck.get(Tk & -Tk);
          void 0 !== kk && Xk < kk.length && (kk[Xk] &= Sk)
        }
      }
      removeAllTagsOnTree(kk) {
        const ek = kk.tagViews;
        if (void 0 === ek) return;
        const Ck = this._slot,
          Xk = ~this._bit;
        ek.forEach((kk => {
          Ck < kk.length && (kk[Ck] &= Xk)
        }))
      }
      add(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QX,
          Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(kk, ek, Ck, !1)
      }
      _addImmediate(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QX;
        this._add(kk, ek, !0, !0)
      }
      _add(kk, ek, Ck, Xk) {
        const Tk = kk?.[Jk];
        if (!Tk) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${LX(kk)}`), !1;
        const wk = Tk.parent;
        if (!wk && 0 !== kk[ik]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Tk.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Tk.root && this._bindRoot(Tk.root);
        const Gk = wk?.[Jk];
        if (!Xk && Gk?.isStreamCollection) return re(wk, this.id, Tk.parentIndex), !0;
        const Vk = kk.constructor[Symbol.metadata],
          Yk = this.isVisible(Tk);
        if (!this.iterable || !Ck || Yk && -1 !== this.items.indexOf(kk) || this.items.push(kk), this.markVisible(Tk), Ck && wk && this.addParentOf(Tk, ek), !Xk && Tk.isStreamCollection) return !0;
        if (ek === QX && Tk.isNew) return this._markSubtreeVisible(Tk, ek), !1;
        let dk = this.changes.get(kk[ik]);
        void 0 === dk && (dk = new Map, this.changes.set(kk[ik], dk));
        let uk = !1;
        const Kk = Tk.encDescriptor.tags;
        if (Tk.forEachChild(((kk, Ck) => {
            const Xk = Kk[Ck];
            if (void 0 !== Xk) {
              if (!(Xk === QX || ek !== QX && 0 !== (Xk & ek))) return
            }
            this.add(kk.ref, ek, !1) && (uk = !0)
          })), ek !== QX) {
          this.addTag(Tk, ek);
          const kk = Vk?.[qk];
          if (void 0 !== kk)
            for (let Ck = ek; Ck > 0; Ck &= Ck - 1) kk[Ck & -Ck]?.forEach((kk => {
              Tk.getChange(kk) !== Sk.DELETE && dk.set(kk, Sk.ADD)
            }))
        }
        if ((ek === QX || !Yk) && (!Tk.isNew || uk))
          if (Tk.isArray && "string" !== typeof Tk.refTarget[Pk]) Tk.refTarget.items.length > 0 && (dk.set(-1, Sk.ADD), uk = !0);
          else {
            const kk = Tk.encDescriptor.tags;
            Tk.forEachLive((Ck => {
              const Xk = kk[Ck];
              (void 0 === Xk || Xk === QX || ek !== QX && 0 !== (Xk & ek)) && (dk.set(Ck, Sk.ADD), uk = !0)
            }))
          } return uk
      }
      _markSubtreeVisible(kk, ek) {
        const Ck = kk.encDescriptor.tags;
        kk.forEachChild(((kk, Xk) => {
          const Sk = Ck[Xk];
          if (void 0 !== Sk) {
            if (!(Sk === QX || ek !== QX && 0 !== (Sk & ek))) return
          }
          kk.isNew ? (this.markVisible(kk), this._markSubtreeVisible(kk, ek)) : this._add(kk.ref, ek, !1, !1)
        }))
      }
      addParentOf(kk, ek) {
        const Ck = kk.parent[Jk],
          Xk = kk.parentIndex;
        this.isVisible(Ck) || this.markVisible(Ck);
        const Tk = Ck.parent?.[Jk];
        if (Tk && this.addParentOf(Ck, ek), Ck.hasFilteredFields && Ck.getChange(Xk) !== Sk.DELETE) {
          let Tk = this.changes.get(Ck.ref[ik]);
          void 0 === Tk && (Tk = new Map, this.changes.set(Ck.ref[ik], Tk));
          const wk = Ck.encDescriptor.tags[Xk];
          void 0 !== wk && wk !== QX && 0 !== (wk & ek) && this.addTag(Ck, ek), Tk.set(Ck.isArray ? kk : Xk, Sk.ADD)
        }
      }
      _touchAncestorsOf(kk) {
        let ek = kk.parent?.[Jk];
        if (void 0 === ek) return;
        const Ck = [];
        for (; void 0 !== ek;) {
          if (ek.hasFilteredFields) {
            const kk = ek.ref[ik];
            if (this.changes.has(kk)) break;
            Ck.push(ek)
          }
          ek = ek.parent?.[Jk]
        }
        for (let Xk = Ck.length - 1; Xk >= 0; Xk--) this.changes.set(Ck[Xk].ref[ik], new Map)
      }
      remove(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QX,
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Xk = kk?.[Jk];
        if (!Xk) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${LX(kk)}`), this;
        const Tk = Xk.parent?.[Jk];
        if (Tk?.isStreamCollection) return this.unmarkVisible(Xk), this.iterable && !Ck && rX(this.items, this.items.indexOf(kk)),
          function(kk, ek, Ck, Xk, Tk) {
            const wk = kk._stream;
            if (void 0 === wk) return !1;
            const ik = wk.pendingByView.get(ek);
            if (ik?.has(Xk)) return ik.delete(Xk), !1;
            const Gk = wk.sentByView.get(ek);
            if (Gk?.has(Xk)) {
              Gk.delete(Xk);
              let kk = Tk.get(Ck);
              return void 0 === kk && (kk = new Map, Tk.set(Ck, kk)), kk.set(Xk, Sk.DELETE), !0
            }
          }(Xk.parent, this.id, Xk.parent[ik], Xk.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Xk), this;
        if (Xk.isStreamCollection) {
          this.unmarkVisible(Xk), this.iterable && !Ck && rX(this.items, this.items.indexOf(kk));
          const ek = Xk.ref,
            Tk = ek._stream;
          if (void 0 !== Tk) {
            Tk.pendingByView.get(this.id)?.clear();
            const kk = Tk.sentByView.get(this.id);
            if (void 0 !== kk && kk.size > 0) {
              const Ck = ek[ik];
              let Xk = this.changes.get(Ck);
              void 0 === Xk && (Xk = new Map, this.changes.set(Ck, Xk));
              for (const ek of kk) Xk.set(ek, Sk.DELETE);
              kk.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Xk), this.iterable && !Ck && rX(this.items, this.items.indexOf(kk));
        const wk = Xk.ref,
          Gk = wk.constructor[Symbol.metadata],
          Vk = wk[ik];
        this._touchAncestorsOf(Xk);
        let Yk = this.changes.get(Vk);
        if (void 0 === Yk && (Yk = new Map, this.changes.set(Vk, Yk)), ek === QX) {
          const kk = Xk.parent;
          if (kk && !Oe.isValidInstance(kk) && Xk.isFiltered) {
            const ek = Tk.isArray ? Xk : Xk.parentIndex,
              Ck = kk[ik];
            let wk = this.changes.get(Ck);
            void 0 === wk ? (wk = new Map, this.changes.set(Ck, wk)) : wk.get(ek) === Sk.ADD && this._dropPendingEntries(Xk), wk.set(ek, Sk.DELETE), this._recursiveDeleteVisibleChangeTree(Xk)
          } else Gk?.[ak]?.forEach((kk => this._removeViewField(Xk, Yk, kk)))
        } else {
          const kk = Gk?.[qk];
          if (void 0 !== kk)
            for (let Ck = ek; Ck > 0; Ck &= Ck - 1) kk[Ck & -Ck]?.forEach((kk => this._removeViewField(Xk, Yk, kk)))
        }
        return void 0 === ek ? this.removeAllTagsOnTree(Xk) : this.removeTag(Xk, ek), this
      }
      has(kk) {
        return this.isVisible(kk[Jk])
      }
      hasTag(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QX;
        return this.hasTagOnTree(kk[Jk], ek)
      }
      subscribe(kk, ek) {
        const Ck = kk?.[Jk];
        if (!Ck) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${LX(kk)}`), this;
        if (void 0 === this._root && void 0 !== Ck.root && this._bindRoot(Ck.root), void 0 !== ek)
          if (Ck.isStreamCollection) {
            const Ck = fe(kk);
            null === ek ? Ck.priorityByView?.delete(this.id) : (Ck.priorityByView ??= new Map).set(this.id, ek)
          } else {
            const ek = kk?.constructor?.name ?? "collection",
              Xk = Ck.parent;
            if (void 0 === Xk) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${ek} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const kk = Xk?.constructor?.[Symbol.metadata]?.[Ck.parentIndex]?.name,
                Sk = kk ? `${Xk.constructor.name}#${kk}` : ek;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Sk} is a ${ek}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Ck)) return this;
        const Xk = void 0 !== Ck.parent && !this.isVisible(Ck);
        if (Xk ? (this.addParentOf(Ck, QX), this._add(kk, QX, !1, !1)) : this.markVisible(Ck), this._setSubscribed(Ck), Ck.isStreamCollection) {
          const ek = kk;
          Ck.forEachChild(((kk, Ck) => {
            re(ek, this.id, Ck)
          }))
        } else Xk || Ck.forEachChild((kk => {
          this.markVisible(kk)
        }));
        return this
      }
      unsubscribe(kk) {
        const ek = kk?.[Jk];
        if (!ek) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${LX(kk)}`), this;
        if (!this.isSubscribed(ek)) return this;
        this._clearSubscribed(ek);
        const Ck = ek.ref[ik];
        if (ek.isStreamCollection) {
          const ek = kk._stream;
          if (void 0 !== ek) {
            ek.pendingByView.get(this.id)?.clear();
            const kk = ek.sentByView.get(this.id);
            if (void 0 !== kk && kk.size > 0) {
              let ek = this.changes.get(Ck);
              void 0 === ek && (ek = new Map, this.changes.set(Ck, ek));
              for (const Ck of kk) ek.set(Ck, Sk.DELETE);
              kk.clear()
            }
          }
        } else {
          const kk = ek.isArray;
          let Xk = this.changes.get(Ck);
          ek.forEachChild(((ek, Tk) => {
            void 0 === Xk && (Xk = new Map, this.changes.set(Ck, Xk)), Xk.set(kk ? ek : Tk, Sk.DELETE), this.unmarkVisible(ek)
          }))
        }
        return this.unmarkVisible(ek), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let kk = 0, ek = this.items.length; kk < ek; kk++) this.remove(this.items[kk], QX, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(kk) {
        let ek = this.isVisible(kk);
        if (!ek && kk.isVisibilitySharedWithParent)
          if (this.isVisible(kk.parent[Jk])) this.markVisible(kk), ek = !0;
          else
            for (let Ck = kk.extraParents; void 0 !== Ck; Ck = Ck.next) {
              const Xk = Ck.ref[Jk];
              if (Xk.isFiltered && this.isVisible(Xk)) {
                this.markVisible(kk), ek = !0;
                break
              }
            }
        return ek
      }
      _recursiveDeleteVisibleChangeTree(kk) {
        kk.forEachChild((kk => {
          this.unmarkVisible(kk), this._recursiveDeleteVisibleChangeTree(kk)
        }))
      }
      _dropPendingEntries(kk) {
        this.changes.delete(kk.ref[ik]), kk.forEachChild((kk => this._dropPendingEntries(kk)))
      }
      _removeViewField(kk, ek, Ck) {
        const Xk = ek.get(Ck) === Sk.ADD;
        ek.set(Ck, Sk.DELETE);
        const Tk = kk.ref[kk.encDescriptor.names[Ck]],
          wk = Tk?.[Jk];
        wk && (this.unmarkVisible(wk), this._recursiveDeleteVisibleChangeTree(wk), Xk && this._dropPendingEntries(wk))
      }
    }

    function hX(kk) {
      kk.structSwitchEmitted || (kk.shouldEmitSwitch && (kk.buffer[kk.it.offset++] = 255, Ce.number(kk.buffer, kk.ref[ik], kk.it)), kk.structSwitchEmitted = !0)
    }

    function DX(kk, ek) {
      IX(kk, ek, Sk.ADD)
    }

    function EX(kk, ek) {
      if (ek._fullSyncGen === kk.gen) return;
      ek._fullSyncGen = kk.gen;
      if (!kk.hasView || kk.view.isChangeTreeVisible(ek)) {
        const Ck = ek.encDescriptor;
        kk.changeTree = ek, kk.ref = ek.ref, kk.encoder = Ck.encoder, kk.filter = Ck.filter, kk.metadata = Ck.metadata, kk.treeIsFiltered = ek.isFiltered, kk.isSchema = Ck.isSchema, kk.filterBitmask = Ck.filterBitmask, kk.tags = Ck.tags, kk.structSwitchEmitted = !1, kk.shouldEmitSwitch = kk.hasView || kk.it.offset > kk.initialOffset || ek !== kk.rootChangeTree, ek.isArray && ek.collDirty.size > 0 && (ek.flags |= 512), oC(ek, kk, DX)
      }
      xC(ek, kk, sX)
    }

    function sX(kk, ek, Ck) {
      EX(kk, ek)
    }

    function IX(kk, ek, Ck) {
      if (ek < 0) {
        if (kk.treeIsFiltered !== kk.emitFiltered) return;
        return hX(kk), void(kk.buffer[kk.it.offset++] = 255 & Math.abs(ek))
      }
      if ((kk.isSchema ? kk.treeIsFiltered || (ek < 32 ? 0 !== (kk.filterBitmask & 1 << ek) : void 0 !== kk.tags[ek]) : kk.treeIsFiltered) !== kk.emitFiltered) return;
      const Xk = kk.isEncodeAll ? Sk.ADD : Ck;
      void 0 !== Xk && (void 0 === kk.filter || kk.filter(kk.ref, ek, kk.view)) && (hX(kk), kk.encoder(kk.self, kk.buffer, kk.changeTree, ek, Xk, kk.it, kk.isEncodeAll, kk.hasView, kk.metadata))
    }

    function tX(kk, ek) {
      const Ck = new Uint8Array(kk.length + ek.length);
      return Ck.set(kk, 0), Ck.set(ek, kk.length), Ck
    }
    class WX {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(WX.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(kk, ek) {
        this.context = se.cache(kk.constructor), this.root = ek ?? new bX(this.context), this.setState(kk)
      }
      setState(kk) {
        this.state = kk, this.state[Jk].setRoot(this.root)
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
          ek = arguments.length > 1 ? arguments[1] : void 0,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.offset;
        return this._encodeChannel(kk, ek, Ck, Xk, !1)
      }
      encodeUnreliable() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ek = arguments.length > 1 ? arguments[1] : void 0,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.offset;
        return this._encodeChannel(kk, ek, Ck, Xk, !0)
      }
      _encodeChannel(kk, ek, Ck, Xk, Sk) {
        this.root.pendingFilterRefresh.length > 0 && wC(this.root);
        const Tk = void 0 !== ek,
          wk = this.state[Jk],
          ik = this._encodeCtx;
        ik.self = this, ik.buffer = Ck, ik.it = kk, ik.view = ek, ik.isEncodeAll = !1, ik.hasView = Tk, ik.emitFiltered = Tk;
        let Gk = Sk ? this.root.unreliableChanges : this.root.changes;
        for (; Gk = Gk.next;) {
          const Ck = Gk.changeTree;
          if (Tk && !ek.isChangeTreeVisible(Ck)) continue;
          const Vk = Sk ? Ck.unreliableRecorder : Ck;
          if (!Vk || !Vk.has()) continue;
          const Yk = Ck.encDescriptor;
          ik.changeTree = Ck, ik.ref = Ck.ref, ik.encoder = Yk.encoder, ik.filter = Yk.filter, ik.metadata = Yk.metadata, ik.treeIsFiltered = Ck.isFiltered, ik.isSchema = Yk.isSchema, ik.filterBitmask = Yk.filterBitmask, ik.tags = Yk.tags, ik.structSwitchEmitted = !1, ik.isRootTree = Ck === wk, ik.shouldEmitSwitch = Tk || kk.offset > Xk || !ik.isRootTree, Vk.forEachWithCtx(ik, IX)
        }
        return Sk || Tk || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Ck, kk), kk.offset > Ck.byteLength ? (Ck = this._resizeBuffer(Ck, kk.offset), kk.offset = Xk, this._encodeChannel(kk, ek, Ck, Xk, Sk)) : Ck.subarray(0, kk.offset)
      }
      encodeFullSync(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.offset;
        this.root.pendingFilterRefresh.length > 0 && wC(this.root);
        const Tk = void 0 !== Xk,
          wk = this.state[Jk],
          ik = this._encodeCtx;
        return ik.self = this, ik.buffer = ek, ik.it = kk, ik.view = Xk, ik.isEncodeAll = !0, ik.hasView = Tk, ik.emitFiltered = Ck, ik.gen = ++this._fullSyncGen, ik.initialOffset = Sk, ik.rootChangeTree = wk, EX(ik, wk), kk.offset > ek.byteLength ? (ek = this._resizeBuffer(ek, kk.offset), kk.offset = Sk, this.encodeFullSync(kk, ek, Ck, Xk, Sk)) : ek.subarray(0, kk.offset)
      }
      _resizeBuffer(kk, ek) {
        const Ck = Math.ceil(ek / WX.BUFFER_SIZE) * WX.BUFFER_SIZE,
          Xk = new Uint8Array(Ck);
        return Xk.set(kk), kk === this.sharedBuffer && (this.sharedBuffer = Xk), Xk
      }
      encodeAll() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(kk, ek, !1)
      }
      encodeAllView(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Sk = Ck.offset;
        return Xk = this.encodeFullSync(Ck, Xk, !0, kk, Sk), tX(Xk.subarray(0, ek), Xk.subarray(Sk, Ck.offset))
      }
      ensureCapacity(kk, ek) {
        if (ek + WX.BUFFER_SIZE <= kk.byteLength) return kk;
        const Ck = Math.ceil((ek + WX.BUFFER_SIZE) / WX.BUFFER_SIZE) * WX.BUFFER_SIZE,
          Xk = new Uint8Array(Ck);
        return Xk.set(kk.subarray(0, ek)), kk === this.sharedBuffer && (this.sharedBuffer = Xk), Xk
      }
      encodeView(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Tk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const wk = Ck.offset;
        this._emitStreamPriority(kk);
        for (const Gk of kk.changes.keys()) {
          const ek = kk.changes.get(Gk),
            Tk = this.root.changeTrees[Gk];
          if (void 0 === Tk) {
            kk.changes.delete(Gk);
            continue
          }
          if (0 === ek.size) continue;
          const wk = Tk.encDescriptor,
            Vk = wk.encoder,
            Yk = wk.metadata,
            dk = Tk.ref,
            Kk = Tk.refTarget;
          Xk = this.ensureCapacity(Xk, Ck.offset), Xk[Ck.offset++] = 255, Ce.number(Xk, dk[ik], Ck);
          for (const [Gk, Qk] of ek) {
            let ek;
            if (-1 === Gk) {
              const kk = Kk.tmpItems,
                ek = Kk.deletedIndexes;
              for (let wk = 0; wk < kk.length; wk++) void 0 !== kk[wk] && !0 !== ek[wk] && Vk(this, Xk, Tk, wk, Sk.ADD, Ck, !1, !0, Yk);
              continue
            }
            if ("number" === typeof Gk) ek = Gk;
            else {
              const Ck = Gk.indexInParent(dk);
              if (void 0 === Ck) continue;
              if (ek = Ck, Qk === Sk.ADD && Tk.getChange(ek) === Sk.DELETE) {
                kk.changes.delete(Gk.ref[ik]);
                continue
              }
            }
            Vk(this, Xk, Tk, ek, void 0 !== Kk[uk](ek) && Qk || Sk.DELETE, Ck, !1, !0, Yk)
          }
        }
        return kk.changes.clear(), Xk = this.encode(Ck, kk, Xk), Tk ? tX(Xk.subarray(0, ek), Xk.subarray(wk, Ck.offset)) : Xk.subarray(wk, Ck.offset)
      }
      encodeUnreliableView(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Sk = Ck.offset;
        return Xk = this.encodeUnreliable(Ck, kk, Xk, Sk), tX(Xk.subarray(0, ek), Xk.subarray(Sk, Ck.offset))
      }
      _emitStreamBroadcast(kk, ek) {
        const Ck = this.root.streamTrees;
        for (const Xk of Ck) {
          const Ck = Xk,
            Tk = Ck[Jk],
            wk = Ck[ik];
          if (void 0 === wk) continue;
          const Gk = Ck._stream,
            Vk = Gk.broadcastDeletes,
            Yk = Gk.broadcastPending,
            dk = Gk.sentBroadcast,
            Kk = Vk.size > 0,
            Qk = Yk.size > 0,
            Pk = Tk.encDescriptor,
            xk = Pk.encoder,
            ck = Pk.metadata;
          if (Kk || Qk) {
            if (kk[ek.offset++] = 255, Ce.number(kk, wk, ek), Kk) {
              for (const Ck of Vk) xk(this, kk, Tk, Ck, Sk.DELETE, ek, !1, !1, ck);
              Vk.clear()
            }
            const Xk = Gk.maxPerTick,
              Qk = [];
            let Pk = 0;
            const Ak = [];
            for (const wk of Yk) {
              if (Pk >= Xk) break;
              const ik = Ck[uk](wk);
              void 0 !== ik ? (xk(this, kk, Tk, wk, Sk.ADD, ek, !1, !1, ck), dk.add(wk), Qk.push(ik), Ak.push(wk), Pk++) : Ak.push(wk)
            }
            for (const kk of Ak) Yk.delete(kk);
            for (const Ck of Qk) {
              const Xk = Ck[Jk];
              if (void 0 === Xk) continue;
              const Tk = Ck[ik];
              if (void 0 === Tk) continue;
              kk[ek.offset++] = 255, Ce.number(kk, Tk, ek);
              const wk = Xk.encDescriptor,
                Gk = wk.encoder,
                Vk = wk.metadata;
              Xk.forEachLive((Ck => {
                Oe.hasUnreliableAtIndex(Vk, Ck) || Gk(this, kk, Xk, Ck, Sk.ADD, ek, !1, !1, Vk)
              }))
            }
          }
          for (const Xk of dk) {
            const Sk = Ck[uk](Xk);
            if (void 0 === Sk) continue;
            const Tk = Sk[Jk];
            if (void 0 === Tk || !Tk.has()) continue;
            const wk = Sk[ik];
            if (void 0 === wk) continue;
            kk[ek.offset++] = 255, Ce.number(kk, wk, ek);
            const Gk = Tk.encDescriptor,
              Vk = Gk.encoder,
              Yk = Gk.metadata;
            Tk.forEach(((Ck, Xk) => {
              Ck < 0 || Oe.hasUnreliableAtIndex(Yk, Ck) || Vk(this, kk, Tk, Ck, Xk, ek, !1, !1, Yk)
            }))
          }
        }
      }
      _emitStreamPriority(kk) {
        const ek = this.root.streamTrees;
        if (0 === ek.size) return;
        const Ck = kk.id;
        for (const Xk of ek) {
          const ek = Xk,
            Tk = ek._stream,
            wk = Tk.pendingByView.get(Ck);
          if (void 0 === wk || 0 === wk.size) continue;
          const Gk = Tk.priorityByView?.get(Ck),
            Vk = void 0 !== Gk,
            Yk = Tk.priority,
            dk = Tk.maxPerTick,
            Kk = [],
            Qk = [];
          if (Vk || void 0 !== Yk) {
            const Ck = [],
              Xk = [];
            let Sk = 0;
            for (const Tk of wk) {
              const wk = ek[uk](Tk);
              if (void 0 === wk) {
                Qk.push(Tk);
                continue
              }
              const ik = Vk ? Gk(wk) : Yk(kk, wk);
              if (Sk < dk) {
                let kk = Sk++;
                for (; kk > 0 && Xk[kk - 1] < ik;) Xk[kk] = Xk[kk - 1], Ck[kk] = Ck[kk - 1], kk--;
                Xk[kk] = ik, Ck[kk] = Tk
              } else if (ik > Xk[dk - 1]) {
                let kk = dk - 1;
                for (; kk > 0 && Xk[kk - 1] < ik;) Xk[kk] = Xk[kk - 1], Ck[kk] = Ck[kk - 1], kk--;
                Xk[kk] = ik, Ck[kk] = Tk
              }
            }
            for (let kk = 0; kk < Sk; kk++) Kk.push(Ck[kk])
          } else
            for (const kk of wk) {
              if (Kk.length >= dk) break;
              Kk.push(kk)
            }
          for (const kk of Qk) wk.delete(kk);
          const Pk = Kk.length;
          let xk = Tk.sentByView.get(Ck);
          void 0 === xk && (xk = new Set, Tk.sentByView.set(Ck, xk));
          for (let Ck = 0; Ck < Pk; Ck++) {
            const Xk = Kk[Ck],
              Tk = ek[uk](Xk);
            if (void 0 === Tk) {
              wk.delete(Xk);
              continue
            }
            kk._addImmediate(Tk);
            const Gk = Tk[Jk];
            if (void 0 !== Gk) {
              const ek = Tk[ik];
              let Ck = kk.changes.get(ek);
              void 0 === Ck && (Ck = new Map, kk.changes.set(ek, Ck));
              const Xk = Gk.metadata;
              Gk.forEachLive((kk => {
                Oe.hasUnreliableAtIndex(Xk, kk) || Ck.set(kk, Sk.ADD)
              }))
            }
            wk.delete(Xk), xk.add(Xk)
          }
        }
      }
      discardChanges() {
        const kk = this.root.changes;
        let ek = kk.next;
        const Ck = this.root;
        for (; ek;) {
          const kk = ek.next;
          ek.changeTree.endEncode(), Ck.releaseNode(ek), ek = kk
        }
        kk.next = void 0, kk.tail = void 0
      }
      discardUnreliableChanges() {
        const kk = this.root.unreliableChanges;
        let ek = kk.next;
        const Ck = this.root;
        for (; ek;) {
          const kk = ek.next;
          ek.changeTree.endEncodeUnreliable(), Ck.releaseNode(ek), ek = kk
        }
        kk.next = void 0, kk.tail = void 0
      }
      tryEncodeTypeId(kk, ek, Ck, Xk) {
        const Sk = this.context.getTypeId(ek),
          Tk = this.context.getTypeId(Ck);
        void 0 !== Tk ? Sk !== Tk && (kk[Xk.offset++] = 213, Ce.number(kk, Tk, Xk)) : console.warn(`@colyseus/schema WARNING: Class "${Ck.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const ek = 0 === kk.activeViews.size;
        for (const Ck of kk.streamTrees)
          if (ek ? be(Ck) : qe(Ck, kk)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class HX extends Error {
      constructor(kk) {
        super(kk), this.name = "DecodingWarning"
      }
    }
    const vX = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class mX {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(kk, ek) {
        let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(kk, ek), void 0 === ek[ik] ? (vX.value = kk, Object.defineProperty(ek, ik, vX)) : ek[ik] !== kk && (ek[ik] = kk), Ck && (this.refCount[kk] = (this.refCount[kk] || 0) + 1), this.deletedRefs.has(kk) && this.deletedRefs.delete(kk)
      }
      removeRef(kk) {
        const ek = this.refCount[kk];
        if (void 0 !== ek)
          if (0 !== ek)(this.refCount[kk] = ek - 1) <= 0 && this.deletedRefs.add(kk);
          else try {
            const ek = this.refs.get(kk);
            throw new HX(`trying to remove refId '${kk}' with 0 refCount (${ek.constructor.name}: ${JSON.stringify(ek)})`)
          } catch (TS) {
            console.warn(TS)
          } else try {
            throw new HX("trying to remove refId that doesn't exist: " + kk)
          } catch (TS) {
            console.warn(TS)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((kk => {
          if (this.refCount[kk] > 0) return;
          const ek = this.refs.get(kk),
            Ck = ek.constructor[Symbol.metadata];
          if (null != Ck)
            for (const Xk in Ck) {
              const kk = ek[Ck[Xk].name];
              if ("object" === typeof kk && kk) {
                const ek = kk[ik];
                void 0 === ek || this.deletedRefs.has(ek) || this.removeRef(ek)
              }
            } else "function" === typeof ek[Pk] && Array.from(ek.values()).forEach((kk => {
              const ek = kk[ik];
              void 0 === ek || this.deletedRefs.has(ek) || this.removeRef(ek)
            }));
          this.refs.delete(kk), delete this.refCount[kk], delete this.callbacks[kk]
        })), this.deletedRefs.clear()
      }
      addCallback(kk, ek, Ck) {
        if (void 0 === kk) {
          const kk = "number" === typeof ek ? Sk[ek] : ek;
          throw new Error(`Can't addCallback on '${kk}' (refId is undefined)`)
        }
        return this.callbacks[kk] || (this.callbacks[kk] = {}), this.callbacks[kk][ek] || (this.callbacks[kk][ek] = []), this.callbacks[kk][ek].push(Ck), () => this.removeCallback(kk, ek, Ck)
      }
      removeCallback(kk, ek, Ck) {
        const Xk = this.callbacks?.[kk]?.[ek]?.indexOf(Ck);
        void 0 !== Xk && -1 !== Xk && rX(this.callbacks[kk][ek], Xk)
      }
    }
    class OX {
      context;
      state;
      root;
      currentRefId = 0;
      yE;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(kk, ek) {
        this.setState(kk), this.context = ek || new se(kk.constructor)
      }
      setState(kk) {
        this.state = kk, this.root = new mX, this.root.addRef(0, kk)
      }
      decode(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Sk = void 0 !== this.yE ? [] : null,
          Tk = this.root,
          wk = kk.byteLength;
        let ik = Ck.constructor[Yk];
        for (this.currentRefId = 0; ek.offset < wk;) {
          if (kk[ek.offset] == Xk) {
            ek.offset++, Ck[yk]?.();
            const Xk = Ae.number(kk, ek),
              Sk = Tk.refs.get(Xk);
            Sk ? (Ck = Sk, ik = Ck.constructor[Yk], this.currentRefId = Xk) : (console.error(`"refId" not found: ${Xk}`, {
              previousRef: Ck,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(kk, ek, wk));
            continue
          } - 1 !== ik(this, kk, ek, Ck, Sk) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(kk, ek, wk))
        }
        return Ck[yk]?.(), null !== this.resyncVisited && function(kk, ek) {
          kk.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : sC(kk, kk.state, new Set, ek)
        }(this, Sk), null !== Sk && this.yE?.(Sk), Tk.garbageCollectDeletedRefs(), Sk
      }
      decodeResync(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(kk, ek)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(kk, ek, Ck) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Sk = {
          offset: ek.offset
        };
        for (; ek.offset < Ck && (kk[ek.offset] !== Xk || (Sk.offset = ek.offset + 1, !this.root.refs.has(Ae.number(kk, Sk))));) ek.offset++
      }
      getInstanceType(kk, ek, Ck) {
        let Xk;
        if (213 === kk[ek.offset]) {
          ek.offset++;
          const Ck = Ae.number(kk, ek);
          Xk = this.context.get(Ck)
        }
        return Xk || Ck
      }
      createInstanceOfType(kk) {
        return kk.initializeForDecoder()
      }
      removeChildRefs(kk, ek) {
        const Ck = "string" !== typeof kk[Pk],
          Xk = kk[ik];
        kk.forEach(((Tk, wk) => {
          ek?.push({
            ref: kk,
            refId: Xk,
            op: Sk.DELETE,
            field: wk,
            value: void 0,
            previousValue: Tk
          }), Ck && this.root.removeRef(Tk[ik])
        }))
      }
    }
    const gX = fX({
        min: KX.float64(),
        max: KX.float64(),
        bits: KX.uint8(),
        mode: KX.uint8()
      }, "QuantizedDescriptor"),
      NX = fX({
        name: KX.string(),
        type: KX.string(),
        referencedType: KX.number(),
        childPrimitive: KX.string(),
        quantized: KX.ref(gX).optional()
      }, "ReflectionField"),
      BX = fX({
        id: KX.number(),
        extendsId: KX.number(),
        fields: KX.array(NX)
      }, "ReflectionType"),
      FX = fX({
        types: KX.array(BX),
        rootType: KX.number()
      }, "Reflection");

    function kS(kk) {
      const ek = kk.root,
        Ck = ek.callbacks,
        Xk = new WeakMap;
      let Tk;

      function wk(kk, Ck) {
        let Vk = Ck.instance?.constructor[Symbol.metadata] || kk,
          Yk = Ck.instance && "function" === typeof Ck.instance.forEach || kk && !aX.is(kk);
        if (Vk && !Yk) {
          const kk = function(kk, Sk, wk, Gk) {
            return Gk && void 0 !== Ck.instance[Sk] && !Xk.has(Tk) && wk(Ck.instance[Sk], void 0), ek.addCallback(kk[ik], Sk, wk)
          };
          return new Proxy({
            listen: function(ek, Sk) {
              let wk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Ck.instance) return kk(Ck.instance, ek, Sk, wk);
              {
                let ik = () => {};
                return Ck.onInstanceAvailable(((Ck, Gk) => {
                  ik = kk(Ck, ek, Sk, wk && Gk && !Xk.has(Tk))
                })), () => ik()
              }
            },
            onChange: function(kk) {
              return ek.addCallback(Ck.instance[ik], Sk.REPLACE, kk)
            },
            bindTo: function(kk, Xk) {
              return Xk || (Xk = Object.keys(Vk).map((kk => Vk[kk].name))), ek.addCallback(Ck.instance[ik], Sk.REPLACE, (() => {
                Xk.forEach((ek => kk[ek] = Ck.instance[ek]))
              }))
            }
          }, {
            get(kk, ek) {
              const Xk = Vk[Vk[ek]];
              if (Xk) {
                const kk = Ck.instance?.[ek],
                  Sk = Xk => {
                    const Sk = Gk(Ck.instance).listen(ek, ((kk, ek) => {
                      Xk(kk, !1), Sk?.()
                    }), !1);
                    void 0 !== kk?.[ik] && Xk(kk, !0)
                  };
                return wk(Xk.type, {
                  instance: void 0 !== kk?.[ik] && kk,
                  parentInstance: Ck.instance,
                  onInstanceAvailable: Sk
                })
              }
              return kk[ek]
            },
            has: (kk, ek) => void 0 !== Vk[ek],
            set(kk, ek, Ck) {
              throw new Error("not allowed")
            },
            deleteProperty(kk, ek) {
              throw new Error("not allowed")
            }
          })
        } {
          const kk = function(kk, Ck, wk) {
              return wk && kk.forEach(((kk, ek) => Ck(kk, ek))), ek.addCallback(kk[ik], Sk.ADD, ((kk, ek) => {
                Xk.set(Ck, !0), Tk = Ck, Ck(kk, ek), Xk.delete(Ck), Tk = void 0
              }))
            },
            wk = function(kk, Ck) {
              return ek.addCallback(kk[ik], Sk.DELETE, Ck)
            },
            Gk = function(kk, Ck) {
              return ek.addCallback(kk[ik], Sk.REPLACE, Ck)
            };
          return new Proxy({
            YL: function(ek) {
              let Sk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Ck.instance) return kk(Ck.instance, ek, Sk && !Xk.has(Tk));
              if (Ck.onInstanceAvailable) {
                let wk = () => {};
                return Ck.onInstanceAvailable(((Ck, ik) => {
                  wk = kk(Ck, ek, Sk && ik && !Xk.has(Tk))
                })), () => wk()
              }
            },
            pD: function(kk) {
              if (Ck.instance) return wk(Ck.instance, kk);
              if (Ck.onInstanceAvailable) {
                let ek = () => {};
                return Ck.onInstanceAvailable((Ck => {
                  ek = wk(Ck, kk)
                })), () => ek()
              }
            },
            onChange: function(kk) {
              if (Ck.instance) return Gk(Ck.instance, kk);
              if (Ck.onInstanceAvailable) {
                let ek = () => {};
                return Ck.onInstanceAvailable((Ck => {
                  ek = Gk(Ck, kk)
                })), () => ek()
              }
            }
          }, {
            get(kk, ek) {
              if (!kk[ek]) throw new Error(`Can't access '${ek}' through callback proxy. access the instance directly.`);
              return kk[ek]
            },
            has: (kk, ek) => void 0 !== kk[ek],
            set(kk, ek, Ck) {
              throw new Error("not allowed")
            },
            deleteProperty(kk, ek) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Gk(kk) {
        return wk(void 0, {
          instance: kk
        })
      }
      return kk.yE = function(kk) {
        const ek = new Set;
        for (let Xk = 0, Tk = kk.length; Xk < Tk; Xk++) {
          const Tk = kk[Xk],
            wk = Tk.refId,
            Gk = Tk.ref,
            Vk = Ck[wk];
          if (Vk) {
            if ((Tk.op & Sk.DELETE) === Sk.DELETE && aX.isSchema(Tk.previousValue)) {
              const kk = Ck[Tk.previousValue[ik]]?.[Sk.DELETE];
              for (let ek = kk?.length - 1; ek >= 0; ek--) kk[ek]()
            }
            if (aX.isSchema(Gk)) {
              if (!ek.has(wk)) {
                const kk = Vk?.[Sk.REPLACE];
                for (let ek = kk?.length - 1; ek >= 0; ek--) kk[ek]()
              }
              if (Vk.hasOwnProperty(Tk.field)) {
                const kk = Vk[Tk.field];
                for (let ek = kk?.length - 1; ek >= 0; ek--) kk[ek](Tk.value, Tk.previousValue)
              }
            } else {
              if ((Tk.op & Sk.DELETE) === Sk.DELETE) {
                if (void 0 !== Tk.previousValue) {
                  const kk = Vk[Sk.DELETE];
                  for (let ek = kk?.length - 1; ek >= 0; ek--) kk[ek](Tk.previousValue, Tk.dynamicIndex ?? Tk.field)
                }
                if ((Tk.op & Sk.ADD) === Sk.ADD) {
                  const kk = Vk[Sk.ADD];
                  for (let ek = kk?.length - 1; ek >= 0; ek--) kk[ek](Tk.value, Tk.dynamicIndex ?? Tk.field)
                }
              } else if ((Tk.op & Sk.ADD) === Sk.ADD && Tk.previousValue !== Tk.value) {
                const kk = Vk[Sk.ADD];
                for (let ek = kk?.length - 1; ek >= 0; ek--) kk[ek](Tk.value, Tk.dynamicIndex ?? Tk.field)
              }
              if (Tk.value !== Tk.previousValue && (void 0 !== Tk.value || void 0 !== Tk.previousValue)) {
                const kk = Vk[Sk.REPLACE];
                for (let ek = kk?.length - 1; ek >= 0; ek--) kk[ek](Tk.value, Tk.dynamicIndex ?? Tk.field)
              }
            }
            ek.add(wk)
          }
        }
      }, Gk
    }

    function eS(kk, ek) {
      kk.yE = ek
    }
    FX.encode = function(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Ck = kk.context,
        Xk = new FX,
        Sk = new WX(Xk),
        Tk = Ck.schemas.get(kk.state.constructor);
      Tk > 0 && (Xk.rootType = Tk);
      const wk = new Set,
        ik = {},
        Gk = kk => {
          if (void 0 === kk.extendsId || wk.has(kk.extendsId)) {
            wk.add(kk.id), Xk.types.push(kk);
            const ek = ik[kk.id];
            void 0 !== ek && (delete ik[kk.id], ek.forEach((kk => Gk(kk))))
          } else void 0 === ik[kk.extendsId] && (ik[kk.extendsId] = []), ik[kk.extendsId].push(kk)
        };
      Ck.schemas.forEach(((kk, ek) => {
        const Xk = new BX;
        Xk.id = Number(kk);
        const Sk = Object.getPrototypeOf(ek);
        Sk !== aX && (Xk.extendsId = Ck.schemas.get(Sk));
        const Tk = ek[Symbol.metadata];
        if (Tk !== Sk[Symbol.metadata]) {
          const kk = Tk[fk] ?? -1;
          for (let ek = 0; ek <= kk; ek++) {
            const kk = Tk[ek];
            if (void 0 === kk) continue;
            const Sk = kk.name;
            if (!Object.prototype.hasOwnProperty.call(Tk, Sk)) continue;
            const wk = new NX;
            let ik;
            if (wk.name = Sk, "string" === typeof kk.type) ik = kk.type;
            else if (ze(kk.type)) {
              const ek = kk.type.quantized;
              ik = "quantized";
              const Ck = new gX;
              Ck.min = ek.min, Ck.max = ek.max, Ck.bits = ek.bits, Ck.mode = ek.wrap ? 1 : 0, wk.quantized = Ck
            } else {
              let ek;
              aX.is(kk.type) ? (ik = "ref", ek = kk.type) : (ik = Object.keys(kk.type)[0], "string" === typeof kk.type[ik] ? wk.childPrimitive = kk.type[ik] : ek = kk.type[ik]), wk.referencedType = ek ? Ck.getTypeId(ek) : -1
            }
            wk.type = ik, Xk.fields.push(wk)
          }
        }
        Gk(Xk)
      }));
      for (const Vk in ik) ik[Vk].forEach((kk => Xk.types.push(kk)));
      return Sk.encodeAll(ek).slice(0, ek.offset)
    }, FX.decode = function(kk, ek) {
      const Ck = new FX;
      new OX(Ck).decode(kk, ek);
      const Xk = new se;
      Ck.types.forEach((kk => {
        const ek = Xk.get(kk.extendsId) ?? aX,
          Ck = class extends ek {};
        se.register(Ck), Xk.add(Ck, kk.id)
      }), {});
      Ck.types.forEach((kk => {
        const ek = Xk.get(kk.id),
          Sk = Oe.initialize(ek),
          Tk = [];
        let wk = kk;
        do {
          Tk.push(wk), wk = Ck.types.find((kk => kk.id === wk.extendsId))
        } while (wk);
        let ik = 0;
        Tk.reverse().forEach((kk => {
          ((kk, ek, Ck) => {
            ek.fields.forEach(((ek, Sk) => {
              const Tk = Ck + Sk;
              if (void 0 !== ek.quantized) {
                const Ck = ek.quantized;
                Oe.addField(kk, Tk, ek.name, {
                  quantized: Le({
                    min: Ck.min,
                    max: Ck.max,
                    bits: Ck.bits,
                    mode: 1 === Ck.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== ek.referencedType) {
                const Ck = ek.type,
                  Sk = Xk.get(ek.referencedType) ?? ek.childPrimitive;
                "ref" === Ck ? Oe.addField(kk, Tk, ek.name, Sk) : Oe.addField(kk, Tk, ek.name, {
                  [Ck]: Sk
                })
              } else Oe.addField(kk, Tk, ek.name, ek.type)
            }))
          })(Sk, kk, ik), ik += kk.fields.length
        }))
      }));
      const Sk = new(Xk.get(Ck.rootType || 0));
      return new OX(Sk, Xk)
    }, FX.makeEncodable = function(kk) {
      const ek = kk[Symbol.metadata];
      if (!ek) return kk;
      const Ck = ek[fk];
      if (void 0 === Ck) return kk;
      for (let Xk = 0; Xk <= Ck; Xk++) {
        const Ck = ek[Xk];
        Ck && Oe.defineField(kk, ek, Xk, Ck.name, Ck.type)
      }
      return Object.prototype.hasOwnProperty.call(kk, pk) && delete kk[pk], kk
    };
    class CS {
      Vd;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(kk) {
        this.Vd = kk, this.Vd.yE = this.yE.bind(this)
      }
      get callbacks() {
        return this.Vd.root.callbacks
      }
      get state() {
        return this.Vd.state
      }
      addCallback(kk, ek, Ck) {
        return this.Vd.root.addCallback(kk, ek, Ck)
      }
      addCallbackOrWaitCollectionAvailable(kk, ek, Ck, Xk) {
        let Tk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          wk = () => {};
        const Gk = () => wk(),
          Vk = kk[ek];
        if (Vk && void 0 !== Vk[ik]) return Tk = Tk && !1 === this.isTriggering, Ck === Sk.ADD && Tk && Vk.forEach(((kk, ek) => {
          Xk(kk, ek)
        })), this.addCallback(Vk[ik], Ck, Xk);
        {
          let Sk;
          return Sk = this.addCallback(kk[ik], ek, ((kk, ek) => {
            null !== kk && void 0 !== kk && (Sk(), wk = this.addCallback(kk[ik], Ck, Xk))
          })), wk = Sk, Gk
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(kk, ek, Ck) {
        let Xk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Xk = Xk && !1 === this.isTriggering;
        const Sk = kk[ek];
        return Xk && null !== Sk && void 0 !== Sk && Ck(Sk, void 0), this.addCallback(kk[ik], ek, Ck)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const kk = arguments.length <= 0 ? void 0 : arguments[0],
            ek = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(kk[ik], Sk.REPLACE, ek)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Sk.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Sk.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      YL() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Sk.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Sk.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      pD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Sk.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Sk.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(kk, ek, Ck) {
        let Xk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Tk = kk.constructor[Symbol.metadata];
        Ck || (Ck = Object.keys(Tk).filter((kk => !isNaN(Number(kk)))).map((kk => Tk[kk].name)));
        const wk = () => {
          for (const Xk of Ck) {
            const Ck = kk[Xk];
            void 0 !== Ck && (ek[Xk] = Ck)
          }
        };
        return Xk && wk(), this.addCallback(kk[ik], Sk.REPLACE, wk)
      }
      yE(kk) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let ek = 0, Ck = kk.length; ek < Ck; ek++) {
          const Ck = kk[ek],
            Xk = Ck.refId,
            Tk = Ck.ref,
            wk = this.callbacks[Xk];
          if (wk) {
            if ((Ck.op & Sk.DELETE) === Sk.DELETE && aX.isSchema(Ck.previousValue)) {
              const kk = Ck.previousValue[ik],
                ek = this.callbacks[kk]?.[Sk.DELETE];
              if (ek)
                for (let Ck = ek.length - 1; Ck >= 0; Ck--) try {
                  ek[Ck]()
                } catch (TS) {
                  console.error(TS)
                }
            }
            if (aX.isSchema(Tk)) {
              if (!this.uniqueRefIds.has(Xk)) {
                const kk = wk[Sk.REPLACE];
                if (kk)
                  for (let ek = kk.length - 1; ek >= 0; ek--) try {
                    kk[ek]()
                  } catch (TS) {
                    console.error(TS)
                  }
              }
              const kk = wk[Ck.field];
              if (kk)
                for (let ek = kk.length - 1; ek >= 0; ek--) try {
                  kk[ek](Ck.value, Ck.previousValue)
                } catch (TS) {
                  console.error(TS)
                }
            } else {
              const kk = Ck.dynamicIndex ?? Ck.field;
              if ((Ck.op & Sk.DELETE) === Sk.DELETE) {
                if (void 0 !== Ck.previousValue) {
                  const ek = wk[Sk.DELETE];
                  if (ek)
                    for (let Xk = ek.length - 1; Xk >= 0; Xk--) try {
                      ek[Xk](Ck.previousValue, kk)
                    } catch (TS) {
                      console.error(TS)
                    }
                }
                if ((Ck.op & Sk.ADD) === Sk.ADD) {
                  const ek = wk[Sk.ADD];
                  if (ek)
                    for (let Xk = ek.length - 1; Xk >= 0; Xk--) try {
                      ek[Xk](Ck.value, kk)
                    } catch (TS) {
                      console.error(TS)
                    }
                }
              } else if ((Ck.op & Sk.ADD) === Sk.ADD && Ck.previousValue !== Ck.value) {
                const ek = wk[Sk.ADD];
                if (ek)
                  for (let Xk = ek.length - 1; Xk >= 0; Xk--) try {
                    ek[Xk](Ck.value, kk)
                  } catch (TS) {
                    console.error(TS)
                  }
              }
              if (Ck.value !== Ck.previousValue) {
                const ek = wk[Sk.REPLACE];
                if (ek)
                  for (let Xk = ek.length - 1; Xk >= 0; Xk--) try {
                    ek[Xk](kk, Ck.value)
                  } catch (TS) {
                    console.error(TS)
                  }
              }
            }
            this.uniqueRefIds.add(Xk)
          }
        }
        this.isTriggering = !1
      }
    }
    const XS = {
      get(kk) {
        if (kk instanceof OX) return new CS(kk);
        if ("Vd" in kk.KJ) return new CS(kk.KJ.Vd);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(kk) {
        if (kk instanceof OX) return kS(kk);
        if ("Vd" in kk.KJ) return kS(kk.KJ.Vd);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (kk, ek) => eS(kk, ek)
    };
    class SS {
      _free = [];
      _factory;
      _maxSize;
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = kk, this._maxSize = ek.maxSize ?? 1 / 0;
        const Ck = ek.preallocate ?? 0;
        for (let Xk = 0; Xk < Ck; Xk++) this._free.push(kk())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(kk) {
        aX.reset(kk), this._free.length < this._maxSize && this._free.push(kk)
      }
      get size() {
        return this._free.length
      }
    }

    function oS(kk) {
      return new SS((() => new kk), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Re("map", {
      constructor: oX
    }), Re("array", {
      constructor: XX
    }), Re("set", {
      constructor: wX
    }), Re("collection", {
      constructor: TX
    })
  },
  14156: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      __addDisposableResource: () => zk,
      __assign: () => Tk,
      __asyncDelegator: () => nk,
      __asyncGenerator: () => pk,
      __asyncValues: () => fk,
      __await: () => lk,
      __awaiter: () => Qk,
      __classPrivateFieldGet: () => Mk,
      __classPrivateFieldIn: () => Lk,
      __classPrivateFieldSet: () => jk,
      __createBinding: () => Pk,
      __decorate: () => ik,
      __disposeResources: () => Dk,
      __esDecorate: () => Vk,
      __exportStar: () => xk,
      __extends: () => Sk,
      __generator: () => Jk,
      __importDefault: () => rk,
      __importStar: () => bk,
      __makeTemplateObject: () => Zk,
      __metadata: () => Kk,
      __param: () => Gk,
      __propKey: () => dk,
      __read: () => Ak,
      __rest: () => wk,
      __rewriteRelativeImportExtension: () => Ek,
      __runInitializers: () => Yk,
      __setFunctionName: () => uk,
      __spread: () => yk,
      __spreadArray: () => Rk,
      __spreadArrays: () => Uk,
      __values: () => ck,
      default: () => sk
    });
    var Xk = function(kk, ek) {
      return Xk = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(kk, ek) {
        kk.__proto__ = ek
      } || function(kk, ek) {
        for (var Ck in ek) Object.prototype.hasOwnProperty.call(ek, Ck) && (kk[Ck] = ek[Ck])
      }, Xk(kk, ek)
    };

    function Sk(kk, ek) {
      if ("function" !== typeof ek && null !== ek) throw new TypeError("Class extends value " + String(ek) + " is not a constructor or null");

      function Ck() {
        this.constructor = kk
      }
      Xk(kk, ek), kk.prototype = null === ek ? Object.create(ek) : (Ck.prototype = ek.prototype, new Ck)
    }
    var Tk = function() {
      return Tk = Object.assign || function(kk) {
        for (var ek, Ck = 1, Xk = arguments.length; Ck < Xk; Ck++)
          for (var Sk in ek = arguments[Ck]) Object.prototype.hasOwnProperty.call(ek, Sk) && (kk[Sk] = ek[Sk]);
        return kk
      }, Tk.apply(this, arguments)
    };

    function wk(kk, ek) {
      var Ck = {};
      for (var Xk in kk) Object.prototype.hasOwnProperty.call(kk, Xk) && ek.indexOf(Xk) < 0 && (Ck[Xk] = kk[Xk]);
      if (null != kk && "function" === typeof Object.getOwnPropertySymbols) {
        var Sk = 0;
        for (Xk = Object.getOwnPropertySymbols(kk); Sk < Xk.length; Sk++) ek.indexOf(Xk[Sk]) < 0 && Object.prototype.propertyIsEnumerable.call(kk, Xk[Sk]) && (Ck[Xk[Sk]] = kk[Xk[Sk]])
      }
      return Ck
    }

    function ik(kk, ek, Ck, Xk) {
      var Sk, Tk = arguments.length,
        wk = Tk < 3 ? ek : null === Xk ? Xk = Object.getOwnPropertyDescriptor(ek, Ck) : Xk;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) wk = Reflect.decorate(kk, ek, Ck, Xk);
      else
        for (var ik = kk.length - 1; ik >= 0; ik--)(Sk = kk[ik]) && (wk = (Tk < 3 ? Sk(wk) : Tk > 3 ? Sk(ek, Ck, wk) : Sk(ek, Ck)) || wk);
      return Tk > 3 && wk && Object.defineProperty(ek, Ck, wk), wk
    }

    function Gk(kk, ek) {
      return function(Ck, Xk) {
        ek(Ck, Xk, kk)
      }
    }

    function Vk(kk, ek, Ck, Xk, Sk, Tk) {
      function wk(kk) {
        if (void 0 !== kk && "function" !== typeof kk) throw new TypeError("Function expected");
        return kk
      }
      for (var ik, Gk = Xk.kind, Vk = "getter" === Gk ? "get" : "setter" === Gk ? "set" : "value", Yk = !ek && kk ? Xk.static ? kk : kk.prototype : null, dk = ek || (Yk ? Object.getOwnPropertyDescriptor(Yk, Xk.name) : {}), uk = !1, Kk = Ck.length - 1; Kk >= 0; Kk--) {
        var Qk = {};
        for (var Jk in Xk) Qk[Jk] = "access" === Jk ? {} : Xk[Jk];
        for (var Jk in Xk.access) Qk.access[Jk] = Xk.access[Jk];
        Qk.addInitializer = function(kk) {
          if (uk) throw new TypeError("Cannot add initializers after decoration has completed");
          Tk.push(wk(kk || null))
        };
        var Pk = (0, Ck[Kk])("accessor" === Gk ? {
          get: dk.get,
          set: dk.set
        } : dk[Vk], Qk);
        if ("accessor" === Gk) {
          if (void 0 === Pk) continue;
          if (null === Pk || "object" !== typeof Pk) throw new TypeError("Object expected");
          (ik = wk(Pk.get)) && (dk.get = ik), (ik = wk(Pk.set)) && (dk.set = ik), (ik = wk(Pk.init)) && Sk.unshift(ik)
        } else(ik = wk(Pk)) && ("field" === Gk ? Sk.unshift(ik) : dk[Vk] = ik)
      }
      Yk && Object.defineProperty(Yk, Xk.name, dk), uk = !0
    }

    function Yk(kk, ek, Ck) {
      for (var Xk = arguments.length > 2, Sk = 0; Sk < ek.length; Sk++) Ck = Xk ? ek[Sk].call(kk, Ck) : ek[Sk].call(kk);
      return Xk ? Ck : void 0
    }

    function dk(kk) {
      return "symbol" === typeof kk ? kk : "".concat(kk)
    }

    function uk(kk, ek, Ck) {
      return "symbol" === typeof ek && (ek = ek.description ? "[".concat(ek.description, "]") : ""), Object.defineProperty(kk, "name", {
        configurable: !0,
        value: Ck ? "".concat(Ck, " ", ek) : ek
      })
    }

    function Kk(kk, ek) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(kk, ek)
    }

    function Qk(kk, ek, Ck, Xk) {
      return new(Ck || (Ck = Promise))((function(Sk, Tk) {
        function wk(kk) {
          try {
            Gk(Xk.next(kk))
          } catch (ek) {
            Tk(ek)
          }
        }

        function ik(kk) {
          try {
            Gk(Xk.throw(kk))
          } catch (ek) {
            Tk(ek)
          }
        }

        function Gk(kk) {
          var ek;
          kk.done ? Sk(kk.value) : (ek = kk.value, ek instanceof Ck ? ek : new Ck((function(kk) {
            kk(ek)
          }))).then(wk, ik)
        }
        Gk((Xk = Xk.apply(kk, ek || [])).next())
      }))
    }

    function Jk(kk, ek) {
      var Ck, Xk, Sk, Tk = {
          label: 0,
          sent: function() {
            if (1 & Sk[0]) throw Sk[1];
            return Sk[1]
          },
          trys: [],
          ops: []
        },
        wk = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return wk.next = ik(0), wk.throw = ik(1), wk.return = ik(2), "function" === typeof Symbol && (wk[Symbol.iterator] = function() {
        return this
      }), wk;

      function ik(ik) {
        return function(Gk) {
          return function(ik) {
            if (Ck) throw new TypeError("Generator is already executing.");
            for (; wk && (wk = 0, ik[0] && (Tk = 0)), Tk;) try {
              if (Ck = 1, Xk && (Sk = 2 & ik[0] ? Xk.return : ik[0] ? Xk.throw || ((Sk = Xk.return) && Sk.call(Xk), 0) : Xk.next) && !(Sk = Sk.call(Xk, ik[1])).done) return Sk;
              switch (Xk = 0, Sk && (ik = [2 & ik[0], Sk.value]), ik[0]) {
                case 0:
                case 1:
                  Sk = ik;
                  break;
                case 4:
                  return Tk.label++, {
                    value: ik[1],
                    done: !1
                  };
                case 5:
                  Tk.label++, Xk = ik[1], ik = [0];
                  continue;
                case 7:
                  ik = Tk.ops.pop(), Tk.trys.pop();
                  continue;
                default:
                  if (!(Sk = (Sk = Tk.trys).length > 0 && Sk[Sk.length - 1]) && (6 === ik[0] || 2 === ik[0])) {
                    Tk = 0;
                    continue
                  }
                  if (3 === ik[0] && (!Sk || ik[1] > Sk[0] && ik[1] < Sk[3])) {
                    Tk.label = ik[1];
                    break
                  }
                  if (6 === ik[0] && Tk.label < Sk[1]) {
                    Tk.label = Sk[1], Sk = ik;
                    break
                  }
                  if (Sk && Tk.label < Sk[2]) {
                    Tk.label = Sk[2], Tk.ops.push(ik);
                    break
                  }
                  Sk[2] && Tk.ops.pop(), Tk.trys.pop();
                  continue
              }
              ik = ek.call(kk, Tk)
            } catch (Gk) {
              ik = [6, Gk], Xk = 0
            } finally {
              Ck = Sk = 0
            }
            if (5 & ik[0]) throw ik[1];
            return {
              value: ik[0] ? ik[1] : void 0,
              done: !0
            }
          }([ik, Gk])
        }
      }
    }
    var Pk = Object.create ? function(kk, ek, Ck, Xk) {
      void 0 === Xk && (Xk = Ck);
      var Sk = Object.getOwnPropertyDescriptor(ek, Ck);
      Sk && !("get" in Sk ? !ek.__esModule : Sk.writable || Sk.configurable) || (Sk = {
        enumerable: !0,
        get: function() {
          return ek[Ck]
        }
      }), Object.defineProperty(kk, Xk, Sk)
    } : function(kk, ek, Ck, Xk) {
      void 0 === Xk && (Xk = Ck), kk[Xk] = ek[Ck]
    };

    function xk(kk, ek) {
      for (var Ck in kk) "default" === Ck || Object.prototype.hasOwnProperty.call(ek, Ck) || Pk(ek, kk, Ck)
    }

    function ck(kk) {
      var ek = "function" === typeof Symbol && Symbol.iterator,
        Ck = ek && kk[ek],
        Xk = 0;
      if (Ck) return Ck.call(kk);
      if (kk && "number" === typeof kk.length) return {
        next: function() {
          return kk && Xk >= kk.length && (kk = void 0), {
            value: kk && kk[Xk++],
            done: !kk
          }
        }
      };
      throw new TypeError(ek ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Ak(kk, ek) {
      var Ck = "function" === typeof Symbol && kk[Symbol.iterator];
      if (!Ck) return kk;
      var Xk, Sk, Tk = Ck.call(kk),
        wk = [];
      try {
        for (;
          (void 0 === ek || ek-- > 0) && !(Xk = Tk.next()).done;) wk.push(Xk.value)
      } catch (ik) {
        Sk = {
          error: ik
        }
      } finally {
        try {
          Xk && !Xk.done && (Ck = Tk.return) && Ck.call(Tk)
        } finally {
          if (Sk) throw Sk.error
        }
      }
      return wk
    }

    function yk() {
      for (var kk = [], ek = 0; ek < arguments.length; ek++) kk = kk.concat(Ak(arguments[ek]));
      return kk
    }

    function Uk() {
      for (var kk = 0, ek = 0, Ck = arguments.length; ek < Ck; ek++) kk += arguments[ek].length;
      var Xk = Array(kk),
        Sk = 0;
      for (ek = 0; ek < Ck; ek++)
        for (var Tk = arguments[ek], wk = 0, ik = Tk.length; wk < ik; wk++, Sk++) Xk[Sk] = Tk[wk];
      return Xk
    }

    function Rk(kk, ek, Ck) {
      if (Ck || 2 === arguments.length)
        for (var Xk, Sk = 0, Tk = ek.length; Sk < Tk; Sk++) !Xk && Sk in ek || (Xk || (Xk = Array.prototype.slice.call(ek, 0, Sk)), Xk[Sk] = ek[Sk]);
      return kk.concat(Xk || Array.prototype.slice.call(ek))
    }

    function lk(kk) {
      return this instanceof lk ? (this.v = kk, this) : new lk(kk)
    }

    function pk(kk, ek, Ck) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Xk, Sk = Ck.apply(kk, ek || []),
        Tk = [];
      return Xk = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), wk("next"), wk("throw"), wk("return", (function(kk) {
        return function(ek) {
          return Promise.resolve(ek).then(kk, Vk)
        }
      })), Xk[Symbol.asyncIterator] = function() {
        return this
      }, Xk;

      function wk(kk, ek) {
        Sk[kk] && (Xk[kk] = function(ek) {
          return new Promise((function(Ck, Xk) {
            Tk.push([kk, ek, Ck, Xk]) > 1 || ik(kk, ek)
          }))
        }, ek && (Xk[kk] = ek(Xk[kk])))
      }

      function ik(kk, ek) {
        try {
          (Ck = Sk[kk](ek)).value instanceof lk ? Promise.resolve(Ck.value.v).then(Gk, Vk) : Yk(Tk[0][2], Ck)
        } catch (Xk) {
          Yk(Tk[0][3], Xk)
        }
        var Ck
      }

      function Gk(kk) {
        ik("next", kk)
      }

      function Vk(kk) {
        ik("throw", kk)
      }

      function Yk(kk, ek) {
        kk(ek), Tk.shift(), Tk.length && ik(Tk[0][0], Tk[0][1])
      }
    }

    function nk(kk) {
      var ek, Ck;
      return ek = {}, Xk("next"), Xk("throw", (function(kk) {
        throw kk
      })), Xk("return"), ek[Symbol.iterator] = function() {
        return this
      }, ek;

      function Xk(Xk, Sk) {
        ek[Xk] = kk[Xk] ? function(ek) {
          return (Ck = !Ck) ? {
            value: lk(kk[Xk](ek)),
            done: !1
          } : Sk ? Sk(ek) : ek
        } : Sk
      }
    }

    function fk(kk) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var ek, Ck = kk[Symbol.asyncIterator];
      return Ck ? Ck.call(kk) : (kk = ck(kk), ek = {}, Xk("next"), Xk("throw"), Xk("return"), ek[Symbol.asyncIterator] = function() {
        return this
      }, ek);

      function Xk(Ck) {
        ek[Ck] = kk[Ck] && function(ek) {
          return new Promise((function(Xk, Sk) {
            (function(kk, ek, Ck, Xk) {
              Promise.resolve(Xk).then((function(ek) {
                kk({
                  value: ek,
                  done: Ck
                })
              }), ek)
            })(Xk, Sk, (ek = kk[Ck](ek)).done, ek.value)
          }))
        }
      }
    }

    function Zk(kk, ek) {
      return Object.defineProperty ? Object.defineProperty(kk, "raw", {
        value: ek
      }) : kk.raw = ek, kk
    }
    var ak = Object.create ? function(kk, ek) {
        Object.defineProperty(kk, "default", {
          enumerable: !0,
          value: ek
        })
      } : function(kk, ek) {
        kk.default = ek
      },
      qk = function(kk) {
        return qk = Object.getOwnPropertyNames || function(kk) {
          var ek = [];
          for (var Ck in kk) Object.prototype.hasOwnProperty.call(kk, Ck) && (ek[ek.length] = Ck);
          return ek
        }, qk(kk)
      };

    function bk(kk) {
      if (kk && kk.__esModule) return kk;
      var ek = {};
      if (null != kk)
        for (var Ck = qk(kk), Xk = 0; Xk < Ck.length; Xk++) "default" !== Ck[Xk] && Pk(ek, kk, Ck[Xk]);
      return ak(ek, kk), ek
    }

    function rk(kk) {
      return kk && kk.__esModule ? kk : {
        default: kk
      }
    }

    function Mk(kk, ek, Ck, Xk) {
      if ("a" === Ck && !Xk) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ek ? kk !== ek || !Xk : !ek.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Ck ? Xk : "a" === Ck ? Xk.call(kk) : Xk ? Xk.value : ek.get(kk)
    }

    function jk(kk, ek, Ck, Xk, Sk) {
      if ("m" === Xk) throw new TypeError("Private method is not writable");
      if ("a" === Xk && !Sk) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ek ? kk !== ek || !Sk : !ek.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Xk ? Sk.call(kk, Ck) : Sk ? Sk.value = Ck : ek.set(kk, Ck), Ck
    }

    function Lk(kk, ek) {
      if (null === ek || "object" !== typeof ek && "function" !== typeof ek) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof kk ? ek === kk : kk.has(ek)
    }

    function zk(kk, ek, Ck) {
      if (null !== ek && void 0 !== ek) {
        if ("object" !== typeof ek && "function" !== typeof ek) throw new TypeError("Object expected.");
        var Xk, Sk;
        if (Ck) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Xk = ek[Symbol.asyncDispose]
        }
        if (void 0 === Xk) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Xk = ek[Symbol.dispose], Ck && (Sk = Xk)
        }
        if ("function" !== typeof Xk) throw new TypeError("Object not disposable.");
        Sk && (Xk = function() {
          try {
            Sk.call(this)
          } catch (kk) {
            return Promise.reject(kk)
          }
        }), kk.stack.push({
          value: ek,
          dispose: Xk,
          async: Ck
        })
      } else Ck && kk.stack.push({
        async: !0
      });
      return ek
    }
    var hk = "function" === typeof SuppressedError ? SuppressedError : function(kk, ek, Ck) {
      var Xk = new Error(Ck);
      return Xk.name = "SuppressedError", Xk.error = kk, Xk.suppressed = ek, Xk
    };

    function Dk(kk) {
      function ek(ek) {
        kk.error = kk.hasError ? new hk(ek, kk.error, "An error was suppressed during disposal.") : ek, kk.hasError = !0
      }
      var Ck, Xk = 0;
      return function Sk() {
        for (; Ck = kk.stack.pop();) try {
          if (!Ck.async && 1 === Xk) return Xk = 0, kk.stack.push(Ck), Promise.resolve().then(Sk);
          if (Ck.dispose) {
            var Tk = Ck.dispose.call(Ck.value);
            if (Ck.async) return Xk |= 2, Promise.resolve(Tk).then(Sk, (function(kk) {
              return ek(kk), Sk()
            }))
          } else Xk |= 1
        } catch (wk) {
          ek(wk)
        }
        if (1 === Xk) return kk.hasError ? Promise.reject(kk.error) : Promise.resolve();
        if (kk.hasError) throw kk.error
      }()
    }

    function Ek(kk, ek) {
      return "string" === typeof kk && /^\.\.?\//.test(kk) ? kk.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(kk, Ck, Xk, Sk, Tk) {
        return Ck ? ek ? ".jsx" : ".js" : !Xk || Sk && Tk ? Xk + Sk + "." + Tk.toLowerCase() + "js" : kk
      })) : kk
    }
    const sk = {
      __extends: Sk,
      __assign: Tk,
      __rest: wk,
      __decorate: ik,
      __param: Gk,
      __esDecorate: Vk,
      __runInitializers: Yk,
      __propKey: dk,
      __setFunctionName: uk,
      __metadata: Kk,
      __awaiter: Qk,
      __generator: Jk,
      __createBinding: Pk,
      __exportStar: xk,
      __values: ck,
      __read: Ak,
      __spread: yk,
      __spreadArrays: Uk,
      __spreadArray: Rk,
      __await: lk,
      __asyncGenerator: pk,
      __asyncDelegator: nk,
      __asyncValues: fk,
      __makeTemplateObject: Zk,
      __importStar: bk,
      __importDefault: rk,
      __classPrivateFieldGet: Mk,
      __classPrivateFieldSet: jk,
      __classPrivateFieldIn: Lk,
      __addDisposableResource: zk,
      __disposeResources: Dk,
      __rewriteRelativeImportExtension: Ek
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);