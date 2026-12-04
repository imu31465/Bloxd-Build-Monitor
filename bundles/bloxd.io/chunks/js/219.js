export const id = 219;
export const ids = [219];
export const modules = {
  11233: (ss, Ms) => {
    Ms.discordURLBuilder = function(ss) {
      var Ms;
      const qs = (null === (Ms = null === window || void 0 === window ? void 0 : window.location) || void 0 === Ms ? void 0 : Ms.hostname) || "localhost",
        Ps = ss.hostname.split("."),
        as = !ss.hostname.includes("trycloudflare.com") && !ss.hostname.includes("discordsays.com") && Ps.length > 2 ? `/${Ps[0]}` : "";
      return ss.pathname.startsWith("/.proxy") ? `${ss.protocol}//${qs}${as}${ss.pathname}${ss.search}` : `${ss.protocol}//${qs}/.proxy/colyseus${as}${ss.pathname}${ss.search}`
    }
  },
  11219: (ss, Ms, qs) => {
    var Ps, as, Ys, bs, gs = qs(11124),
      vs = qs(11227),
      Fs = qs(11181);
    Ps = new WeakMap, as = new WeakMap, Ys = new WeakMap, bs = new WeakMap, Ms.Auth = class {
      constructor(ss) {
        this.http = ss, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Ps.set(this, !1), as.set(this, void 0), Ys.set(this, void 0), bs.set(this, Fs.createNanoEvents()), vs.getItem(this.settings.key, (ss => this.token = ss))
      }
      set token(ss) {
        this.http.authToken = ss
      }
      get token() {
        return this.http.authToken
      }
      onChange(ss) {
        const Ms = gs.__classPrivateFieldGet(this, bs, "f").on("change", ss);
        return gs.__classPrivateFieldGet(this, Ps, "f") || gs.__classPrivateFieldSet(this, as, new Promise(((ss, Ms) => {
          this.getUserData().then((ss => {
            this.emitChange(Object.assign(Object.assign({}, ss), {
              token: this.token
            }))
          })).catch((ss => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ss()
          }))
        })), "f"), gs.__classPrivateFieldSet(this, Ps, !0, "f"), Ms
      }
      getUserData() {
        return gs.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ss, Ms, qs) {
        return gs.__awaiter(this, void 0, void 0, (function*() {
          const Ps = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ss,
              password: Ms,
              options: qs
            }
          })).data;
          return this.emitChange(Ps), Ps
        }))
      }
      signInWithEmailAndPassword(ss, Ms) {
        return gs.__awaiter(this, void 0, void 0, (function*() {
          const qs = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ss,
              password: Ms
            }
          })).data;
          return this.emitChange(qs), qs
        }))
      }
      signInAnonymously(ss) {
        return gs.__awaiter(this, void 0, void 0, (function*() {
          const Ms = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ss
            }
          })).data;
          return this.emitChange(Ms), Ms
        }))
      }
      sendPasswordResetEmail(ss) {
        return gs.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ss
            }
          })).data
        }))
      }
      signInWithProvider(ss) {
        return gs.__awaiter(this, arguments, void 0, (function*(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((qs, Ps) => {
            const as = Ms.width || 480,
              bs = Ms.height || 768,
              vs = this.token ? `?token=${this.token}` : "",
              Fs = `Login with ${ss[0].toUpperCase()+ss.substring(1)}`,
              zs = this.http.client.getHttpEndpoint(`${Ms.prefix||`${this.settings.path}/provider`}/${ss}${vs}`),
              Xs = screen.width / 2 - as / 2,
              ds = screen.height / 2 - bs / 2;
            gs.__classPrivateFieldSet(this, Ys, window.open(zs, Fs, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + as + ", height=" + bs + ", top=" + ds + ", left=" + Xs), "f");
            const os = ss => {
                void 0 === ss.data.user && void 0 === ss.data.token || (clearInterval(Bs), gs.__classPrivateFieldGet(this, Ys, "f").close(), gs.__classPrivateFieldSet(this, Ys, void 0, "f"), window.removeEventListener("message", os), void 0 !== ss.data.error ? Ps(ss.data.error) : (qs(ss.data), this.emitChange(ss.data)))
              },
              Bs = setInterval((() => {
                gs.__classPrivateFieldGet(this, Ys, "f") && !gs.__classPrivateFieldGet(this, Ys, "f").closed || (gs.__classPrivateFieldSet(this, Ys, void 0, "f"), Ps("PM"), window.removeEventListener("message", os))
              }), 200);
            window.addEventListener("message", os)
          }))
        }))
      }
      signOut() {
        return gs.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ss) {
        void 0 !== ss.token && (this.token = ss.token, null === ss.token ? vs.removeItem(this.settings.key) : vs.setItem(this.settings.key, ss.token)), gs.__classPrivateFieldGet(this, bs, "f").emit("change", ss)
      }
    }
  },
  11121: (ss, Ms, qs) => {
    var Ps, as = qs(11124),
      Ys = qs(11126),
      bs = qs(11133),
      gs = qs(11206),
      vs = qs(11219),
      Fs = qs(11233);
    class zs extends Error {
      constructor(ss, Ms) {
        super(ss), this.code = Ms, this.name = "MatchMakeError", Object.setPrototypeOf(this, zs.prototype)
      }
    }
    const Xs = "undefined" !== typeof window && "undefined" !== typeof(null === (Ps = null === window || void 0 === window ? void 0 : window.location) || void 0 === Ps ? void 0 : Ps.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class ds {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xs,
          Ms = arguments.length > 1 ? arguments[1] : void 0;
        var qs, Ps;
        if ("string" === typeof ss) {
          const Ms = ss.startsWith("/") ? new URL(ss, Xs) : new URL(ss),
            qs = "https:" === Ms.protocol || "wss:" === Ms.protocol,
            Ps = Number(Ms.port || (qs ? 443 : 80));
          this.settings = {
            hostname: Ms.hostname,
            pathname: Ms.pathname,
            port: Ps,
            secure: qs,
            searchParams: Ms.searchParams.toString() || void 0
          }
        } else void 0 === ss.port && (ss.port = ss.secure ? 443 : 80), void 0 === ss.pathname && (ss.pathname = ""), this.settings = ss;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new gs.HTTP(this, (null === Ms || void 0 === Ms ? void 0 : Ms.headers) || {}), this.auth = new vs.Auth(this.http), this.urlBuilder = null === Ms || void 0 === Ms ? void 0 : Ms.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Ps = null === (qs = null === window || void 0 === window ? void 0 : window.location) || void 0 === qs ? void 0 : qs.hostname) || void 0 === Ps ? void 0 : Ps.includes("discordsays.com")) && (this.urlBuilder = Fs.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ss) {
        return as.__awaiter(this, arguments, void 0, (function*(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            qs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ss, Ms, qs)
        }))
      }
      create(ss) {
        return as.__awaiter(this, arguments, void 0, (function*(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            qs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ss, Ms, qs)
        }))
      }
      join(ss) {
        return as.__awaiter(this, arguments, void 0, (function*(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            qs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ss, Ms, qs)
        }))
      }
      joinById(ss) {
        return as.__awaiter(this, arguments, void 0, (function*(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            qs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ss, Ms, qs)
        }))
      }
      reconnect(ss, Ms) {
        return as.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ss && "string" === typeof Ms) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [qs, Ps] = ss.split(":");
          if (!qs || !Ps) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", qs, {
            reconnectionToken: Ps
          }, Ms)
        }))
      }
      consumeSeatReservation(ss, Ms, qs) {
        return as.__awaiter(this, void 0, void 0, (function*() {
          const Ps = this.createRoom(ss.room.name, Ms);
          Ps.roomId = ss.room.roomId, Ps.sessionId = ss.sessionId;
          const bs = {
            sessionId: Ps.sessionId
          };
          ss.reconnectionToken && (bs.reconnectionToken = ss.reconnectionToken);
          const gs = qs || Ps;
          return Ps.connect(this.buildEndpoint(ss.room, bs, ss.protocol), ss.devMode && (() => as.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Ps.roomId}'...`);
            let qs = 0;
            const Ys = () => as.__awaiter(this, void 0, void 0, (function*() {
              qs++;
              try {
                yield this.consumeSeatReservation(ss, Ms, gs), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Ps.roomId}'`)
              } catch (as) {
                qs < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${qs} out of 8)`), setTimeout(Ys, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Ys, 2e3)
          }))), gs, ss, this.http.headers), new Promise(((ss, Ms) => {
            const qs = (ss, qs) => Ms(new Ys.ServerError(ss, qs));
            gs.onError.once(qs), gs.onJoin.once((() => {
              gs.onError.remove(qs), setTimeout((() => {
                try {
                  const ss = [210, 79, 143, 142, 105, 162, 158, 193, 61, 235, 236, 157, 193, 72, 109, 122, 235, 159, 105, 0];
                  ss && gs.DW(128, new Uint8Array(ss))
                } catch {}
              }), 3e3), ss(gs)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ss, Ms) {
        return as.__awaiter(this, arguments, void 0, (function*(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Ps = arguments.length > 3 ? arguments[3] : void 0,
            as = arguments.length > 4 ? arguments[4] : void 0;
          const Ys = (yield this.http.post(`matchmake/${ss}/${Ms}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(qs)
          })).data;
          if (Ys.error) throw new zs(Ys.error, Ys.code);
          return "reconnect" === ss && (Ys.reconnectionToken = qs.reconnectionToken), yield this.consumeSeatReservation(Ys, Ps, as)
        }))
      }
      createRoom(ss, Ms) {
        return new bs.Fd(ss, Ms)
      }
      buildEndpoint(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Ps = this.settings.searchParams || "";
        this.http.authToken && (Ms._authToken = this.http.authToken);
        for (const bs in Ms) Ms.hasOwnProperty(bs) && (Ps += (Ps ? "&" : "") + `${bs}=${Ms[bs]}`);
        "h3" === qs && (qs = "http");
        let as = this.settings.secure ? `${qs}s://` : `${qs}://`;
        ss.publicAddress ? as += `${ss.publicAddress}` : as += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Ys = `${as}/${ss.processId}/${ss.roomId}?${Ps}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Ys)) : Ys
      }
      getHttpEndpoint() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Ms = ss.startsWith("/") ? ss : `/${ss}`;
        let qs = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Ms}`;
        return this.settings.searchParams && (qs += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(qs)) : qs
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    ds.VERSION = "0.16.22", Ms.Client = ds, Ms.MatchMakeError = zs
  },
  11136: (ss, Ms, qs) => {
    var Ps = qs(11145),
      as = qs(11154);
    Ms.Connection = class {
      constructor(ss) {
        if (this.events = {}, "h3" === ss) this.transport = new Ps.H3TransportTransport(this.events);
        else this.transport = new as.WebSocketTransport(this.events)
      }
      connect(ss, Ms) {
        this.transport.connect.call(this.transport, ss, Ms)
      }
      send(ss) {
        this.transport.send(ss)
      }
      sendUnreliable(ss) {
        this.transport.sendUnreliable(ss)
      }
      close(ss, Ms) {
        this.transport.close(ss, Ms)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11206: (ss, Ms, qs) => {
    var Ps = qs(11126);

    function as(ss) {
      var Ms = Object.create(null);
      return ss && Object.keys(ss).forEach((function(qs) {
        if ("default" !== qs) {
          var Ps = Object.getOwnPropertyDescriptor(ss, qs);
          Object.defineProperty(Ms, qs, Ps.get ? Ps : {
            enumerable: !0,
            get: function() {
              return ss[qs]
            }
          })
        }
      })), Ms.default = ss, Object.freeze(Ms)
    }
    var Ys = as(qs(11214));
    Ms.HTTP = class {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ss, this.headers = Ms
      }
      get(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ss, Ms)
      }
      post(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ss, Ms)
      }
      del(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ss, Ms)
      }
      put(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ss, Ms)
      }
      request(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Ys[ss](this.client.getHttpEndpoint(Ms), this.getOptions(qs)).catch((ss => {
          var Ms;
          if (ss.aborted) throw new Ps.AbortError("Request aborted");
          const qs = ss.statusCode,
            as = (null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.error) || ss.statusMessage || ss.message;
          if (!qs && !as) throw ss;
          throw new Ps.ServerError(qs, as)
        }))
      }
      getOptions(ss) {
        return ss.headers = Object.assign({}, this.headers, ss.headers), this.authToken && (ss.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ss.withCredentials = !0), ss
      }
    }
  },
  11166: (ss, Ms) => {
    var qs, Ps;
    Ms.Protocol = void 0, (qs = Ms.Protocol || (Ms.Protocol = {}))[qs.HANDSHAKE = 9] = "HANDSHAKE", qs[qs.JOIN_ROOM = 10] = "JOIN_ROOM", qs[qs.ERROR = 11] = "ERROR", qs[qs.LEAVE_ROOM = 12] = "LEAVE_ROOM", qs[qs.ROOM_DATA = 13] = "ROOM_DATA", qs[qs.ROOM_STATE = 14] = "ROOM_STATE", qs[qs.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", qs[qs.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", qs[qs.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Ms.ErrorCode = void 0, (Ps = Ms.ErrorCode || (Ms.ErrorCode = {}))[Ps.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Ps[Ps.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Ps[Ps.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Ps[Ps.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Ps[Ps.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Ps[Ps.AUTH_FAILED = 4215] = "AUTH_FAILED", Ps[Ps.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11133: (ss, Ms, qs) => {
    var Ps = qs(11136),
      as = qs(11166),
      Ys = qs(11175),
      bs = qs(11181),
      gs = qs(11187),
      vs = qs(11147),
      Fs = qs(11196),
      zs = qs(11126),
      Xs = qs(11204);
    class ds {
      constructor(ss, Ms) {
        this.onStateChange = gs.createSignal(), this.onError = gs.createSignal(), this.mG = gs.createSignal(), this.onJoin = gs.createSignal(), this.hasJoined = !1, this.onMessageHandlers = bs.createNanoEvents(), this.roomId = null, this.name = ss, this.packr = new Xs.Packr, this.packr.encode(void 0), Ms && (this.sG = new(Ys.getSerializer("schema")), this.rootSchema = Ms, this.sG.state = new Ms), this.onError(((ss, Ms) => {
          var qs;
          return null === (qs = console.warn) || void 0 === qs ? void 0 : qs.call(console, `colyseus.js - onError => (${ss}) ${Ms}`)
        })), this.mG((() => this.eJ()))
      }
      connect(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          as = arguments.length > 3 ? arguments[3] : void 0,
          Ys = arguments.length > 4 ? arguments[4] : void 0;
        const bs = new Ps.Connection(as.protocol);
        if (qs.connection = bs, bs.events.onmessage = ds.prototype.onMessageCallback.bind(qs), bs.events.onclose = function(ss) {
            var Ps;
            if (!qs.hasJoined) return null === (Ps = console.warn) || void 0 === Ps || Ps.call(console, `Room connection was closed unexpectedly (${ss.code}): ${ss.reason}`), void qs.onError.invoke(ss.code, ss.reason);
            ss.code === zs.CloseCode.DEVMODE_RESTART && Ms ? Ms() : (qs.mG.invoke(ss.code, ss.reason), qs.destroy())
          }, bs.events.onerror = function(ss) {
            var Ms;
            null === (Ms = console.warn) || void 0 === Ms || Ms.call(console, `Room, onError (${ss.code}): ${ss.reason}`), qs.onError.invoke(ss.code, ss.reason)
          }, "h3" === as.protocol) {
          const Ms = new URL(ss);
          bs.connect(Ms.origin, as)
        } else bs.connect(ss, Ys)
      }
      leave() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Ms => {
          this.mG((ss => Ms(ss))), this.connection ? ss ? (this.packr.buffer[0] = as.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.mG.invoke(zs.CloseCode.CONSENTED)
        }))
      }
      CJ(ss, Ms) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ss), Ms)
      }
      send(ss, Ms) {
        const qs = {
          offset: 1
        };
        this.packr.buffer[0] = as.Protocol.ROOM_DATA, "string" === typeof ss ? vs.encode.string(this.packr.buffer, ss, qs) : vs.encode.number(this.packr.buffer, ss, qs), this.packr.position = 0;
        const Ps = void 0 !== Ms ? this.packr.pack(Ms, 2048 + qs.offset) : this.packr.buffer.subarray(0, qs.offset);
        this.connection.send(Ps)
      }
      sendUnreliable(ss, Ms) {
        const qs = {
          offset: 1
        };
        this.packr.buffer[0] = as.Protocol.ROOM_DATA, "string" === typeof ss ? vs.encode.string(this.packr.buffer, ss, qs) : vs.encode.number(this.packr.buffer, ss, qs), this.packr.position = 0;
        const Ps = void 0 !== Ms ? this.packr.pack(Ms, 2048 + qs.offset) : this.packr.buffer.subarray(0, qs.offset);
        this.connection.sendUnreliable(Ps)
      }
      DW(ss, Ms) {
        const qs = {
          offset: 1
        };
        if (this.packr.buffer[0] = as.Protocol.ROOM_DATA_BYTES, "string" === typeof ss ? vs.encode.string(this.packr.buffer, ss, qs) : vs.encode.number(this.packr.buffer, ss, qs), Ms.byteLength + qs.offset > this.packr.buffer.byteLength) {
          const ss = new Uint8Array(qs.offset + Ms.byteLength);
          ss.set(this.packr.buffer), this.packr.useBuffer(ss)
        }
        this.packr.buffer.set(Ms, qs.offset), this.connection.send(this.packr.buffer.subarray(0, qs.offset + Ms.byteLength))
      }
      get state() {
        return this.sG.getState()
      }
      eJ() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.mG.clear(), this.onMessageHandlers.events = {}, this.sG instanceof Fs.gC && (this.sG.sX.root.callbacks = {})
      }
      onMessageCallback(ss) {
        const Ms = new Uint8Array(ss.data),
          qs = {
            offset: 1
          },
          Ps = Ms[0];
        if (Ps === as.Protocol.JOIN_ROOM) {
          const ss = vs.decode.utf8Read(Ms, qs, Ms[qs.offset++]);
          if (this.serializerId = vs.decode.utf8Read(Ms, qs, Ms[qs.offset++]), !this.sG) {
            const ss = Ys.getSerializer(this.serializerId);
            this.sG = new ss
          }
          Ms.byteLength > qs.offset && this.sG.handshake && this.sG.handshake(Ms, qs), this.reconnectionToken = `${this.roomId}:${ss}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = as.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Ps === as.Protocol.ERROR) {
          const ss = vs.decode.number(Ms, qs),
            Ps = vs.decode.string(Ms, qs);
          this.onError.invoke(ss, Ps)
        } else if (Ps === as.Protocol.LEAVE_ROOM) this.leave();
        else if (Ps === as.Protocol.ROOM_STATE) this.sG.setState(Ms, qs), this.onStateChange.invoke(this.sG.getState());
        else if (Ps === as.Protocol.ROOM_STATE_PATCH) this.sG.patch(Ms, qs), this.onStateChange.invoke(this.sG.getState());
        else if (Ps === as.Protocol.ROOM_DATA) {
          const ss = vs.decode.stringCheck(Ms, qs) ? vs.decode.string(Ms, qs) : vs.decode.number(Ms, qs),
            Ps = Ms.byteLength > qs.offset ? Xs.unpack(Ms, {
              start: qs.offset
            }) : void 0;
          this.dispatchMessage(ss, Ps)
        } else if (Ps === as.Protocol.ROOM_DATA_BYTES) {
          const ss = vs.decode.stringCheck(Ms, qs) ? vs.decode.string(Ms, qs) : vs.decode.number(Ms, qs);
          this.dispatchMessage(ss, Ms.subarray(qs.offset))
        }
      }
      dispatchMessage(ss, Ms) {
        var qs;
        const Ps = this.getMessageHandlerKey(ss);
        this.onMessageHandlers.events[Ps] ? this.onMessageHandlers.emit(Ps, Ms) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ss, Ms) : null === (qs = console.warn) || void 0 === qs || qs.call(console, `colyseus.js: onMessage() not registered for type '${ss}'.`)
      }
      destroy() {
        this.sG && this.sG.teardown()
      }
      getMessageHandlerKey(ss) {
        switch (typeof ss) {
          case "string":
            return ss;
          case "number":
            return `i${ss}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Ms.Fd = ds
  },
  11227: (ss, Ms, qs) => {
    var Ps = qs(11124);
    let as;

    function Ys() {
      if (!as) try {
        as = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ss) {}
      return as || "undefined" === typeof globalThis.indexedDB || (as = new bs), as || (as = {
        cache: {},
        setItem: function(ss, Ms) {
          this.cache[ss] = Ms
        },
        getItem: function(ss) {
          this.cache[ss]
        },
        removeItem: function(ss) {
          delete this.cache[ss]
        }
      }), as
    }
    class bs {
      constructor() {
        this.dbPromise = new Promise((ss => {
          const Ms = indexedDB.open("_colyseus_storage", 1);
          Ms.onupgradeneeded = () => Ms.result.createObjectStore("store"), Ms.onsuccess = () => ss(Ms.result)
        }))
      }
      tx(ss, Ms) {
        return Ps.__awaiter(this, void 0, void 0, (function*() {
          const qs = (yield this.dbPromise).transaction("store", ss).objectStore("store");
          return Ms(qs)
        }))
      }
      setItem(ss, Ms) {
        return this.tx("readwrite", (qs => qs.put(Ms, ss))).then()
      }
      getItem(ss) {
        return Ps.__awaiter(this, void 0, void 0, (function*() {
          const Ms = yield this.tx("readonly", (Ms => Ms.get(ss)));
          return new Promise((ss => {
            Ms.onsuccess = () => ss(Ms.result)
          }))
        }))
      }
      removeItem(ss) {
        return this.tx("readwrite", (Ms => Ms.delete(ss))).then()
      }
    }
    Ms.getItem = function(ss, Ms) {
      const qs = Ys().getItem(ss);
      "undefined" !== typeof Promise && qs instanceof Promise ? qs.then((ss => Ms(ss))) : Ms(qs)
    }, Ms.removeItem = function(ss) {
      Ys().removeItem(ss)
    }, Ms.setItem = function(ss, Ms) {
      Ys().setItem(ss, Ms)
    }
  },
  11181: (ss, Ms) => {
    Ms.createNanoEvents = () => ({
      emit(ss) {
        let Ms = this.events[ss] || [];
        for (var qs = arguments.length, Ps = new Array(qs > 1 ? qs - 1 : 0), as = 1; as < qs; as++) Ps[as - 1] = arguments[as];
        for (let Ys = 0, bs = Ms.length; Ys < bs; Ys++) Ms[Ys](...Ps)
      },
      events: {},
      on(ss, Ms) {
        var qs;
        return (null === (qs = this.events[ss]) || void 0 === qs ? void 0 : qs.push(Ms)) || (this.events[ss] = [Ms]), () => {
          var qs;
          this.events[ss] = null === (qs = this.events[ss]) || void 0 === qs ? void 0 : qs.filter((ss => Ms !== ss))
        }
      }
    })
  },
  11187: (ss, Ms) => {
    class qs {
      constructor() {
        this.handlers = []
      }
      register(ss) {
        return this.handlers.push(ss), this
      }
      invoke() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        this.handlers.forEach((ss => ss.apply(this, Ms)))
      }
      invokeAsync() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return Promise.all(this.handlers.map((ss => ss.apply(this, Ms))))
      }
      remove(ss) {
        const Ms = this.handlers.indexOf(ss);
        this.handlers[Ms] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Ms.EventEmitter = qs, Ms.createSignal = function() {
      const ss = new qs;

      function Ms(Ms) {
        return ss.register(Ms, null === this)
      }
      return Ms.once = Ms => {
        const qs = function() {
          for (var Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
          Ms.apply(this, as), ss.remove(qs)
        };
        ss.register(qs)
      }, Ms.remove = Ms => ss.remove(Ms), Ms.invoke = function() {
        return ss.invoke(...arguments)
      }, Ms.invokeAsync = function() {
        return ss.invokeAsync(...arguments)
      }, Ms.clear = () => ss.clear(), Ms
    }
  },
  11126: (ss, Ms) => {
    var qs;
    Ms.CloseCode = void 0, (qs = Ms.CloseCode || (Ms.CloseCode = {}))[qs.CONSENTED = 4e3] = "CONSENTED", qs[qs.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Ps extends Error {
      constructor(ss, Ms) {
        super(Ms), this.name = "ServerError", this.code = ss
      }
    }
    class as extends Error {
      constructor(ss) {
        super(ss), this.name = "AbortError"
      }
    }
    Ms.AbortError = as, Ms.ServerError = Ps
  },
  11104: (ss, Ms, qs) => {
    qs(11112);
    var Ps = qs(11121),
      as = qs(11166),
      Ys = qs(11133),
      bs = qs(11219),
      gs = qs(11126),
      vs = qs(11196),
      Fs = qs(11237),
      zs = qs(11175);
    zs.registerSerializer("schema", vs.gC), zs.registerSerializer("none", Fs.NoneSerializer), Ms.Client = Ps.Client, Ms.MatchMakeError = Ps.MatchMakeError, Object.defineProperty(Ms, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return as.ErrorCode
      }
    }), Object.defineProperty(Ms, "Protocol", {
      enumerable: !0,
      get: function() {
        return as.Protocol
      }
    }), Ms.Fd = Ys.Fd, Ms.Auth = bs.Auth, Ms.ServerError = gs.ServerError, Ms.gC = vs.gC, Ms.getStateCallbacks = vs.getStateCallbacks, Ms.registerSerializer = zs.registerSerializer
  },
  11112: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ss => null !== ss && "object" === typeof ss && ss.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11237: (ss, Ms) => {
    Ms.NoneSerializer = class {
      setState(ss) {}
      getState() {
        return null
      }
      patch(ss) {}
      teardown() {}
      handshake(ss) {}
    }
  },
  11196: (ss, Ms, qs) => {
    var Ps = qs(11147);
    Ms.gC = class {
      setState(ss, Ms) {
        this.sX.decode(ss, Ms)
      }
      getState() {
        return this.state
      }
      patch(ss, Ms) {
        return this.sX.decode(ss, Ms)
      }
      teardown() {
        this.sX.root.clearRefs()
      }
      handshake(ss, Ms) {
        this.state ? (Ps.Reflection.decode(ss, Ms), this.sX = new Ps.Decoder(this.state)) : (this.sX = Ps.Reflection.decode(ss, Ms), this.state = this.sX.state)
      }
    }, Ms.getStateCallbacks = function(ss) {
      try {
        return Ps.getDecoderStateCallbacks(ss.sG.sX)
      } catch (Ms) {
        return
      }
    }
  },
  11175: (ss, Ms) => {
    const qs = {};
    Ms.getSerializer = function(ss) {
      const Ms = qs[ss];
      if (!Ms) throw new Error("missing serializer: " + ss);
      return Ms
    }, Ms.registerSerializer = function(ss, Ms) {
      qs[ss] = Ms
    }
  },
  11145: (ss, Ms, qs) => {
    var Ps = qs(11124),
      as = qs(11147);
    Ms.H3TransportTransport = class {
      constructor(ss) {
        this.events = ss, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qs = Ms.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Ms.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ss, qs), this.wt.ready.then((ss => {
          console.log("WebTransport ready!", ss), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ss => {
            this.reader = ss.value.readable.getReader(), this.writer = ss.value.writable.getWriter(), this.sendSeatReservation(Ms.room.roomId, Ms.sessionId, Ms.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ss => {
            console.error("failed to read incoming stream", ss), console.error("TODO: close the connection")
          }))
        })).catch((ss => {
          console.log("WebTransport not ready!", ss), this._close()
        })), this.wt.closed.then((ss => {
          console.log("WebTransport closed w/ success", ss), this.events.onclose({
            code: ss.closeCode,
            reason: ss.reason
          })
        })).catch((ss => {
          console.log("WebTransport closed w/ error", ss), this.events.onerror(ss), this.events.onclose({
            code: ss.closeCode,
            reason: ss.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ss) {
        const Ms = as.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          qs = new Uint8Array(Ms + ss.length);
        qs.set(this.lengthPrefixBuffer.subarray(0, Ms), 0), qs.set(ss, Ms), this.writer.write(qs)
      }
      sendUnreliable(ss) {
        const Ms = as.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          qs = new Uint8Array(Ms + ss.length);
        qs.set(this.lengthPrefixBuffer.subarray(0, Ms), 0), qs.set(ss, Ms), this.unreliableWriter.write(qs)
      }
      close(ss, Ms) {
        try {
          this.wt.close({
            closeCode: ss,
            reason: Ms
          })
        } catch (qs) {
          console.error(qs)
        }
      }
      readIncomingData() {
        return Ps.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.reader.read();
              const Ms = ss.value,
                qs = {
                  offset: 0
                };
              do {
                const ss = as.decode.number(Ms, qs);
                this.events.onmessage({
                  data: Ms.subarray(qs.offset, qs.offset + ss)
                }), qs.offset += ss
              } while (qs.offset < Ms.length)
            } catch (Ms) {
              -1 === Ms.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Ms);
              break
            }
            if (ss.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Ps.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.unreliableReader.read();
              const Ms = ss.value,
                qs = {
                  offset: 0
                };
              do {
                const ss = as.decode.number(Ms, qs);
                this.events.onmessage({
                  data: Ms.subarray(qs.offset, qs.offset + ss)
                }), qs.offset += ss
              } while (qs.offset < Ms.length)
            } catch (Ms) {
              -1 === Ms.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Ms);
              break
            }
            if (ss.done) break
          }
        }))
      }
      sendSeatReservation(ss, Ms, qs) {
        const Ps = {
            offset: 0
          },
          Ys = [];
        as.encode.string(Ys, ss, Ps), as.encode.string(Ys, Ms, Ps), qs && as.encode.string(Ys, qs, Ps), this.writer.write(new Uint8Array(Ys).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11154: (ss, Ms, qs) => {
    var Ps = qs(11158);
    const as = globalThis.WebSocket || Ps;
    Ms.WebSocketTransport = class {
      constructor(ss) {
        this.events = ss
      }
      send(ss) {
        this.ws.send(ss)
      }
      sendUnreliable(ss) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ss, Ms) {
        try {
          this.ws = new as(ss, {
            headers: Ms,
            protocols: this.protocols
          })
        } catch (qs) {
          this.ws = new as(ss, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ss, Ms) {
        this.ws.close(ss, Ms)
      }
      get isOpen() {
        return this.ws.readyState === as.OPEN
      }
    }
  },
  11158: ss => {
    ss.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11214: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      Ms.headers = ss.headers || {}, Ms.statusMessage = ss.statusText, Ms.statusCode = ss.status, Ms.data = ss.response
    }

    function as(ss, Ms, qs) {
      return new Promise((function(as, Ys) {
        qs = qs || {};
        var bs, gs, vs, Fs = new XMLHttpRequest,
          zs = qs.body,
          Xs = qs.headers || {};
        for (bs in qs.timeout && (Fs.timeout = qs.timeout), Fs.ontimeout = Fs.onerror = function(ss) {
            ss.timeout = "timeout" == ss.type, Ys(ss)
          }, Fs.onabort = function(ss) {
            ss.aborted = !0, Ys(ss)
          }, Fs.open(ss, Ms.href || Ms), Fs.onload = function() {
            for (vs = Fs.getAllResponseHeaders().trim().split(/[\r\n]+/), Ps(Fs, Fs); gs = vs.shift();) gs = gs.split(": "), Fs.headers[gs.shift().toLowerCase()] = gs.join(": ");
            if ((gs = Fs.headers["content-type"]) && ~gs.indexOf("application/json")) try {
              Fs.data = JSON.parse(Fs.data, qs.reviver)
            } catch (ss) {
              return Ps(Fs, ss), Ys(ss)
            }(Fs.status >= 400 ? Ys : as)(Fs)
          }, typeof FormData < "u" && zs instanceof FormData || zs && "object" == typeof zs && (Xs["content-type"] = "application/json", zs = JSON.stringify(zs)), Fs.withCredentials = !!qs.withCredentials, Xs) Fs.setRequestHeader(bs, Xs[bs]);
        Fs.send(zs), qs.signal && qs.signal.addEventListener("abort", (function() {
          Fs.abort()
        }))
      }))
    }
    qs.r(Ms), qs.d(Ms, {
      del: () => vs,
      get: () => Ys,
      patch: () => gs,
      post: () => bs,
      put: () => Fs,
      send: () => as
    });
    var Ys = as.bind(as, "GET"),
      bs = as.bind(as, "POST"),
      gs = as.bind(as, "PATCH"),
      vs = as.bind(as, "DELETE"),
      Fs = as.bind(as, "PUT")
  },
  11204: (ss, Ms, qs) => {
    var Ps, as, Ys;
    qs.r(Ms), qs.d(Ms, {
      ALWAYS: () => VM,
      C1: () => Us,
      DECIMAL_FIT: () => rM,
      DECIMAL_ROUND: () => wM,
      Decoder: () => zM,
      Encoder: () => NM,
      FLOAT32_OPTIONS: () => OM,
      NEVER: () => uM,
      Packr: () => LM,
      RESERVE_START_SPACE: () => sq,
      RESET_BUFFER_MODE: () => mM,
      REUSE_BUFFER_MODE: () => jM,
      Unpackr: () => ps,
      addExtension: () => RM,
      clearSource: () => vM,
      decode: () => BM,
      decodeIter: () => Mq,
      encode: () => hM,
      encodeIter: () => qq,
      isNativeAccelerationEnabled: () => Rs,
      mapsAsObjects: () => aq,
      pack: () => eM,
      roundFloat32: () => ZM,
      unpack: () => dM,
      unpackMultiple: () => oM,
      useRecords: () => Pq
    });
    try {
      Ps = new TextDecoder
    } catch (Yq) {}
    var bs = 0;
    const gs = [];
    var vs, Fs, zs, Xs, ds, os = gs,
      Bs = 0,
      Os = {},
      is = 0,
      Ds = 0,
      ts = [],
      Gs = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Zs {}
    const Us = new Zs;
    Us.name = "MessagePack 0xC1";
    var Qs, Ws, Es, cs = !1,
      Ss = 2;
    try {
      new Function("")
    } catch (Yq) {
      Ss = 1 / 0
    }
    class ps {
      constructor(ss) {
        ss && (!1 === ss.useRecords && void 0 === ss.mapsAsObjects && (ss.mapsAsObjects = !0), ss.sequential && !1 !== ss.trusted && (ss.trusted = !0, ss.structures || 0 == ss.useRecords || (ss.structures = [], ss.maxSharedStructures || (ss.maxSharedStructures = 0))), ss.structures ? ss.structures.sharedLength = ss.structures.length : ss.getStructures && ((ss.structures = []).uninitialized = !0, ss.structures.sharedLength = 0), ss.int64AsNumber && (ss.int64AsType = "number")), Object.assign(this, ss)
      }
      unpack(ss, Ms) {
        if (as) return gM((() => (vM(), this ? this.unpack(ss, Ms) : ps.prototype.unpack.call(Gs, ss, Ms))));
        ss.buffer || ss.constructor !== ArrayBuffer || (ss = "undefined" !== typeof Buffer ? Buffer.from(ss) : new Uint8Array(ss)), "object" === typeof Ms ? (Ys = Ms.end || ss.length, bs = Ms.start || 0) : (bs = 0, Ys = Ms > -1 ? Ms : ss.length), Bs = 0, Ds = 0, Fs = null, os = gs, zs = null, as = ss;
        try {
          ds = ss.dataView || (ss.dataView = new DataView(ss.buffer, ss.byteOffset, ss.byteLength))
        } catch (Yq) {
          if (as = null, ss instanceof Uint8Array) throw Yq;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ss && "object" == typeof ss ? ss.constructor.name : typeof ss))
        }
        if (this instanceof ps) {
          if (Os = this, this.structures) return vs = this.structures, Hs(Ms);
          (!vs || vs.length > 0) && (vs = [])
        } else Os = Gs, (!vs || vs.length > 0) && (vs = []);
        return Hs(Ms)
      }
      unpackMultiple(ss, Ms) {
        let qs, Ps = 0;
        try {
          cs = !0;
          let as = ss.length,
            Ys = this ? this.unpack(ss, as) : XM.unpack(ss, as);
          if (!Ms) {
            for (qs = [Ys]; bs < as;) Ps = bs, qs.push(Hs());
            return qs
          }
          if (!1 === Ms(Ys, Ps, bs)) return;
          for (; bs < as;)
            if (Ps = bs, !1 === Ms(Hs(), Ps, bs)) return
        } catch (Yq) {
          throw Yq.lastPosition = Ps, Yq.values = qs, Yq
        } finally {
          cs = !1, vM()
        }
      }
      _mergeStructures(ss, Ms) {
        Ws && (ss = Ws.call(this, ss)), ss = ss || [], Object.isFrozen(ss) && (ss = ss.map((ss => ss.slice(0))));
        for (let qs = 0, Ps = ss.length; qs < Ps; qs++) {
          let Ms = ss[qs];
          Ms && (Ms.isShared = !0, qs >= 32 && (Ms.highByte = qs - 32 >> 5))
        }
        ss.sharedLength = ss.length;
        for (let qs in Ms || [])
          if (qs >= 0) {
            let Ps = ss[qs],
              as = Ms[qs];
            as && (Ps && ((ss.restoreStructures || (ss.restoreStructures = []))[qs] = Ps), ss[qs] = as)
          } return this.structures = ss
      }
      decode(ss, Ms) {
        return this.unpack(ss, Ms)
      }
    }

    function Hs(ss) {
      try {
        if (!Os.trusted && !cs) {
          let ss = vs.sharedLength || 0;
          ss < vs.length && (vs.length = ss)
        }
        let Ms;
        if (Os.randomAccessStructure && as[bs] < 64 && as[bs] >= 32 && Qs ? (Ms = Qs(as, bs, Ys, Os), as = null, ss && ss.lazy || !Ms || (Ms = Ms.toJSON()), bs = Ys) : Ms = ns(), zs && (bs = zs.postBundlePosition, zs = null), cs && (vs.restoreStructures = null), bs == Ys) vs && vs.restoreStructures && Ks(), vs = null, as = null, Xs && (Xs = null);
        else {
          if (bs > Ys) throw new Error("Unexpected end of MessagePack data");
          if (!cs) {
            let ss;
            try {
              ss = JSON.stringify(Ms, ((ss, Ms) => "bigint" === typeof Ms ? `${Ms}n` : Ms)).slice(0, 100)
            } catch (Yq) {
              ss = "(JSON view not available " + Yq + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ss)
          }
        }
        return Ms
      } catch (Yq) {
        throw vs && vs.restoreStructures && Ks(), vM(), (Yq instanceof RangeError || Yq.message.startsWith("Unexpected end of buffer") || bs > Ys) && (Yq.incomplete = !0), Yq
      }
    }

    function Ks() {
      for (let ss in vs.restoreStructures) vs[ss] = vs.restoreStructures[ss];
      vs.restoreStructures = null
    }

    function ns() {
      let ss = as[bs++];
      if (ss < 160) {
        if (ss < 128) {
          if (ss < 64) return ss;
          {
            let Ms = vs[63 & ss] || Os.getStructures && Ls()[63 & ss];
            return Ms ? (Ms.read || (Ms.read = ks(Ms, 63 & ss)), Ms.read()) : ss
          }
        }
        if (ss < 144) {
          if (ss -= 128, Os.mapsAsObjects) {
            let Ms = {};
            for (let qs = 0; qs < ss; qs++) {
              let ss = sM();
              "__proto__" === ss && (ss = "__proto_"), Ms[ss] = ns()
            }
            return Ms
          } {
            let Ms = new Map;
            for (let qs = 0; qs < ss; qs++) Ms.set(ns(), ns());
            return Ms
          }
        } {
          ss -= 144;
          let Ms = new Array(ss);
          for (let qs = 0; qs < ss; qs++) Ms[qs] = ns();
          return Os.freezeData ? Object.freeze(Ms) : Ms
        }
      }
      if (ss < 192) {
        let Ms = ss - 160;
        if (Ds >= bs) return Fs.slice(bs - is, (bs += Ms) - is);
        if (0 == Ds && Ys < 140) {
          let ss = Ms < 16 ? us(Ms) : Ns(Ms);
          if (null != ss) return ss
        }
        return Ts(Ms)
      } {
        let Ms;
        switch (ss) {
          case 192:
            return null;
          case 193:
            return zs ? (Ms = ns(), Ms > 0 ? zs[1].slice(zs.position1, zs.position1 += Ms) : zs[0].slice(zs.position0, zs.position0 -= Ms)) : Us;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Ms = as[bs++], void 0 === Ms) throw new Error("Unexpected end of buffer");
            return ws(Ms);
          case 197:
            return Ms = ds.getUint16(bs), bs += 2, ws(Ms);
          case 198:
            return Ms = ds.getUint32(bs), bs += 4, ws(Ms);
          case 199:
            return rs(as[bs++]);
          case 200:
            return Ms = ds.getUint16(bs), bs += 2, rs(Ms);
          case 201:
            return Ms = ds.getUint32(bs), bs += 4, rs(Ms);
          case 202:
            if (Ms = ds.getFloat32(bs), Os.useFloat32 > 2) {
              let ss = FM[(127 & as[bs]) << 1 | as[bs + 1] >> 7];
              return bs += 4, (ss * Ms + (Ms > 0 ? .5 : -.5) | 0) / ss
            }
            return bs += 4, Ms;
          case 203:
            return Ms = ds.getFloat64(bs), bs += 8, Ms;
          case 204:
            return as[bs++];
          case 205:
            return Ms = ds.getUint16(bs), bs += 2, Ms;
          case 206:
            return Ms = ds.getUint32(bs), bs += 4, Ms;
          case 207:
            return "number" === Os.int64AsType ? (Ms = 4294967296 * ds.getUint32(bs), Ms += ds.getUint32(bs + 4)) : "string" === Os.int64AsType ? Ms = ds.getBigUint64(bs).toString() : "auto" === Os.int64AsType ? (Ms = ds.getBigUint64(bs), Ms <= BigInt(2) << BigInt(52) && (Ms = Number(Ms))) : Ms = ds.getBigUint64(bs), bs += 8, Ms;
          case 208:
            return ds.getInt8(bs++);
          case 209:
            return Ms = ds.getInt16(bs), bs += 2, Ms;
          case 210:
            return Ms = ds.getInt32(bs), bs += 4, Ms;
          case 211:
            return "number" === Os.int64AsType ? (Ms = 4294967296 * ds.getInt32(bs), Ms += ds.getUint32(bs + 4)) : "string" === Os.int64AsType ? Ms = ds.getBigInt64(bs).toString() : "auto" === Os.int64AsType ? (Ms = ds.getBigInt64(bs), Ms >= BigInt(-2) << BigInt(52) && Ms <= BigInt(2) << BigInt(52) && (Ms = Number(Ms))) : Ms = ds.getBigInt64(bs), bs += 8, Ms;
          case 212:
            if (Ms = as[bs++], 114 == Ms) return qM(63 & as[bs++]);
            {
              let ss = ts[Ms];
              if (ss) return ss.read ? (bs++, ss.read(ns())) : ss.noBuffer ? (bs++, ss()) : ss(as.subarray(bs, ++bs));
              throw new Error("Unknown extension " + Ms)
            }
          case 213:
            return Ms = as[bs], 114 == Ms ? (bs++, qM(63 & as[bs++], as[bs++])) : rs(2);
          case 214:
            return rs(4);
          case 215:
            return rs(8);
          case 216:
            return rs(16);
          case 217:
            return Ms = as[bs++], Ds >= bs ? Fs.slice(bs - is, (bs += Ms) - is) : ls(Ms);
          case 218:
            return Ms = ds.getUint16(bs), Ds >= (bs += 2) ? Fs.slice(bs - is, (bs += Ms) - is) : As(Ms);
          case 219:
            return Ms = ds.getUint32(bs), Ds >= (bs += 4) ? Fs.slice(bs - is, (bs += Ms) - is) : fs(Ms);
          case 220:
            return Ms = ds.getUint16(bs), bs += 2, Cs(Ms);
          case 221:
            return Ms = ds.getUint32(bs), bs += 4, Cs(Ms);
          case 222:
            return Ms = ds.getUint16(bs), bs += 2, es(Ms);
          case 223:
            return Ms = ds.getUint32(bs), bs += 4, es(Ms);
          default:
            if (ss >= 224) return ss - 256;
            if (void 0 === ss) {
              let ss = new Error("Unexpected end of MessagePack data");
              throw ss.incomplete = !0, ss
            }
            throw new Error("Unknown MessagePack token " + ss)
        }
      }
    }
    const Is = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function ks(ss, Ms) {
      function qs() {
        if (qs.count++ > Ss) {
          let qs = ss.read = new Function("r", "return function(){return " + (Os.freezeData ? "Object.freeze" : "") + "({" + ss.map((ss => "__proto__" === ss ? "__proto_:r()" : Is.test(ss) ? ss + ":r()" : "[" + JSON.stringify(ss) + "]:r()")).join(",") + "})}")(ns);
          return 0 === ss.highByte && (ss.read = xs(Ms, ss.read)), qs()
        }
        let Ps = {};
        for (let Ms = 0, qs = ss.length; Ms < qs; Ms++) {
          let qs = ss[Ms];
          "__proto__" === qs && (qs = "__proto_"), Ps[qs] = ns()
        }
        return Os.freezeData ? Object.freeze(Ps) : Ps
      }
      return qs.count = 0, 0 === ss.highByte ? xs(Ms, qs) : qs
    }
    const xs = (ss, Ms) => function() {
      let qs = as[bs++];
      if (0 === qs) return Ms();
      let Ps = ss < 32 ? -(ss + (qs << 5)) : ss + (qs << 5),
        Ys = vs[Ps] || Ls()[Ps];
      if (!Ys) throw new Error("Record id is not defined for " + Ps);
      return Ys.read || (Ys.read = ks(Ys, ss)), Ys.read()
    };

    function Ls() {
      let ss = gM((() => (as = null, Os.getStructures())));
      return vs = Os._mergeStructures(ss, vs)
    }
    var Ts = ys,
      ls = ys,
      As = ys,
      fs = ys;
    let Rs = !1;

    function ys(ss) {
      let Ms;
      if (ss < 16 && (Ms = us(ss))) return Ms;
      if (ss > 64 && Ps) return Ps.decode(as.subarray(bs, bs += ss));
      const qs = bs + ss,
        Ys = [];
      for (Ms = ""; bs < qs;) {
        const ss = as[bs++];
        if (0 === (128 & ss)) Ys.push(ss);
        else if (192 === (224 & ss)) {
          const Ms = 63 & as[bs++];
          Ys.push((31 & ss) << 6 | Ms)
        } else if (224 === (240 & ss)) {
          const Ms = 63 & as[bs++],
            qs = 63 & as[bs++];
          Ys.push((31 & ss) << 12 | Ms << 6 | qs)
        } else if (240 === (248 & ss)) {
          let Ms = (7 & ss) << 18 | (63 & as[bs++]) << 12 | (63 & as[bs++]) << 6 | 63 & as[bs++];
          Ms > 65535 && (Ms -= 65536, Ys.push(Ms >>> 10 & 1023 | 55296), Ms = 56320 | 1023 & Ms), Ys.push(Ms)
        } else Ys.push(ss);
        Ys.length >= 4096 && (Ms += hs.apply(String, Ys), Ys.length = 0)
      }
      return Ys.length > 0 && (Ms += hs.apply(String, Ys)), Ms
    }

    function Cs(ss) {
      let Ms = new Array(ss);
      for (let qs = 0; qs < ss; qs++) Ms[qs] = ns();
      return Os.freezeData ? Object.freeze(Ms) : Ms
    }

    function es(ss) {
      if (Os.mapsAsObjects) {
        let Ms = {};
        for (let qs = 0; qs < ss; qs++) {
          let ss = sM();
          "__proto__" === ss && (ss = "__proto_"), Ms[ss] = ns()
        }
        return Ms
      } {
        let Ms = new Map;
        for (let qs = 0; qs < ss; qs++) Ms.set(ns(), ns());
        return Ms
      }
    }
    var hs = String.fromCharCode;

    function Ns(ss) {
      let Ms = bs,
        qs = new Array(ss);
      for (let Ps = 0; Ps < ss; Ps++) {
        const ss = as[bs++];
        if ((128 & ss) > 0) return void(bs = Ms);
        qs[Ps] = ss
      }
      return hs.apply(String, qs)
    }

    function us(ss) {
      if (ss < 4) {
        if (ss < 2) {
          if (0 === ss) return "";
          {
            let ss = as[bs++];
            return (128 & ss) > 1 ? void(bs -= 1) : hs(ss)
          }
        } {
          let Ms = as[bs++],
            qs = as[bs++];
          if ((128 & Ms) > 0 || (128 & qs) > 0) return void(bs -= 2);
          if (ss < 3) return hs(Ms, qs);
          let Ps = as[bs++];
          return (128 & Ps) > 0 ? void(bs -= 3) : hs(Ms, qs, Ps)
        }
      } {
        let Ms = as[bs++],
          qs = as[bs++],
          Ps = as[bs++],
          Ys = as[bs++];
        if ((128 & Ms) > 0 || (128 & qs) > 0 || (128 & Ps) > 0 || (128 & Ys) > 0) return void(bs -= 4);
        if (ss < 6) {
          if (4 === ss) return hs(Ms, qs, Ps, Ys);
          {
            let ss = as[bs++];
            return (128 & ss) > 0 ? void(bs -= 5) : hs(Ms, qs, Ps, Ys, ss)
          }
        }
        if (ss < 8) {
          let gs = as[bs++],
            vs = as[bs++];
          if ((128 & gs) > 0 || (128 & vs) > 0) return void(bs -= 6);
          if (ss < 7) return hs(Ms, qs, Ps, Ys, gs, vs);
          let Fs = as[bs++];
          return (128 & Fs) > 0 ? void(bs -= 7) : hs(Ms, qs, Ps, Ys, gs, vs, Fs)
        } {
          let gs = as[bs++],
            vs = as[bs++],
            Fs = as[bs++],
            zs = as[bs++];
          if ((128 & gs) > 0 || (128 & vs) > 0 || (128 & Fs) > 0 || (128 & zs) > 0) return void(bs -= 8);
          if (ss < 10) {
            if (8 === ss) return hs(Ms, qs, Ps, Ys, gs, vs, Fs, zs);
            {
              let ss = as[bs++];
              return (128 & ss) > 0 ? void(bs -= 9) : hs(Ms, qs, Ps, Ys, gs, vs, Fs, zs, ss)
            }
          }
          if (ss < 12) {
            let Xs = as[bs++],
              ds = as[bs++];
            if ((128 & Xs) > 0 || (128 & ds) > 0) return void(bs -= 10);
            if (ss < 11) return hs(Ms, qs, Ps, Ys, gs, vs, Fs, zs, Xs, ds);
            let os = as[bs++];
            return (128 & os) > 0 ? void(bs -= 11) : hs(Ms, qs, Ps, Ys, gs, vs, Fs, zs, Xs, ds, os)
          } {
            let Xs = as[bs++],
              ds = as[bs++],
              os = as[bs++],
              Bs = as[bs++];
            if ((128 & Xs) > 0 || (128 & ds) > 0 || (128 & os) > 0 || (128 & Bs) > 0) return void(bs -= 12);
            if (ss < 14) {
              if (12 === ss) return hs(Ms, qs, Ps, Ys, gs, vs, Fs, zs, Xs, ds, os, Bs);
              {
                let ss = as[bs++];
                return (128 & ss) > 0 ? void(bs -= 13) : hs(Ms, qs, Ps, Ys, gs, vs, Fs, zs, Xs, ds, os, Bs, ss)
              }
            } {
              let Os = as[bs++],
                is = as[bs++];
              if ((128 & Os) > 0 || (128 & is) > 0) return void(bs -= 14);
              if (ss < 15) return hs(Ms, qs, Ps, Ys, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is);
              let Ds = as[bs++];
              return (128 & Ds) > 0 ? void(bs -= 15) : hs(Ms, qs, Ps, Ys, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds)
            }
          }
        }
      }
    }

    function Vs() {
      let ss, Ms = as[bs++];
      if (Ms < 192) ss = Ms - 160;
      else switch (Ms) {
        case 217:
          ss = as[bs++];
          break;
        case 218:
          ss = ds.getUint16(bs), bs += 2;
          break;
        case 219:
          ss = ds.getUint32(bs), bs += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return ys(ss)
    }

    function ws(ss) {
      return Os.copyBuffers ? Uint8Array.prototype.slice.call(as, bs, bs += ss) : as.subarray(bs, bs += ss)
    }

    function rs(ss) {
      let Ms = as[bs++];
      if (ts[Ms]) {
        let qs;
        return ts[Ms](as.subarray(bs, qs = bs += ss), (ss => {
          bs = ss;
          try {
            return ns()
          } finally {
            bs = qs
          }
        }))
      }
      throw new Error("Unknown extension type " + Ms)
    }
    var ms = new Array(4096);

    function sM() {
      let ss = as[bs++];
      if (!(ss >= 160 && ss < 192)) return bs--, MM(ns());
      if (ss -= 160, Ds >= bs) return Fs.slice(bs - is, (bs += ss) - is);
      if (!(0 == Ds && Ys < 180)) return Ts(ss);
      let Ms, qs = 4095 & (ss << 5 ^ (ss > 1 ? ds.getUint16(bs) : ss > 0 ? as[bs] : 0)),
        Ps = ms[qs],
        gs = bs,
        vs = bs + ss - 3,
        zs = 0;
      if (Ps && Ps.bytes == ss) {
        for (; gs < vs;) {
          if (Ms = ds.getUint32(gs), Ms != Ps[zs++]) {
            gs = 1879048192;
            break
          }
          gs += 4
        }
        for (vs += 3; gs < vs;)
          if (Ms = as[gs++], Ms != Ps[zs++]) {
            gs = 1879048192;
            break
          } if (gs === vs) return bs = gs, Ps.string;
        vs -= 3, gs = bs
      }
      for (Ps = [], ms[qs] = Ps, Ps.bytes = ss; gs < vs;) Ms = ds.getUint32(gs), Ps.push(Ms), gs += 4;
      for (vs += 3; gs < vs;) Ms = as[gs++], Ps.push(Ms);
      let Xs = ss < 16 ? us(ss) : Ns(ss);
      return Ps.string = null != Xs ? Xs : Ts(ss)
    }

    function MM(ss) {
      if ("string" === typeof ss) return ss;
      if ("number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss) return ss.toString();
      if (null == ss) return ss + "";
      if (Os.allowArraysInMapKeys && Array.isArray(ss) && ss.flat().every((ss => ["string", "number", "boolean", "bigint"].includes(typeof ss)))) return ss.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ss)
    }
    const qM = (ss, Ms) => {
      let qs = ns().map(MM),
        Ps = ss;
      void 0 !== Ms && (ss = ss < 32 ? -((Ms << 5) + ss) : (Ms << 5) + ss, qs.highByte = Ms);
      let as = vs[ss];
      return as && (as.isShared || cs) && ((vs.restoreStructures || (vs.restoreStructures = []))[ss] = as), vs[ss] = qs, qs.read = ks(qs, Ps), qs.read()
    };
    ts[0] = () => {}, ts[0].noBuffer = !0, ts[66] = ss => {
      let Ms = ss.length,
        qs = BigInt(128 & ss[0] ? ss[0] - 256 : ss[0]);
      for (let Ps = 1; Ps < Ms; Ps++) qs <<= BigInt(8), qs += BigInt(ss[Ps]);
      return qs
    };
    let PM = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    ts[101] = () => {
      let ss = ns();
      return (PM[ss[0]] || Error)(ss[1], {
        cause: ss[2]
      })
    }, ts[105] = ss => {
      if (!1 === Os.structuredClone) throw new Error("Structured clone extension is disabled");
      let Ms = ds.getUint32(bs - 4);
      Xs || (Xs = new Map);
      let qs, Ps = as[bs];
      qs = Ps >= 144 && Ps < 160 || 220 == Ps || 221 == Ps ? [] : {};
      let Ys = {
        target: qs
      };
      Xs.set(Ms, Ys);
      let gs = ns();
      return Ys.used ? Object.assign(qs, gs) : (Ys.target = gs, gs)
    }, ts[112] = ss => {
      if (!1 === Os.structuredClone) throw new Error("Structured clone extension is disabled");
      let Ms = ds.getUint32(bs - 4),
        qs = Xs.get(Ms);
      return qs.used = !0, qs.target
    }, ts[115] = () => new Set(ns());
    const aM = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ss => ss + "Array"));
    let YM = "object" === typeof globalThis ? globalThis : window;
    ts[116] = ss => {
      let Ms = ss[0],
        qs = aM[Ms];
      if (!qs) {
        if (16 === Ms) {
          let Ms = new ArrayBuffer(ss.length - 1);
          return new Uint8Array(Ms).set(ss.subarray(1)), Ms
        }
        throw new Error("Could not find typed array for code " + Ms)
      }
      return new YM[qs](Uint8Array.prototype.slice.call(ss, 1).buffer)
    }, ts[120] = () => {
      let ss = ns();
      return new RegExp(ss[0], ss[1])
    };
    const bM = [];

    function gM(ss) {
      Es && Es();
      let Ms = Ys,
        qs = bs,
        Ps = Bs,
        gs = is,
        ts = Ds,
        Gs = Fs,
        Zs = os,
        Us = Xs,
        Qs = zs,
        Ws = new Uint8Array(as.slice(0, Ys)),
        Ss = vs,
        ps = vs.slice(0, vs.length),
        Hs = Os,
        Ks = cs,
        ns = ss();
      return Ys = Ms, bs = qs, Bs = Ps, is = gs, Ds = ts, Fs = Gs, os = Zs, Xs = Us, zs = Qs, as = Ws, cs = Ks, (vs = Ss).splice(0, vs.length, ...ps), Os = Hs, ds = new DataView(as.buffer, as.byteOffset, as.byteLength), ns
    }

    function vM() {
      as = null, Xs = null, vs = null
    }
    ts[98] = ss => {
      let Ms = (ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3],
        qs = bs;
      return bs += Ms - ss.length, zs = bM, (zs = [Vs(), Vs()]).position0 = 0, zs.position1 = 0, zs.postBundlePosition = bs, bs = qs, ns()
    }, ts[255] = ss => 4 == ss.length ? new Date(1e3 * (16777216 * ss[0] + (ss[1] << 16) + (ss[2] << 8) + ss[3])) : 8 == ss.length ? new Date(((ss[0] << 22) + (ss[1] << 14) + (ss[2] << 6) + (ss[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ss[3]) + 16777216 * ss[4] + (ss[5] << 16) + (ss[6] << 8) + ss[7])) : 12 == ss.length ? new Date(((ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3]) / 1e6 + 1e3 * ((128 & ss[4] ? -281474976710656 : 0) + 1099511627776 * ss[6] + 4294967296 * ss[7] + 16777216 * ss[8] + (ss[9] << 16) + (ss[10] << 8) + ss[11])) : new Date("invalid");
    const FM = new Array(147);
    for (let bq = 0; bq < 256; bq++) FM[bq] = +("1e" + Math.floor(45.15 - .30103 * bq));
    const zM = ps;
    var XM = new ps({
      useRecords: !1
    });
    const dM = XM.unpack,
      oM = XM.unpackMultiple,
      BM = XM.unpack,
      OM = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let JM, iM, DM, tM = new Float32Array(1),
      GM = new Uint8Array(tM.buffer, 0, 4);

    function ZM(ss) {
      tM[0] = ss;
      let Ms = FM[(127 & GM[3]) << 1 | GM[2] >> 7];
      return (Ms * ss + (ss > 0 ? .5 : -.5) | 0) / Ms
    }
    try {
      JM = new TextEncoder
    } catch (Yq) {}
    const UM = "undefined" !== typeof Buffer,
      QM = UM ? function(ss) {
        return Buffer.allocUnsafeSlow(ss)
      } : Uint8Array,
      WM = UM ? Buffer : Uint8Array,
      EM = UM ? 4294967296 : 2144337920;
    let cM, SM, pM, HM, KM, nM = 0,
      IM = null;
    const kM = /[\u0080-\uFFFF]/,
      xM = Symbol("record-id");
    class LM extends ps {
      constructor(ss) {
        let Ms, qs, Ps, as;
        super(ss), this.offset = 0;
        let Ys = WM.prototype.utf8Write ? function(ss, Ms) {
            return cM.utf8Write(ss, Ms, cM.byteLength - Ms)
          } : !(!JM || !JM.encodeInto) && function(ss, Ms) {
            return JM.encodeInto(ss, cM.subarray(Ms)).written
          },
          bs = this;
        ss || (ss = {});
        let gs = ss && ss.sequential,
          vs = ss.structures || ss.saveStructures,
          Fs = ss.maxSharedStructures;
        if (null == Fs && (Fs = vs ? 32 : 0), Fs > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ss.structuredClone && void 0 == ss.moreTypes && (this.moreTypes = !0);
        let zs = ss.maxOwnStructures;
        null == zs && (zs = vs ? 32 : 64), this.structures || 0 == ss.useRecords || (this.structures = []);
        let Xs = Fs > 32 || zs + Fs > 64,
          ds = Fs + 64,
          os = Fs + zs + 64;
        if (os > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Bs = [],
          Os = 0,
          is = 0;
        this.pack = this.encode = function(ss, Ys) {
          if (cM || (cM = new QM(8192), pM = cM.dataView || (cM.dataView = new DataView(cM.buffer, 0, 8192)), nM = 0), HM = cM.length - 10, HM - nM < 2048 ? (cM = new QM(cM.length), pM = cM.dataView || (cM.dataView = new DataView(cM.buffer, 0, cM.length)), HM = cM.length - 10, nM = 0) : nM = nM + 7 & 2147483640, Ms = nM, Ys & sq && (nM += 255 & Ys), as = bs.structuredClone ? new Map : null, bs.bundleStrings && "string" !== typeof ss ? (IM = [], IM.size = 1 / 0) : IM = null, Ps = bs.structures, Ps) {
            Ps.uninitialized && (Ps = bs._mergeStructures(bs.getStructures()));
            let ss = Ps.sharedLength || 0;
            if (ss > Fs) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Ps.sharedLength);
            if (!Ps.transitions) {
              Ps.transitions = Object.create(null);
              for (let Ms = 0; Ms < ss; Ms++) {
                let ss = Ps[Ms];
                if (!ss) continue;
                let qs, as = Ps.transitions;
                for (let Ms = 0, Ps = ss.length; Ms < Ps; Ms++) {
                  let Ps = ss[Ms];
                  qs = as[Ps], qs || (qs = as[Ps] = Object.create(null)), as = qs
                }
                as[xM] = Ms + 64
              }
              this.lastNamedStructuresLength = ss
            }
            gs || (Ps.nextId = ss + 64)
          }
          let vs;
          qs && (qs = !1);
          try {
            bs.randomAccessStructure && ss && ss.constructor && ss.constructor === Object ? ps(ss) : Gs(ss);
            let qs = IM;
            if (IM && fM(Ms, Gs, 0), as && as.idsToInsert) {
              let ss = as.idsToInsert.sort(((ss, Ms) => ss.offset > Ms.offset ? 1 : -1)),
                Ps = ss.length,
                Ys = -1;
              for (; qs && Ps > 0;) {
                let as = ss[--Ps].offset + Ms;
                as < qs.stringsPosition + Ms && -1 === Ys && (Ys = 0), as > qs.position + Ms ? Ys >= 0 && (Ys += 6) : (Ys >= 0 && (pM.setUint32(qs.position + Ms, pM.getUint32(qs.position + Ms) + Ys), Ys = -1), qs = qs.previous, Ps++)
              }
              Ys >= 0 && qs && pM.setUint32(qs.position + Ms, pM.getUint32(qs.position + Ms) + Ys), nM += 6 * ss.length, nM > HM && Es(nM), bs.offset = nM;
              let gs = function(ss, Ms) {
                let qs, Ps = 6 * Ms.length,
                  as = ss.length - Ps;
                for (; qs = Ms.pop();) {
                  let Ms = qs.offset,
                    Ys = qs.id;
                  ss.copyWithin(Ms + Ps, Ms, as), Ps -= 6;
                  let bs = Ms + Ps;
                  ss[bs++] = 214, ss[bs++] = 105, ss[bs++] = Ys >> 24, ss[bs++] = Ys >> 16 & 255, ss[bs++] = Ys >> 8 & 255, ss[bs++] = 255 & Ys, as = Ms
                }
                return ss
              }(cM.subarray(Ms, nM), ss);
              return as = null, gs
            }
            return bs.offset = nM, Ys & jM ? (cM.start = Ms, cM.end = nM, cM) : cM.subarray(Ms, nM)
          } catch (Yq) {
            throw vs = Yq, Yq
          } finally {
            if (Ps && (Ds(), qs && bs.saveStructures)) {
              let qs = Ps.sharedLength || 0,
                as = cM.subarray(Ms, nM),
                gs = yM(Ps, bs);
              if (!vs) return !1 === bs.saveStructures(gs, gs.isCompatible) ? bs.pack(ss, Ys) : (bs.lastNamedStructuresLength = qs, cM.length > 1073741824 && (cM = null), as)
            }
            cM.length > 1073741824 && (cM = null), Ys & mM && (nM = Ms)
          }
        };
        const Ds = () => {
            is < 10 && is++;
            let ss = Ps.sharedLength || 0;
            if (Ps.length > ss && !gs && (Ps.length = ss), Os > 1e4) Ps.transitions = null, is = 0, Os = 0, Bs.length > 0 && (Bs = []);
            else if (Bs.length > 0 && !gs) {
              for (let ss = 0, Ms = Bs.length; ss < Ms; ss++) Bs[ss][xM] = 0;
              Bs = []
            }
          },
          ts = ss => {
            var Ms = ss.length;
            Ms < 16 ? cM[nM++] = 144 | Ms : Ms < 65536 ? (cM[nM++] = 220, cM[nM++] = Ms >> 8, cM[nM++] = 255 & Ms) : (cM[nM++] = 221, pM.setUint32(nM, Ms), nM += 4);
            for (let qs = 0; qs < Ms; qs++) Gs(ss[qs])
          },
          Gs = ss => {
            nM > HM && (cM = Es(nM));
            var qs, Ps = typeof ss;
            if ("string" === Ps) {
              let Ps, as = ss.length;
              if (IM && as >= 4 && as < 4096) {
                if ((IM.size += as) > 21760) {
                  let ss, qs, Ps = (IM[0] ? 3 * IM[0].length + IM[1].length : 0) + 10;
                  nM + Ps > HM && (cM = Es(nM + Ps)), IM.position ? (qs = IM, cM[nM] = 200, nM += 3, cM[nM++] = 98, ss = nM - Ms, nM += 4, fM(Ms, Gs, 0), pM.setUint16(ss + Ms - 3, nM - Ms - ss)) : (cM[nM++] = 214, cM[nM++] = 98, ss = nM - Ms, nM += 4), IM = ["", ""], IM.previous = qs, IM.size = 0, IM.position = ss
                }
                let qs = kM.test(ss);
                return IM[qs ? 0 : 1] += ss, cM[nM++] = 193, void Gs(qs ? -as : as)
              }
              Ps = as < 32 ? 1 : as < 256 ? 2 : as < 65536 ? 3 : 5;
              let bs = 3 * as;
              if (nM + bs > HM && (cM = Es(nM + bs)), as < 64 || !Ys) {
                let Ms, Ys, bs, gs = nM + Ps;
                for (Ms = 0; Ms < as; Ms++) Ys = ss.charCodeAt(Ms), Ys < 128 ? cM[gs++] = Ys : Ys < 2048 ? (cM[gs++] = Ys >> 6 | 192, cM[gs++] = 63 & Ys | 128) : 55296 === (64512 & Ys) && 56320 === (64512 & (bs = ss.charCodeAt(Ms + 1))) ? (Ys = 65536 + ((1023 & Ys) << 10) + (1023 & bs), Ms++, cM[gs++] = Ys >> 18 | 240, cM[gs++] = Ys >> 12 & 63 | 128, cM[gs++] = Ys >> 6 & 63 | 128, cM[gs++] = 63 & Ys | 128) : (cM[gs++] = Ys >> 12 | 224, cM[gs++] = Ys >> 6 & 63 | 128, cM[gs++] = 63 & Ys | 128);
                qs = gs - nM - Ps
              } else qs = Ys(ss, nM + Ps);
              qs < 32 ? cM[nM++] = 160 | qs : qs < 256 ? (Ps < 2 && cM.copyWithin(nM + 2, nM + 1, nM + 1 + qs), cM[nM++] = 217, cM[nM++] = qs) : qs < 65536 ? (Ps < 3 && cM.copyWithin(nM + 3, nM + 2, nM + 2 + qs), cM[nM++] = 218, cM[nM++] = qs >> 8, cM[nM++] = 255 & qs) : (Ps < 5 && cM.copyWithin(nM + 5, nM + 3, nM + 3 + qs), cM[nM++] = 219, pM.setUint32(nM, qs), nM += 4), nM += qs
            } else if ("number" === Ps)
              if (ss >>> 0 === ss) ss < 32 || ss < 128 && !1 === this.useRecords || ss < 64 && !this.randomAccessStructure ? cM[nM++] = ss : ss < 256 ? (cM[nM++] = 204, cM[nM++] = ss) : ss < 65536 ? (cM[nM++] = 205, cM[nM++] = ss >> 8, cM[nM++] = 255 & ss) : (cM[nM++] = 206, pM.setUint32(nM, ss), nM += 4);
              else if ((ss | 0) === ss) ss >= -32 ? cM[nM++] = 256 + ss : ss >= -128 ? (cM[nM++] = 208, cM[nM++] = ss + 256) : ss >= -32768 ? (cM[nM++] = 209, pM.setInt16(nM, ss), nM += 2) : (cM[nM++] = 210, pM.setInt32(nM, ss), nM += 4);
            else {
              let Ms;
              if ((Ms = this.useFloat32) > 0 && ss < 4294967296 && ss >= -2147483648) {
                let qs;
                if (cM[nM++] = 202, pM.setFloat32(nM, ss), Ms < 4 || ((qs = ss * FM[(127 & cM[nM]) << 1 | cM[nM + 1] >> 7]) | 0) === qs) return void(nM += 4);
                nM--
              }
              cM[nM++] = 203, pM.setFloat64(nM, ss), nM += 8
            } else if ("object" === Ps || "function" === Ps)
              if (ss) {
                if (as) {
                  let qs = as.get(ss);
                  if (qs) {
                    if (!qs.id) {
                      let ss = as.idsToInsert || (as.idsToInsert = []);
                      qs.id = ss.push(qs)
                    }
                    return cM[nM++] = 214, cM[nM++] = 112, pM.setUint32(nM, qs.id), void(nM += 4)
                  }
                  as.set(ss, {
                    offset: nM - Ms
                  })
                }
                let Ys = ss.constructor;
                if (Ys === Object) Ws(ss);
                else if (Ys === Array) ts(ss);
                else if (Ys === Map)
                  if (this.mapAsEmptyObject) cM[nM++] = 128;
                  else {
                    (qs = ss.size) < 16 ? cM[nM++] = 128 | qs : qs < 65536 ? (cM[nM++] = 222, cM[nM++] = qs >> 8, cM[nM++] = 255 & qs) : (cM[nM++] = 223, pM.setUint32(nM, qs), nM += 4);
                    for (let [Ms, qs] of ss) Gs(Ms), Gs(qs)
                  }
                else {
                  for (let Ms = 0, qs = iM.length; Ms < qs; Ms++) {
                    if (ss instanceof DM[Ms]) {
                      let qs = iM[Ms];
                      if (qs.write) {
                        qs.type && (cM[nM++] = 212, cM[nM++] = qs.type, cM[nM++] = 0);
                        let Ms = qs.write.call(this, ss);
                        return void(Ms === ss ? Array.isArray(ss) ? ts(ss) : Ws(ss) : Gs(Ms))
                      }
                      let Ps, as = cM,
                        Ys = pM,
                        bs = nM;
                      cM = null;
                      try {
                        Ps = qs.pack.call(this, ss, (ss => (cM = as, as = null, nM += ss, nM > HM && Es(nM), {
                          target: cM,
                          targetView: pM,
                          position: nM - ss
                        })), Gs)
                      } finally {
                        as && (cM = as, pM = Ys, nM = bs, HM = cM.length - 10)
                      }
                      return void(Ps && (Ps.length + nM > HM && Es(Ps.length + nM), nM = AM(Ps, cM, nM, qs.type)))
                    }
                  }
                  if (Array.isArray(ss)) ts(ss);
                  else {
                    if (ss.toJSON) {
                      const Ms = ss.toJSON();
                      if (Ms !== ss) return Gs(Ms)
                    }
                    if ("function" === Ps) return Gs(this.writeFunction && this.writeFunction(ss));
                    Ws(ss)
                  }
                }
              } else cM[nM++] = 192;
            else if ("boolean" === Ps) cM[nM++] = ss ? 195 : 194;
            else if ("bigint" === Ps) {
              if (ss < BigInt(1) << BigInt(63) && ss >= -(BigInt(1) << BigInt(63))) cM[nM++] = 211, pM.setBigInt64(nM, ss);
              else if (ss < BigInt(1) << BigInt(64) && ss > 0) cM[nM++] = 207, pM.setBigUint64(nM, ss);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Gs(ss.toString());
                  if (this.useBigIntExtension && ss < BigInt(2) ** BigInt(1023) && ss > -(BigInt(2) ** BigInt(1023))) {
                    cM[nM++] = 199, nM++, cM[nM++] = 66;
                    let Ms, qs = [];
                    do {
                      let Ps = ss & BigInt(255);
                      Ms = (Ps & BigInt(128)) === (ss < BigInt(0) ? BigInt(128) : BigInt(0)), qs.push(Ps), ss >>= BigInt(8)
                    } while (ss !== BigInt(0) && ss !== BigInt(-1) || !Ms);
                    cM[nM - 2] = qs.length;
                    for (let ss = qs.length; ss > 0;) cM[nM++] = Number(qs[--ss]);
                    return
                  }
                  throw new RangeError(ss + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                cM[nM++] = 203, pM.setFloat64(nM, Number(ss))
              }
              nM += 8
            } else {
              if ("undefined" !== Ps) throw new Error("Unknown type: " + Ps);
              this.encodeUndefinedAsNil ? cM[nM++] = 192 : (cM[nM++] = 212, cM[nM++] = 0, cM[nM++] = 0)
            }
          },
          Zs = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ss => {
            let Ms;
            if (this.skipValues) {
              Ms = [];
              for (let qs in ss) "function" === typeof ss.hasOwnProperty && !ss.hasOwnProperty(qs) || this.skipValues.includes(ss[qs]) || Ms.push(qs)
            } else Ms = Object.keys(ss);
            let qs, Ps = Ms.length;
            if (Ps < 16 ? cM[nM++] = 128 | Ps : Ps < 65536 ? (cM[nM++] = 222, cM[nM++] = Ps >> 8, cM[nM++] = 255 & Ps) : (cM[nM++] = 223, pM.setUint32(nM, Ps), nM += 4), this.coercibleKeyAsNumber)
              for (let as = 0; as < Ps; as++) {
                qs = Ms[as];
                let Ps = Number(qs);
                Gs(isNaN(Ps) ? qs : Ps), Gs(ss[qs])
              } else
                for (let as = 0; as < Ps; as++) Gs(qs = Ms[as]), Gs(ss[qs])
          } : ss => {
            cM[nM++] = 222;
            let qs = nM - Ms;
            nM += 2;
            let Ps = 0;
            for (let Ms in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Ms)) && (Gs(Ms), Gs(ss[Ms]), Ps++);
            if (Ps > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            cM[qs++ + Ms] = Ps >> 8, cM[qs + Ms] = 255 & Ps
          },
          Us = !1 === this.useRecords ? Zs : ss.progressiveRecords && !Xs ? ss => {
            let qs, as, Ys = Ps.transitions || (Ps.transitions = Object.create(null)),
              bs = nM++ - Ms;
            for (let gs in ss)
              if ("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(gs)) {
                if (qs = Ys[gs], qs) Ys = qs;
                else {
                  let vs = Object.keys(ss),
                    Fs = Ys;
                  Ys = Ps.transitions;
                  let zs = 0;
                  for (let ss = 0, Ms = vs.length; ss < Ms; ss++) {
                    let Ms = vs[ss];
                    qs = Ys[Ms], qs || (qs = Ys[Ms] = Object.create(null), zs++), Ys = qs
                  }
                  bs + Ms + 1 == nM ? (nM--, cs(Ys, vs, zs)) : Ss(Ys, vs, bs, zs), as = !0, Ys = Fs[gs]
                }
                Gs(ss[gs])
              } if (!as) {
              let qs = Ys[xM];
              qs ? cM[bs + Ms] = qs : Ss(Ys, Object.keys(ss), bs, 0)
            }
          } : ss => {
            let Ms, qs = Ps.transitions || (Ps.transitions = Object.create(null)),
              as = 0;
            for (let Ps in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Ps)) && (Ms = qs[Ps], Ms || (Ms = qs[Ps] = Object.create(null), as++), qs = Ms);
            let Ys = qs[xM];
            Ys ? Ys >= 96 && Xs ? (cM[nM++] = 96 + (31 & (Ys -= 96)), cM[nM++] = Ys >> 5) : cM[nM++] = Ys : cs(qs, qs.__keys__ || Object.keys(ss), as);
            for (let Ps in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Ps)) && Gs(ss[Ps])
          },
          Qs = "function" == typeof this.useRecords && this.useRecords,
          Ws = Qs ? ss => {
            Qs(ss) ? Us(ss) : Zs(ss)
          } : Us,
          Es = ss => {
            let qs;
            if (ss > 16777216) {
              if (ss - Ms > EM) throw new Error("Packed buffer would be larger than maximum buffer size");
              qs = Math.min(EM, 4096 * Math.round(Math.max((ss - Ms) * (ss > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else qs = 1 + (Math.max(ss - Ms << 2, cM.length - 1) >> 12) << 12;
            let Ps = new QM(qs);
            return pM = Ps.dataView || (Ps.dataView = new DataView(Ps.buffer, 0, qs)), ss = Math.min(ss, cM.length), cM.copy ? cM.copy(Ps, 0, Ms, ss) : Ps.set(cM.slice(Ms, ss)), nM -= Ms, Ms = 0, HM = Ps.length - 10, cM = Ps
          },
          cs = (ss, Ms, as) => {
            let Ys = Ps.nextId;
            Ys || (Ys = 64), Ys < ds && this.shouldShareStructure && !this.shouldShareStructure(Ms) ? (Ys = Ps.nextOwnId, Ys < os || (Ys = ds), Ps.nextOwnId = Ys + 1) : (Ys >= os && (Ys = ds), Ps.nextId = Ys + 1);
            let bs = Ms.highByte = Ys >= 96 && Xs ? Ys - 96 >> 5 : -1;
            ss[xM] = Ys, ss.__keys__ = Ms, Ps[Ys - 64] = Ms, Ys < ds ? (Ms.isShared = !0, Ps.sharedLength = Ys - 63, qs = !0, bs >= 0 ? (cM[nM++] = 96 + (31 & Ys), cM[nM++] = bs) : cM[nM++] = Ys) : (bs >= 0 ? (cM[nM++] = 213, cM[nM++] = 114, cM[nM++] = 96 + (31 & Ys), cM[nM++] = bs) : (cM[nM++] = 212, cM[nM++] = 114, cM[nM++] = Ys), as && (Os += is * as), Bs.length >= zs && (Bs.shift()[xM] = 0), Bs.push(ss), Gs(Ms))
          },
          Ss = (ss, qs, Ps, as) => {
            let Ys = cM,
              bs = nM,
              gs = HM,
              vs = Ms;
            cM = SM, nM = 0, Ms = 0, cM || (SM = cM = new QM(8192)), HM = cM.length - 10, cs(ss, qs, as), SM = cM;
            let Fs = nM;
            if (cM = Ys, nM = bs, HM = gs, Ms = vs, Fs > 1) {
              let ss = nM + Fs - 1;
              ss > HM && Es(ss);
              let qs = Ps + Ms;
              cM.copyWithin(qs + Fs, qs + 1, nM), cM.set(SM.slice(0, Fs), qs), nM = ss
            } else cM[Ps + Ms] = SM[0]
          },
          ps = ss => {
            let as = KM(ss, cM, Ms, nM, Ps, Es, ((ss, Ms, Ps) => {
              if (Ps) return qs = !0;
              nM = Ms;
              let as = cM;
              return Gs(ss), Ds(), as !== cM ? {
                position: nM,
                targetView: pM,
                target: cM
              } : nM
            }), this);
            if (0 === as) return Ws(ss);
            nM = as
          }
      }
      useBuffer(ss) {
        cM = ss, pM = cM.dataView || (cM.dataView = new DataView(cM.buffer, cM.byteOffset, cM.byteLength)), nM = 0
      }
      set position(ss) {
        nM = ss
      }
      get position() {
        return nM
      }
      set buffer(ss) {
        cM = ss
      }
      get buffer() {
        return cM
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function TM(ss, Ms, qs, Ps) {
      let as = ss.byteLength;
      if (as + 1 < 256) {
        var {
          target: Ys,
          position: bs
        } = qs(4 + as);
        Ys[bs++] = 199, Ys[bs++] = as + 1
      } else if (as + 1 < 65536) {
        var {
          target: Ys,
          position: bs
        } = qs(5 + as);
        Ys[bs++] = 200, Ys[bs++] = as + 1 >> 8, Ys[bs++] = as + 1 & 255
      } else {
        var {
          target: Ys,
          position: bs,
          targetView: gs
        } = qs(7 + as);
        Ys[bs++] = 201, gs.setUint32(bs, as + 1), bs += 4
      }
      Ys[bs++] = 116, Ys[bs++] = Ms, ss.buffer || (ss = new Uint8Array(ss)), Ys.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength), bs)
    }

    function lM(ss, Ms) {
      let qs = ss.byteLength;
      var Ps, as;
      if (qs < 256) {
        var {
          target: Ps,
          position: as
        } = Ms(qs + 2);
        Ps[as++] = 196, Ps[as++] = qs
      } else if (qs < 65536) {
        var {
          target: Ps,
          position: as
        } = Ms(qs + 3);
        Ps[as++] = 197, Ps[as++] = qs >> 8, Ps[as++] = 255 & qs
      } else {
        var {
          target: Ps,
          position: as,
          targetView: Ys
        } = Ms(qs + 5);
        Ps[as++] = 198, Ys.setUint32(as, qs), as += 4
      }
      Ps.set(ss, as)
    }

    function AM(ss, Ms, qs, Ps) {
      let as = ss.length;
      switch (as) {
        case 1:
          Ms[qs++] = 212;
          break;
        case 2:
          Ms[qs++] = 213;
          break;
        case 4:
          Ms[qs++] = 214;
          break;
        case 8:
          Ms[qs++] = 215;
          break;
        case 16:
          Ms[qs++] = 216;
          break;
        default:
          as < 256 ? (Ms[qs++] = 199, Ms[qs++] = as) : as < 65536 ? (Ms[qs++] = 200, Ms[qs++] = as >> 8, Ms[qs++] = 255 & as) : (Ms[qs++] = 201, Ms[qs++] = as >> 24, Ms[qs++] = as >> 16 & 255, Ms[qs++] = as >> 8 & 255, Ms[qs++] = 255 & as)
      }
      return Ms[qs++] = Ps, Ms.set(ss, qs), qs += as
    }

    function fM(ss, Ms, qs) {
      if (IM.length > 0) {
        pM.setUint32(IM.position + ss, nM + qs - IM.position - ss), IM.stringsPosition = nM - ss;
        let Ps = IM;
        IM = null, Ms(Ps[0]), Ms(Ps[1])
      }
    }

    function RM(ss) {
      if (ss.Class) {
        if (!ss.pack && !ss.write) throw new Error("Extension has no pack or write function");
        if (ss.pack && !ss.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        DM.unshift(ss.Class), iM.unshift(ss)
      }! function(ss) {
        ss.unpack ? ts[ss.type] = ss.unpack : ts[ss.type] = ss
      }(ss)
    }

    function yM(ss, Ms) {
      return ss.isCompatible = ss => {
        let qs = !ss || (Ms.lastNamedStructuresLength || 0) === ss.length;
        return qs || Ms._mergeStructures(ss), qs
      }, ss
    }
    DM = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Zs], iM = [{
      pack(ss, Ms, qs) {
        let Ps = ss.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ss.getMilliseconds()) && Ps >= 0 && Ps < 4294967296) {
          let {
            target: ss,
            targetView: qs,
            position: as
          } = Ms(6);
          ss[as++] = 214, ss[as++] = 255, qs.setUint32(as, Ps)
        } else if (Ps > 0 && Ps < 4294967296) {
          let {
            target: qs,
            targetView: as,
            position: Ys
          } = Ms(10);
          qs[Ys++] = 215, qs[Ys++] = 255, as.setUint32(Ys, 4e6 * ss.getMilliseconds() + (Ps / 1e3 / 4294967296 | 0)), as.setUint32(Ys + 4, Ps)
        } else if (isNaN(Ps)) {
          if (this.onInvalidDate) return Ms(0), qs(this.onInvalidDate());
          let {
            target: ss,
            targetView: Ps,
            position: as
          } = Ms(3);
          ss[as++] = 212, ss[as++] = 255, ss[as++] = 255
        } else {
          let {
            target: qs,
            targetView: as,
            position: Ys
          } = Ms(15);
          qs[Ys++] = 199, qs[Ys++] = 12, qs[Ys++] = 255, as.setUint32(Ys, 1e6 * ss.getMilliseconds()), as.setBigInt64(Ys + 4, BigInt(Math.floor(Ps)))
        }
      }
    }, {
      pack(ss, Ms, qs) {
        if (this.setAsEmptyObject) return Ms(0), qs({});
        let Ps = Array.from(ss),
          {
            target: as,
            position: Ys
          } = Ms(this.moreTypes ? 3 : 0);
        this.moreTypes && (as[Ys++] = 212, as[Ys++] = 115, as[Ys++] = 0), qs(Ps)
      }
    }, {
      pack(ss, Ms, qs) {
        let {
          target: Ps,
          position: as
        } = Ms(this.moreTypes ? 3 : 0);
        this.moreTypes && (Ps[as++] = 212, Ps[as++] = 101, Ps[as++] = 0), qs([ss.name, ss.message, ss.cause])
      }
    }, {
      pack(ss, Ms, qs) {
        let {
          target: Ps,
          position: as
        } = Ms(this.moreTypes ? 3 : 0);
        this.moreTypes && (Ps[as++] = 212, Ps[as++] = 120, Ps[as++] = 0), qs([ss.source, ss.flags])
      }
    }, {
      pack(ss, Ms) {
        this.moreTypes ? TM(ss, 16, Ms) : lM(UM ? Buffer.from(ss) : new Uint8Array(ss), Ms)
      }
    }, {
      pack(ss, Ms) {
        let qs = ss.constructor;
        qs !== WM && this.moreTypes ? TM(ss, aM.indexOf(qs.name), Ms) : lM(ss, Ms)
      }
    }, {
      pack(ss, Ms) {
        let {
          target: qs,
          position: Ps
        } = Ms(1);
        qs[Ps] = 193
      }
    }];
    let CM = new LM({
      useRecords: !1
    });
    const eM = CM.pack,
      hM = CM.pack,
      NM = LM,
      {
        NEVER: uM,
        ALWAYS: VM,
        DECIMAL_ROUND: wM,
        DECIMAL_FIT: rM
      } = OM,
      jM = 512,
      mM = 1024,
      sq = 2048;
    const Mq = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ss || "object" !== typeof ss) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const qs = new ps(Ms);
        let Ps;
        const as = ss => {
          let Ms;
          Ps && (ss = Buffer.concat([Ps, ss]), Ps = void 0);
          try {
            Ms = qs.unpackMultiple(ss)
          } catch (as) {
            if (!as.incomplete) throw as;
            Ps = ss.slice(as.lastPosition), Ms = as.values
          }
          return Ms
        };
        return "function" === typeof ss[Symbol.iterator] ? function*() {
          for (const Ms of ss) yield* as(Ms)
        }() : "function" === typeof ss[Symbol.asyncIterator] ? async function*() {
          for await (const Ms of ss) yield* as(Ms)
        }(): void 0
      },
      qq = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ss && "object" === typeof ss) {
          if ("function" === typeof ss[Symbol.iterator]) return function*(ss, Ms) {
            const qs = new LM(Ms);
            for (const Ps of ss) yield qs.pack(Ps)
          }(ss, Ms);
          if ("function" === typeof ss.then || "function" === typeof ss[Symbol.asyncIterator]) return async function*(ss, Ms) {
            const qs = new LM(Ms);
            for await (const Ps of ss) yield qs.pack(Ps)
          }(ss, Ms);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Pq = !1,
      aq = !0
  },
  11147: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      $changes: () => Os,
      $childType: () => is,
      $decoder: () => zs,
      $deleteByIndex: () => os,
      $encoder: () => Fs,
      $filter: () => Xs,
      $getByIndex: () => ds,
      $numFields: () => Ss,
      $refId: () => gs,
      $track: () => vs,
      $values: () => Us,
      ArraySchema: () => aP,
      Callbacks: () => aa,
      ChangeTree: () => nq,
      CollectionSchema: () => gP,
      Decoder: () => wP,
      Encoder: () => hP,
      FieldBuilder: () => zP,
      MapSchema: () => bP,
      Metadata: () => wM,
      OPERATION: () => as,
      Reflection: () => sa,
      ReflectionField: () => jP,
      ReflectionType: () => mP,
      Root: () => IP,
      Schema: () => KP,
      SetSchema: () => vP,
      StateCallbackStrategy: () => Pa,
      StateView: () => lP,
      StreamSchema: () => FP,
      TypeContext: () => yM,
      createPool: () => ba,
      decode: () => ZM,
      decodeKeyValueOperation: () => jq,
      decodeSchemaOperation: () => rq,
      defineCustomTypes: () => EM,
      defineTypes: () => SP,
      deprecated: () => EP,
      dumpChanges: () => HP,
      encode: () => PM,
      encodeArray: () => fq,
      encodeIndexedEntry: () => lq,
      encodeKeyValueOperation: () => Aq,
      encodeMapEntry: () => Tq,
      encodeSchemaOperation: () => Lq,
      cB: () => iP,
      fullStateOnly: () => ZP,
      getDecoderStateCallbacks: () => Ma,
      getEncodeDescriptor: () => qq,
      getRawChangesCallback: () => qa,
      isBuilder: () => XP,
      patchOnly: () => GP,
      registerType: () => WM,
      schema: () => pP,
      t: () => OP,
      type: () => UP,
      unreliable: () => tP,
      view: () => DP
    });
    const Ps = 255;
    var as;

    function Ys(ss) {
      Object.defineProperty(ss, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ss) {
      ss[ss.ADD = 128] = "ADD", ss[ss.REPLACE = 0] = "REPLACE", ss[ss.DELETE = 64] = "DELETE", ss[ss.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ss[ss.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ss[ss.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ss[ss.CLEAR = 10] = "CLEAR", ss[ss.REVERSE = 15] = "REVERSE", ss[ss.MOVE = 32] = "MOVE", ss[ss.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ss[ss.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(as || (as = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const bs = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ss = "colyseus.symbolRegistry",
        Ms = bs[ss] || (bs[ss] = Object.create(null));
      Symbol.for = function(ss) {
        return Ms[ss] || (Ms[ss] = Symbol(ss))
      }, Symbol.keyFor = function(ss) {
        for (const qs in Ms)
          if (Ms[qs] === ss) return qs
      }
    }
    const gs = Symbol.for("$refId"),
      vs = "~track",
      Fs = "~encoder",
      zs = "~decoder",
      Xs = "~filter",
      ds = "~getByIndex",
      os = "~deleteByIndex",
      Bs = "~resyncPrune",
      Os = Symbol.for("$changes"),
      is = Symbol.for("$childType"),
      Ds = Symbol.for("$proxyTarget"),
      ts = "~onEncodeEnd",
      Gs = "~reset",
      Zs = "~onDecodeEnd",
      Us = Symbol.for("$values"),
      Qs = "~builder",
      Ws = "~descriptors",
      Es = "~__encodeDescriptor",
      cs = "~encoders",
      Ss = "~__numFields",
      ps = "~__refTypeFieldIndexes",
      Hs = "~__viewFieldIndexes",
      Ks = "$__fieldIndexesByViewTag",
      ns = "~__unreliableFieldIndexes",
      Is = "~__patchOnlyFieldIndexes",
      ks = "~__fullSyncSkipIndexes",
      xs = "~__fullStateOnlyFieldIndexes",
      Ls = "~__streamFieldIndexes",
      Ts = "~__streamPriorities";
    let ls;
    try {
      ls = new TextEncoder
    } catch (ga) {}
    const As = new ArrayBuffer(8),
      fs = new Int32Array(As),
      Rs = new Float32Array(As),
      ys = new Float64Array(As),
      Cs = new BigInt64Array(As),
      es = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ss, Ms) {
        for (var qs = 0, Ps = 0, as = 0, Ys = ss.length; as < Ys; as++)(qs = ss.charCodeAt(as)) < 128 ? Ps += 1 : qs < 2048 ? Ps += 2 : qs < 55296 || qs >= 57344 ? Ps += 3 : (as++, Ps += 4);
        return Ps
      };

    function hs(ss, Ms, qs) {
      for (var Ps = 0, as = 0, Ys = Ms.length; as < Ys; as++)(Ps = Ms.charCodeAt(as)) < 128 ? ss[qs.offset++] = Ps : Ps < 2048 ? (ss[qs.offset] = 192 | Ps >> 6, ss[qs.offset + 1] = 128 | 63 & Ps, qs.offset += 2) : Ps < 55296 || Ps >= 57344 ? (ss[qs.offset] = 224 | Ps >> 12, ss[qs.offset + 1] = 128 | Ps >> 6 & 63, ss[qs.offset + 2] = 128 | 63 & Ps, qs.offset += 3) : (as++, Ps = 65536 + ((1023 & Ps) << 10 | 1023 & Ms.charCodeAt(as)), ss[qs.offset] = 240 | Ps >> 18, ss[qs.offset + 1] = 128 | Ps >> 12 & 63, ss[qs.offset + 2] = 128 | Ps >> 6 & 63, ss[qs.offset + 3] = 128 | 63 & Ps, qs.offset += 4)
    }

    function Ns(ss, Ms, qs) {
      ss[qs.offset++] = 255 & Ms
    }

    function us(ss, Ms, qs) {
      ss[qs.offset++] = 255 & Ms, ss[qs.offset++] = Ms >> 8 & 255
    }

    function Vs(ss, Ms, qs) {
      ss[qs.offset++] = 255 & Ms, ss[qs.offset++] = Ms >> 8 & 255
    }

    function ws(ss, Ms, qs) {
      ss[qs.offset++] = 255 & Ms, ss[qs.offset++] = Ms >> 8 & 255, ss[qs.offset++] = Ms >> 16 & 255, ss[qs.offset++] = Ms >> 24 & 255
    }

    function rs(ss, Ms, qs) {
      const Ps = Ms >> 24,
        as = Ms >> 16,
        Ys = Ms >> 8,
        bs = Ms;
      ss[qs.offset++] = 255 & bs, ss[qs.offset++] = 255 & Ys, ss[qs.offset++] = 255 & as, ss[qs.offset++] = 255 & Ps
    }

    function ms(ss, Ms, qs) {
      const Ps = Math.floor(Ms / Math.pow(2, 32));
      rs(ss, Ms >>> 0, qs), rs(ss, Ps, qs)
    }

    function sM(ss, Ms, qs) {
      const Ps = Ms / Math.pow(2, 32) | 0;
      rs(ss, Ms >>> 0, qs), rs(ss, Ps, qs)
    }

    function MM(ss, Ms, qs) {
      Rs[0] = Ms, ws(ss, fs[0], qs)
    }

    function qM(ss, Ms, qs) {
      ys[0] = Ms, ws(ss, fs[0], qs), ws(ss, fs[1], qs)
    }
    const PM = {
        int8: Ns,
        uint8: function(ss, Ms, qs) {
          ss[qs.offset++] = 255 & Ms
        },
        int16: us,
        uint16: Vs,
        int32: ws,
        uint32: rs,
        int64: ms,
        uint64: sM,
        bigint64: function(ss, Ms, qs) {
          Cs[0] = BigInt.asIntN(64, Ms), ws(ss, fs[0], qs), ws(ss, fs[1], qs)
        },
        biguint64: function(ss, Ms, qs) {
          Cs[0] = BigInt.asIntN(64, Ms), ws(ss, fs[0], qs), ws(ss, fs[1], qs)
        },
        float32: MM,
        float64: qM,
        boolean: function(ss, Ms, qs) {
          ss[qs.offset++] = Ms ? 1 : 0
        },
        string: function(ss, Ms, qs) {
          Ms || (Ms = "");
          let Ps = es(Ms, "utf8"),
            as = 0;
          if (Ps < 32) ss[qs.offset++] = 160 | Ps, as = 1;
          else if (Ps < 256) ss[qs.offset++] = 217, ss[qs.offset++] = Ps, as = 2;
          else if (Ps < 65536) ss[qs.offset++] = 218, Vs(ss, Ps, qs), as = 3;
          else {
            if (!(Ps < 4294967296)) throw new Error("String too long");
            ss[qs.offset++] = 219, rs(ss, Ps, qs), as = 5
          }
          return hs(ss, Ms, qs), as + Ps
        },
        number: function ss(Ms, qs, Ps) {
          return isNaN(qs) ? ss(Ms, 0, Ps) : isFinite(qs) ? qs !== (0 | qs) ? Math.abs(qs) <= 34028235e31 && (Rs[0] = qs, Math.abs(Math.abs(Rs[0]) - Math.abs(qs)) < 1e-4) ? (Ms[Ps.offset++] = 202, MM(Ms, qs, Ps), 5) : (Ms[Ps.offset++] = 203, qM(Ms, qs, Ps), 9) : qs >= 0 ? qs < 128 ? (Ms[Ps.offset++] = 255 & qs, 1) : qs < 256 ? (Ms[Ps.offset++] = 204, Ms[Ps.offset++] = 255 & qs, 2) : qs < 65536 ? (Ms[Ps.offset++] = 205, Vs(Ms, qs, Ps), 3) : qs < 4294967296 ? (Ms[Ps.offset++] = 206, rs(Ms, qs, Ps), 5) : (Ms[Ps.offset++] = 207, sM(Ms, qs, Ps), 9) : qs >= -32 ? (Ms[Ps.offset++] = 224 | qs + 32, 1) : qs >= -128 ? (Ms[Ps.offset++] = 208, Ns(Ms, qs, Ps), 2) : qs >= -32768 ? (Ms[Ps.offset++] = 209, us(Ms, qs, Ps), 3) : qs >= -2147483648 ? (Ms[Ps.offset++] = 210, ws(Ms, qs, Ps), 5) : (Ms[Ps.offset++] = 211, ms(Ms, qs, Ps), 9) : ss(Ms, qs > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Ps)
        },
        utf8Write: hs,
        utf8Length: es
      },
      aM = new ArrayBuffer(8),
      YM = new Int32Array(aM),
      bM = new Float32Array(aM),
      gM = new Float64Array(aM),
      vM = new BigUint64Array(aM),
      FM = new BigInt64Array(aM);

    function zM(ss, Ms, qs) {
      qs > ss.length - Ms.offset && (qs = ss.length - Ms.offset);
      for (var Ps = "", as = 0, Ys = Ms.offset, bs = Ms.offset + qs; Ys < bs; Ys++) {
        var gs = ss[Ys];
        if (0 !== (128 & gs))
          if (192 !== (224 & gs))
            if (224 !== (240 & gs)) {
              if (240 !== (248 & gs)) {
                console.error("decode.utf8Read(): Invalid byte " + gs + " at offset " + Ys + ". Skip to end of string: " + (Ms.offset + qs));
                break
              }(as = (7 & gs) << 18 | (63 & ss[++Ys]) << 12 | (63 & ss[++Ys]) << 6 | 63 & ss[++Ys]) >= 65536 ? (as -= 65536, Ps += String.fromCharCode(55296 + (as >>> 10), 56320 + (1023 & as))) : Ps += String.fromCharCode(as)
            } else Ps += String.fromCharCode((15 & gs) << 12 | (63 & ss[++Ys]) << 6 | 63 & ss[++Ys]);
        else Ps += String.fromCharCode((31 & gs) << 6 | 63 & ss[++Ys]);
        else Ps += String.fromCharCode(gs)
      }
      return Ms.offset += qs, Ps
    }

    function XM(ss, Ms) {
      return dM(ss, Ms) << 24 >> 24
    }

    function dM(ss, Ms) {
      return ss[Ms.offset++]
    }

    function oM(ss, Ms) {
      return BM(ss, Ms) << 16 >> 16
    }

    function BM(ss, Ms) {
      return ss[Ms.offset++] | ss[Ms.offset++] << 8
    }

    function OM(ss, Ms) {
      return ss[Ms.offset++] | ss[Ms.offset++] << 8 | ss[Ms.offset++] << 16 | ss[Ms.offset++] << 24
    }

    function JM(ss, Ms) {
      return OM(ss, Ms) >>> 0
    }

    function iM(ss, Ms) {
      return YM[0] = OM(ss, Ms), bM[0]
    }

    function DM(ss, Ms) {
      return YM[0] = OM(ss, Ms), YM[1] = OM(ss, Ms), gM[0]
    }

    function tM(ss, Ms) {
      const qs = JM(ss, Ms);
      return OM(ss, Ms) * Math.pow(2, 32) + qs
    }

    function GM(ss, Ms) {
      const qs = JM(ss, Ms);
      return JM(ss, Ms) * Math.pow(2, 32) + qs
    }
    const ZM = {
        utf8Read: zM,
        int8: XM,
        uint8: dM,
        int16: oM,
        uint16: BM,
        int32: OM,
        uint32: JM,
        float32: iM,
        float64: DM,
        int64: tM,
        uint64: GM,
        bigint64: function(ss, Ms) {
          return YM[0] = OM(ss, Ms), YM[1] = OM(ss, Ms), FM[0]
        },
        biguint64: function(ss, Ms) {
          return YM[0] = OM(ss, Ms), YM[1] = OM(ss, Ms), vM[0]
        },
        boolean: function(ss, Ms) {
          return dM(ss, Ms) > 0
        },
        string: function(ss, Ms) {
          const qs = ss[Ms.offset++];
          let Ps;
          return qs < 192 ? Ps = 31 & qs : 217 === qs ? Ps = dM(ss, Ms) : 218 === qs ? Ps = BM(ss, Ms) : 219 === qs && (Ps = JM(ss, Ms)), zM(ss, Ms, Ps)
        },
        number: function(ss, Ms) {
          const qs = ss[Ms.offset++];
          return qs < 128 ? qs : 202 === qs ? iM(ss, Ms) : 203 === qs ? DM(ss, Ms) : 204 === qs ? dM(ss, Ms) : 205 === qs ? BM(ss, Ms) : 206 === qs ? JM(ss, Ms) : 207 === qs ? GM(ss, Ms) : 208 === qs ? XM(ss, Ms) : 209 === qs ? oM(ss, Ms) : 210 === qs ? OM(ss, Ms) : 211 === qs ? tM(ss, Ms) : qs > 223 ? -1 * (255 - qs + 1) : void 0
        },
        stringCheck: function(ss, Ms) {
          const qs = ss[Ms.offset];
          return qs < 192 && qs > 160 || 217 === qs || 218 === qs || 219 === qs
        }
      },
      UM = {},
      QM = new Map;

    function WM(ss, Ms) {
      Ms.constructor && (Object.prototype.hasOwnProperty.call(Ms, "constructor") && null == Ms.constructor[Symbol.metadata] && Ys(Ms.constructor), QM.set(Ms.constructor, ss), UM[ss] = Ms), Ms.encode && (PM[ss] = Ms.encode), Ms.decode && (ZM[ss] = Ms.decode)
    }

    function EM(ss) {
      for (const Ms in ss) WM(Ms, ss[Ms]);
      return ss => UP(ss)
    }
    const cM = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function SM() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function pM(ss) {
      return ss._stream ??= SM()
    }

    function HM(ss, Ms, qs) {
      0 === Ms.activeViews.size && pM(ss).broadcastPending.add(qs)
    }

    function KM(ss, Ms, qs, Ps) {
      const Ys = ss._stream;
      if (void 0 === Ys) return !0;
      let bs = !1;
      return Ys.broadcastPending.delete(Ps) ? bs = !0 : Ys.sentBroadcast.delete(Ps) && Ys.broadcastDeletes.add(Ps), Ms.forEachActiveView((ss => {
        const Ms = Ys.pendingByView.get(ss.id);
        if (Ms?.has(Ps)) return Ms.delete(Ps), void(bs = !0);
        const gs = Ys.sentByView.get(ss.id);
        if (gs?.has(Ps)) {
          gs.delete(Ps);
          let Ms = ss.changes.get(qs);
          void 0 === Ms && (Ms = new Map, ss.changes.set(qs, Ms)), Ms.set(Ps, as.DELETE)
        }
      })), bs
    }

    function nM(ss, Ms) {
      const qs = ss._stream?.pendingByView;
      if (void 0 === qs) return !1;
      for (const [Ps, as] of qs)
        if (as.size > 0 && void 0 !== Ms.activeViews.get(Ps)?.deref()) return !0;
      return !1
    }

    function IM(ss) {
      const Ms = ss._stream;
      return void 0 !== Ms && (Ms.broadcastPending.size > 0 || Ms.broadcastDeletes.size > 0)
    }

    function kM(ss, Ms, qs) {
      const Ps = pM(ss);
      let as = Ps.pendingByView.get(Ms);
      void 0 === as && (as = new Set, Ps.pendingByView.set(Ms, as)), as.add(qs)
    }

    function xM(ss, Ms) {
      const qs = ss._stream;
      void 0 !== qs && (qs.pendingByView.delete(Ms), qs.sentByView.delete(Ms), qs.priorityByView?.delete(Ms))
    }
    const LM = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function TM(ss) {
      if (null == ss || "object" !== typeof ss) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Ms,
        max: qs
      } = ss;
      if ("number" !== typeof Ms || "number" !== typeof qs || !(qs > Ms) || !Number.isFinite(Ms) || !Number.isFinite(qs)) throw new Error(`t.quantized(): require finite min < max (got min=${Ms}, max=${qs}).`);
      const Ps = ss.bits ?? 16;
      if (8 !== Ps && 16 !== Ps && 32 !== Ps) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Ps}).`);
      const as = ss.mode ?? "clamp";
      if ("clamp" !== as && "wrap" !== as) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(as)}).`);
      const Ys = "wrap" === as,
        bs = Math.pow(2, Ps);
      return {
        min: Ms,
        max: qs,
        bits: Ps,
        wrap: Ys,
        wire: LM[Ps],
        range: qs - Ms,
        span: Ys ? bs : Ms === -qs ? bs - 2 : bs - 1
      }
    }

    function lM(ss) {
      return null !== ss && "object" === typeof ss && void 0 !== ss.quantized
    }

    function AM(ss, Ms) {
      if (ss.wrap) {
        if (!Number.isFinite(Ms)) return 0;
        const qs = ss.range;
        let Ps = (Ms - ss.min) % qs;
        Ps < 0 && (Ps += qs);
        const as = ss.span;
        return Math.floor(Ps / qs * as + .5) % as
      }
      if (Ms !== Ms) return 0;
      const qs = Ms < ss.min ? ss.min : Ms > ss.max ? ss.max : Ms;
      return Math.floor((qs - ss.min) / ss.range * ss.span + .5)
    }

    function fM(ss, Ms) {
      return ss.min + Ms / ss.span * ss.range
    }

    function RM(ss) {
      const Ms = PM[ss.wire];
      return (qs, Ps, as) => Ms(qs, AM(ss, Ps), as)
    }
    class yM {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ss) {
        const Ms = Object.getPrototypeOf(ss);
        if (Ms !== KP) {
          let qs = yM.inheritedTypes.get(Ms);
          qs || (qs = new Set, yM.inheritedTypes.set(Ms, qs)), qs.add(ss)
        }
      }
      static cache(ss) {
        let Ms = yM.cachedContexts.get(ss);
        return Ms || (Ms = new yM(ss), yM.cachedContexts.set(ss, Ms)), Ms
      }
      constructor(ss) {
        ss && this.discoverTypes(ss)
      }
      has(ss) {
        return this.schemas.has(ss)
      }
      get(ss) {
        return this.types[ss]
      }
      add(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ss) && (this.types[Ms] = ss, null == ss[Symbol.metadata] && wM.initialize(ss), this.schemas.set(ss, Ms), !0)
      }
      getTypeId(ss) {
        return this.schemas.get(ss)
      }
      discoverTypes(ss) {
        if (!this.add(ss)) return;
        yM.inheritedTypes.get(ss)?.forEach((ss => {
          this.discoverTypes(ss)
        }));
        let Ms = ss;
        for (;
          (Ms = Object.getPrototypeOf(Ms)) && Ms !== KP && Ms !== Function.prototype;) this.discoverTypes(Ms);
        const qs = ss[Symbol.metadata];
        (qs[Hs] || qs[Ls]) && (this.hasFilters = !0);
        for (const Ps in qs) {
          const ss = qs[Ps].type;
          if ("string" !== typeof ss && !lM(ss))
            if ("function" === typeof ss) this.discoverTypes(ss);
            else {
              const Ms = Object.values(ss)[0];
              if ("string" === typeof Ms) continue;
              this.discoverTypes(Ms)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function CM(ss) {
      const Ms = hM(ss);
      return Ms ? {
        complexTypeKlass: UM[Ms],
        childType: ss[Ms]
      } : {
        complexTypeKlass: !1,
        childType: ss
      }
    }

    function eM(ss, Ms) {
      const qs = NM(ss),
        Ps = hM(qs),
        as = Ps && hM(qs[Ps]);
      if (as) throw new Error(`${Ms?`${Ms}: `:""}@colyseus/schema: nested collections are not supported ("${Ps}" of "${as}"). Collections can only hold primitive types or Schema classes, wrap the inner ${as} in a Schema class.`);
      return qs
    }

    function hM(ss) {
      return "object" === typeof ss && null !== ss ? Object.keys(ss).find((ss => void 0 !== UM[ss])) : void 0
    }

    function NM(ss) {
      if ("object" !== typeof ss || null === ss) return ss;
      if (Array.isArray(ss)) return {
        array: NM(ss[0])
      };
      const Ms = function(ss) {
        const Ms = Object.keys(ss),
          qs = Ms.filter((ss => /\d+/.test(ss)));
        if (qs.length > 0 && qs.length === Ms.length / 2 && ss[ss[qs[0]]] == qs[0]) return "number";
        if (Ms.length > 0 && Ms.every((Ms => ss[Ms] === Ms))) return "string"
      }(ss);
      if (Ms) return Ms;
      if (lM(ss)) return "string" === typeof ss.quantized.wire ? ss : {
        quantized: TM(ss.quantized)
      };
      if (void 0 !== ss.type) return NM(ss.type);
      const qs = hM(ss);
      return qs && (ss[qs] = NM(ss[qs])), ss
    }
    const uM = [ps, ns, Is, ks, xs, Ls, cs];

    function VM(ss, Ms, qs) {
      ss[Ms] || Object.defineProperty(ss, Ms, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ss[Ms].push(qs)
    }
    const wM = {
        addField(ss, Ms, qs, Ps, as) {
          if (Ms >= 63) throw new Error(`Can't define field '${qs}'.\nSchema instances may only have up to 63 fields.`);
          ss[Ms] = Object.assign(ss[Ms] || {}, {
            type: Ps,
            index: Ms,
            name: qs
          }), Object.defineProperty(ss, Ws, {
            value: ss[Ws] || {},
            enumerable: !1,
            configurable: !0
          }), ss[Ws][qs] = as || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ss, Ss, {
            value: Ms,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ss, qs, {
            value: Ms,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ss[Ms].type || lM(ss[Ms].type) || (void 0 === ss[ps] && Object.defineProperty(ss, ps, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ss[ps].push(Ms));
          const Ys = ss[Ms].type;
          if (Ys && "object" === typeof Ys && void 0 !== Ys.stream) {
            if (void 0 !== Ys.array) throw new Error(cM);
            ss[Ms].stream = !0, ss[Ls] || Object.defineProperty(ss, Ls, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ss[Ls].includes(Ms) || ss[Ls].push(Ms);
            const as = Ps?.priority;
            "function" === typeof as && wM.setStreamPriority(ss, qs, as)
          }
        },
        setTag(ss, Ms, qs) {
          const Ps = ss[Ms];
          if (ss[Ps].tag = qs, ss[Hs] || (Object.defineProperty(ss, Hs, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ss, Ks, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ss[Hs].push(Ps), qs < 0) ss[Ks][qs] || (ss[Ks][qs] = []), ss[Ks][qs].push(Ps);
          else
            for (let as = qs; as > 0; as &= as - 1) {
              const Ms = as & -as;
              ss[Ks][Ms] || (ss[Ks][Ms] = []), ss[Ks][Ms].push(Ps)
            }
        },
        setUnreliable(ss, Ms) {
          const qs = ss[Ms];
          if ("string" !== typeof ss[qs].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Ms}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ss[qs].unreliable = !0, ss[ns] || Object.defineProperty(ss, ns, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[ns].push(qs)
        },
        setPatchOnly(ss, Ms) {
          const qs = ss[Ms];
          if (ss[qs].fullStateOnly) throw new Error(`field "${Ms}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[qs].patchOnly = !0, VM(ss, Is, qs), VM(ss, ks, qs)
        },
        setDeprecated(ss, Ms) {
          const qs = ss[Ms];
          ss[qs].deprecated = !0, VM(ss, ks, qs), Object.defineProperty(ss, qs, {
            value: ss[qs],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ss, Ms) {
          const qs = ss[Ms];
          if (ss[qs].patchOnly) throw new Error(`field "${Ms}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[qs].fullStateOnly = !0, VM(ss, xs, qs)
        },
        setStream(ss, Ms) {
          const qs = ss[Ms];
          ss[qs].stream = !0, ss[Ls] || Object.defineProperty(ss, Ls, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Ls].push(qs)
        },
        setStreamPriority(ss, Ms, qs) {
          const Ps = ss[Ms];
          ss[Ts] || Object.defineProperty(ss, Ts, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Ts][Ps] = qs
        },
        getStreamPriority: (ss, Ms) => ss?.[Ts]?.[Ms],
        defineField(ss, Ms, qs, Ps, as) {
          const Ys = eM(as, `${ss.name}.${Ps}`),
            {
              complexTypeKlass: bs,
              childType: gs
            } = CM(Ys);
          wM.addField(Ms, qs, Ps, Ys, WP(Ps, qs, gs, bs)), Ms[Ws][Ps] && Object.defineProperty(ss.prototype, Ps, Ms[Ws][Ps]), ("string" === typeof Ys || lM(Ys)) && (Ms[cs] || Object.defineProperty(Ms, cs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Ms[cs][qs] = "string" === typeof Ys ? PM[Ys] : RM(Ys.quantized))
        },
        setFields(ss, Ms) {
          const qs = ss.prototype.constructor;
          yM.register(qs);
          const Ps = Object.getPrototypeOf(qs),
            as = Ps && Ps[Symbol.metadata],
            Ys = wM.initialize(qs);
          qs[vs] || (qs[vs] = KP[vs]), qs[Fs] || (qs[Fs] = KP[Fs]), qs[zs] || (qs[zs] = KP[zs]), qs.prototype.toJSON || (qs.prototype.toJSON = KP.prototype.toJSON);
          let bs = Ys[Ss] ?? (as && as[Ss]) ?? -1;
          bs++, Ys[cs] || Object.defineProperty(Ys, cs, {
            value: as?.[cs] ? [...as[cs]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const gs in Ms) {
            if (void 0 !== Ys[gs]) throw new Error(`@colyseus/schema: Duplicate '${gs}' definition on '${qs.name||"(anonymous)"}'.`);
            wM.defineField(qs, Ys, bs, gs, Ms[gs]), bs++
          }
          return ss
        },
        isDeprecated: (ss, Ms) => !0 === ss[Ms].deprecated,
        initialize(ss) {
          const Ms = Object.getPrototypeOf(ss),
            qs = Ms[Symbol.metadata];
          let Ps = ss[Symbol.metadata] ?? Object.create(null);
          if (Ms !== KP && Ps === qs && (Ps = Object.create(null), qs)) {
            Object.setPrototypeOf(Ps, qs), Object.defineProperty(Ps, Ss, {
              value: qs[Ss],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== qs[Hs] && (Object.defineProperty(Ps, Hs, {
              value: [...qs[Hs]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Ps, Ks, {
              value: {
                ...qs[Ks]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ss of uM) {
              const Ms = qs[ss];
              void 0 !== Ms && Object.defineProperty(Ps, ss, {
                value: [...Ms],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Ps, Ws, {
              value: {
                ...qs[Ws]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ss, Symbol.metadata, {
            value: Ps,
            writable: !1,
            configurable: !0
          }), Ps
        },
        isValidInstance: ss => ss.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ss.constructor[Symbol.metadata], Ss),
        getFields(ss) {
          const Ms = ss[Symbol.metadata],
            qs = {};
          for (let Ps = 0; Ps <= Ms[Ss]; Ps++) qs[Ms[Ps].name] = Ms[Ps].type;
          return qs
        },
        hasViewTagAtIndex: (ss, Ms) => ss?.[Hs]?.includes(Ms),
        hasUnreliableAtIndex: (ss, Ms) => ss?.[ns]?.includes(Ms),
        hasPatchOnlyAtIndex: (ss, Ms) => ss?.[Is]?.includes(Ms),
        hasFullStateOnlyAtIndex: (ss, Ms) => ss?.[xs]?.includes(Ms),
        hasStreamAtIndex: (ss, Ms) => ss?.[Ls]?.includes(Ms)
      },
      rM = (ss, Ms, qs) => ss(Ms, qs);
    class jM {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ss) {
        this.ops = new Uint8Array(Math.max(ss + 1, 1))
      }
      record(ss, Ms) {
        const qs = this.ops[ss];
        0 === qs ? this.ops[ss] = Ms : (qs === as.DELETE || qs === as.ADD && Ms === as.DELETE_AND_ADD) && (this.ops[ss] = as.DELETE_AND_ADD), ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordDelete(ss, Ms) {
        this.ops[ss] = Ms, ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordRaw(ss, Ms) {
        this.record(ss, Ms)
      }
      operationAt(ss) {
        const Ms = this.ops[ss];
        return 0 === Ms ? void 0 : Ms
      }
      setOperationAt(ss, Ms) {
        this.ops[ss] = Ms
      }
      forEach(ss) {
        this.forEachWithCtx(ss, rM)
      }
      forEachWithCtx(ss, Ms) {
        let qs = this.dirtyLow,
          Ps = this.dirtyHigh;
        const as = this.ops;
        for (; 0 !== qs;) {
          const Ps = qs & -qs,
            Ys = 31 - Math.clz32(Ps);
          qs ^= Ps, Ms(ss, Ys, as[Ys])
        }
        for (; 0 !== Ps;) {
          const qs = Ps & -Ps,
            Ys = 31 - Math.clz32(qs) + 32;
          Ps ^= qs, Ms(ss, Ys, as[Ys])
        }
      }
      size() {
        return sq(this.dirtyLow) + sq(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class mM {
      mB = new Map;
      pureOps = [];
      record(ss, Ms) {
        const qs = this.mB.get(ss);
        void 0 === qs ? this.mB.set(ss, Ms) : (qs === as.DELETE || qs === as.ADD && Ms === as.DELETE_AND_ADD) && this.mB.set(ss, as.DELETE_AND_ADD)
      }
      recordDelete(ss, Ms) {
        this.mB.set(ss, Ms)
      }
      recordRaw(ss, Ms) {
        this.mB.set(ss, Ms)
      }
      recordPure(ss) {
        this.pureOps.push([this.mB.size, ss])
      }
      operationAt(ss) {
        return this.mB.get(ss)
      }
      setOperationAt(ss, Ms) {
        this.mB.has(ss) && this.mB.set(ss, Ms)
      }
      forEach(ss) {
        this.forEachWithCtx(ss, rM)
      }
      forEachWithCtx(ss, Ms) {
        const qs = this.pureOps;
        if (qs.length > 0) {
          let Ps = 0,
            as = 0;
          for (const [Ys, bs] of this.mB) {
            for (; Ps < qs.length && qs[Ps][0] <= as;) {
              const as = qs[Ps++][1];
              Ms(ss, -as, as)
            }
            Ms(ss, Ys, bs), as++
          }
          for (; Ps < qs.length;) {
            const as = qs[Ps++][1];
            Ms(ss, -as, as)
          }
        } else
          for (const [Ps, as] of this.mB) Ms(ss, Ps, as)
      }
      size() {
        return this.mB.size + this.pureOps.length
      }
      has() {
        return this.mB.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.mB.clear(), this.pureOps.length = 0
      }
      shift(ss) {
        const Ms = new Map;
        for (const [qs, Ps] of this.mB) Ms.set(qs + ss, Ps);
        this.mB = Ms
      }
    }

    function sq(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }

    function Mq(ss) {
      if (void 0 === ss) return 0;
      let Ms = 0;
      for (let qs = 0, Ps = ss.length; qs < Ps; qs++) {
        const Ps = ss[qs];
        Ps < 32 && (Ms |= 1 << Ps)
      }
      return Ms
    }

    function qq(ss) {
      const Ms = ss.constructor;
      if (Object.prototype.hasOwnProperty.call(Ms, Es)) return Ms[Es];
      const qs = Ms[Symbol.metadata],
        Ps = wM.isValidInstance(ss),
        as = (qs?.[Hs]?.length ?? 0) > 0,
        Ys = function(ss) {
          const Ms = [],
            qs = [],
            Ps = [],
            as = [],
            Ys = ss?.[Ss];
          if (void 0 === Ys) return {
            names: Ms,
            types: qs,
            tags: Ps,
            encoders: as
          };
          const bs = ss[cs];
          for (let gs = 0; gs <= Ys; gs++) {
            const Ys = ss[gs];
            void 0 !== Ys ? (Ms[gs] = Ys.name, qs[gs] = Ys.type, Ps[gs] = Ys.tag, as[gs] = bs?.[gs]) : (Ms[gs] = void 0, qs[gs] = void 0, Ps[gs] = void 0, as[gs] = void 0)
          }
          return {
            names: Ms,
            types: qs,
            tags: Ps,
            encoders: as
          }
        }(qs),
        bs = Ps && !as ? void 0 : Ms[Xs],
        gs = {
          encoder: Ms[Fs],
          filter: bs,
          metadata: qs,
          isSchema: Ps,
          filterBitmask: Ps ? Mq(qs?.[Hs]) : 0,
          hasAnyFullStateOnly: (qs?.[xs]?.length ?? 0) > 0,
          hasAnyUnreliable: (qs?.[ns]?.length ?? 0) > 0,
          hasAnyStream: (qs?.[Ls]?.length ?? 0) > 0,
          hasAnyView: as,
          fullStateOnlyBitmask: Mq(qs?.[xs]),
          unreliableBitmask: Mq(qs?.[ns]),
          streamBitmask: Mq(qs?.[Ls]),
          names: Ys.names,
          types: Ys.types,
          tags: Ys.tags,
          encoders: Ys.encoders
        };
      return Object.defineProperty(Ms, Es, {
        value: gs,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), gs
    }

    function Pq(ss, Ms) {
      if (void 0 !== ss.parentRef && Ms(ss.parentRef, ss._parentIndex)) return !0;
      for (let qs = ss.extraParents; void 0 !== qs; qs = qs.next)
        if (Ms(qs.ref, qs.index)) return !0;
      return !1
    }
    const aq = (ss, Ms) => {
        ss.isFieldUnreliable(Ms) ? ss.ensureUnreliableRecorder().record(Ms, as.ADD) : ss.record(Ms, as.ADD)
      },
      Yq = (ss, Ms) => ss(Ms);

    function bq(ss, Ms, qs) {
      const Ps = ss.refTarget;
      if (void 0 !== Ps[is]) {
        if (ss.isPatchOnly) return;
        if (Array.isArray(Ps.items)) {
          const ss = Ps.items;
          for (let Ps = 0, as = ss.length; Ps < as; Ps++) void 0 !== ss[Ps] && qs(Ms, Ps)
        } else if (void 0 !== Ps.journal)
          for (const [ss, as] of Ps.journal.keyByIndex) Ps.$items.has(as) && qs(Ms, ss);
        else if (void 0 !== Ps.$items)
          for (const ss of Ps.$items.keys()) qs(Ms, ss)
      } else {
        const as = ss.metadata;
        if (!as) return;
        const Ys = as[Ss] ?? -1,
          bs = as[ks],
          gs = ss.encDescriptor.names;
        for (let ss = 0; ss <= Ys; ss++) {
          const as = gs[ss];
          if (void 0 === as) continue;
          if (bs && bs.includes(ss)) continue;
          const Ys = Ps[as];
          void 0 !== Ys && null !== Ys && qs(Ms, ss)
        }
      }
    }

    function gq(ss, Ms, qs, Ps) {
      ! function(ss, Ms, qs) {
        if (!Ms) return;
        const Ps = Ms[Os],
          as = !Ps._isSchema;
        let Ys;
        as ? (Ms = Ps.parent, qs = Ps.parentIndex, Ys = Ms?.[Os].metadata) : Ys = Ps.metadata;
        const bs = (Ys?.[Is]?.includes(qs) ? cq : 0) | (Ys?.[xs]?.includes(qs) ? Sq : 0),
          gs = Ps.flags & Kq | bs,
          vs = ss.flags;
        ss.flags = vs | gs;
        gs & ~vs & Sq && (ss.reset(), ss.unreliableRecorder?.reset());
        const Fs = ss.root?.types;
        if (!Fs?.hasFilters) return;
        const zs = Ys?.[Hs]?.includes(qs) ?? !1,
          Xs = Ys?.[Ls]?.includes(qs) ?? !1,
          ds = Ps.isFiltered || zs || Xs;
        if (ss.isFiltered = ds, Xs && !as) {
          ss.isStreamCollection = !0;
          const Ms = pM(ss.ref);
          if (void 0 === Ms.priority) {
            const ss = wM.getStreamPriority(Ys, qs);
            void 0 !== ss && (Ms.priority = ss)
          }
          ss.root?.registerStream(ss.ref)
        }
        if (ds) {
          const Ms = Fq(ss);
          ss.isVisibilitySharedWithParent = Ps.isFiltered && Ms && !Xs && (!zs || as && Ys[qs].tag !== JP)
        }
      }(ss, Ms, qs), ss.isFullStateOnly || (ss.has() && ss.root?.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && ss.root?.enqueueUnreliable(ss), ss.has() || ss.unreliableRecorder?.has() || ss.root?.enqueueChangeTree(ss))
    }

    function vq(ss) {
      const Ms = ss.pendingFilterRefresh;
      for (let qs = 0; qs < Ms.length; qs++) {
        const ss = Ms[qs];
        0 !== (ss.flags & Hq) && zq(ss)
      }
      Ms.length = 0
    }

    function Fq(ss) {
      return ss._isSchema || "string" !== typeof ss.refTarget[is]
    }

    function zq(ss) {
      ss.flags &= ~Hq;
      const Ms = ss.root;
      if (void 0 === Ms || void 0 === ss.parentRef) return;
      const qs = Fq(ss);
      let Ps = Oq(ss, ss.parentRef, ss._parentIndex, qs);
      for (let Ys = ss.extraParents; void 0 !== Ys && Ps !== Bq; Ys = Ys.next) Ps |= Oq(ss, Ys.ref, Ys.index, qs);
      if (0 === Ps) return;
      ss.isVisibilitySharedWithParent = 0 !== (Ps & oq);
      const as = 0 === (Ps & dq);
      as !== ss.isFiltered && (ss.isFiltered = as, as || ss.isFullStateOnly || (ss.forEachLiveWithCtx(ss, aq), ss.has() && Ms.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && Ms.enqueueUnreliable(ss)), ss.forEachChildWithCtx(ss, Jq))
    }
    const Xq = 1,
      dq = 2,
      oq = 4,
      Bq = Xq | dq | oq;

    function Oq(ss, Ms, qs, Ps) {
      const as = Ms[Os];
      if (as.root !== ss.root || ! function(ss, Ms, qs) {
          const Ps = Ms.refTarget;
          if (Ms.isArray) {
            const Ms = Ps.items,
              as = Ms[qs];
            if (void 0 !== as && as[Os] === ss) return !0;
            for (let qs = 0, Ps = Ms.length; qs < Ps; qs++) {
              const Ps = Ms[qs];
              if (void 0 !== Ps && Ps[Os] === ss) return !0
            }
            return !1
          }
          const as = Ms.getValue(qs);
          return void 0 !== as && as[Os] === ss
        }(ss, as, qs)) return 0;
      as.flags & Hq && zq(as);
      let Ys = Xq;
      if (as._isSchema) {
        void 0 !== as.encDescriptor.tags[qs] || as.isFieldStream(qs) || (as.isFiltered ? Ps && (Ys |= oq) : Ys |= dq)
      } else if (as.isFiltered) {
        if (Ps && !as.isStreamCollection) {
          const ss = as.parent?.[Os];
          (ss?._isSchema ? ss.encDescriptor.tags[as.parentIndex] : void 0) !== JP && (Ys |= oq)
        }
      } else Ys |= dq;
      return Ys
    }
    const Jq = (ss, Ms, qs) => {
      zq(Ms)
    };

    function iq(ss, Ms, qs, Ps) {
      if (ss.addParent(Ms, Ps), !qs) return;
      const as = qs.add(ss);
      qs !== ss.root && (ss.root = qs, gq(ss, Ms, Ps));
      const Ys = Ms?.[Os];
      if (void 0 !== Ys && void 0 !== Ys.subscribedViews && void 0 !== Ms[is] && function(ss, Ms, qs, Ps) {
          const as = ss.subscribedViews;
          if (void 0 === as) return;
          const Ys = ss.isStreamCollection,
            bs = Ys ? ss.ref : void 0,
            gs = Ys ? void 0 : qs[Os];
          for (let vs = 0, Fs = as.length; vs < Fs; vs++) {
            let ss = as[vs];
            for (; 0 !== ss;) {
              const qs = ss & -ss;
              ss ^= qs;
              const Fs = 32 * vs + (31 - Math.clz32(qs)),
                zs = Ps.activeViews.get(Fs),
                Xs = zs?.deref();
              void 0 !== Xs ? Ys ? kM(bs, Fs, Ms) : void 0 !== gs && Xs.markVisible(gs) : as[vs] &= ~qs
            }
          }
        }(Ys, Ps, ss.ref, qs), as) {
        let Ms = Zq[Uq];
        void 0 === Ms && (Ms = {
          parentRef: void 0,
          root: void 0
        }, Zq[Uq] = Ms), Ms.parentRef = ss.ref, Ms.root = qs, Uq++, tq(ss, Ms, Qq), Uq--
      }
    }

    function Dq(ss, Ms, qs) {
      ss(Ms, qs)
    }

    function tq(ss, Ms, qs) {
      const Ps = ss.refTarget;
      if (Ps[is]) {
        if ("string" !== typeof Ps[is]) {
          const ss = Ps.items;
          if (void 0 !== ss)
            for (let Ps = 0, as = ss.length; Ps < as; Ps++) {
              const as = ss[Ps];
              as && qs(Ms, as[Os], Ps)
            } else {
              const ss = Ps.$items,
                as = Ps._collectionIndexes;
              for (const Ps of ss.keys()) {
                const Ys = ss.get(Ps);
                Ys && qs(Ms, Ys[Os], as?.[Ps] ?? Ps)
              }
            }
        }
      } else {
        const as = ss.metadata,
          Ys = as?.[ps];
        if (!Ys) return;
        const bs = ss.encDescriptor.names;
        for (let ss = 0, gs = Ys.length; ss < gs; ss++) {
          const as = Ys[ss],
            gs = Ps[bs[as]];
          gs && qs(Ms, gs[Os], as)
        }
      }
    }

    function Gq(ss, Ms, qs) {
      Ms.root !== ss ? Ms.setRoot(ss) : ss.add(Ms)
    }
    const Zq = [];
    let Uq = 0;

    function Qq(ss, Ms, qs) {
      if (Ms.root === ss.root) return ss.root.add(Ms), void ss.root.moveNextToParent(Ms);
      Ms.setParent(ss.parentRef, ss.root, qs)
    }

    function Wq(ss, Ms, qs) {
      const Ps = (3 & qs) << 3;
      return qs < 4 ? ss >>> Ps & 255 : Ms >>> Ps & 255
    }
    const Eq = (ss, Ms, qs) => ss(Ms, qs);
    const cq = 16,
      Sq = 32,
      pq = 128,
      Hq = 256,
      Kq = cq | Sq;
    class nq {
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
      set isFiltered(ss) {
        this.flags = ss ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ss) {
        this.flags = ss ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ss) {
        this.flags = ss ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ss) {
        this.flags = ss ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & cq)
      }
      set isPatchOnly(ss) {
        this.flags = ss ? this.flags | cq : this.flags & ~cq
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Sq)
      }
      set isFullStateOnly(ss) {
        this.flags = ss ? this.flags | Sq : this.flags & ~Sq
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ss) {
        this.flags = ss ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & pq)
      }
      set needsRestage(ss) {
        this.flags = ss ? this.flags | pq : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new jM(this.metadata?.[Ss] ?? 0) : new mM), this.unreliableRecorder
      }
      isFieldUnreliable(ss) {
        const Ms = this.encDescriptor;
        return !!Ms.hasAnyUnreliable && (ss < 32 ? 0 !== (Ms.unreliableBitmask & 1 << ss) : wM.hasUnreliableAtIndex(this.metadata, ss))
      }
      isFieldFullStateOnly(ss) {
        if (this.isFullStateOnly) return !0;
        const Ms = this.encDescriptor;
        return !!Ms.hasAnyFullStateOnly && (ss < 32 ? 0 !== (Ms.fullStateOnlyBitmask & 1 << ss) : wM.hasFullStateOnlyAtIndex(this.metadata, ss))
      }
      isFieldStream(ss) {
        const Ms = this.encDescriptor;
        return !!Ms.hasAnyStream && (ss < 32 ? 0 !== (Ms.streamBitmask & 1 << ss) : wM.hasStreamAtIndex(this.metadata, ss))
      }
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        this.ref = ss, this.refTarget = Ms;
        const qs = qq(ss);
        this.encDescriptor = qs, this.metadata = qs.metadata;
        const Ps = qs.isSchema;
        if (this._isSchema = Ps, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Ps) {
          const ss = this.metadata?.[Ss] ?? 0;
          ss > 7 && (this.ops = new Uint8Array(ss + 1))
        } else this.collDirty = new Map
      }
      _opAt(ss) {
        const Ms = this.ops;
        if (void 0 !== Ms) return Ms[ss];
        const qs = (3 & ss) << 3;
        return ss < 4 ? this.opsLow >>> qs & 255 : this.opsHigh >>> qs & 255
      }
      _opPut(ss, Ms) {
        const qs = this.ops;
        if (void 0 !== qs) return void(qs[ss] = Ms);
        const Ps = (3 & ss) << 3,
          as = ~(255 << Ps);
        ss < 4 ? this.opsLow = this.opsLow & as | Ms << Ps : this.opsHigh = this.opsHigh & as | Ms << Ps
      }
      _markDirty(ss) {
        ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      record(ss, Ms) {
        if (this._isSchema) {
          const qs = this._opAt(ss);
          0 === qs ? this._opPut(ss, Ms) : (qs === as.DELETE || qs === as.ADD && Ms === as.DELETE_AND_ADD) && this._opPut(ss, as.DELETE_AND_ADD), this._markDirty(ss)
        } else {
          const qs = this.collDirty,
            Ps = qs.get(ss);
          let Ys;
          Ys = void 0 === Ps ? Ms : Ps === as.DELETE || Ps === as.ADD && Ms === as.DELETE_AND_ADD ? as.DELETE_AND_ADD : Ps, qs.set(ss, Ys)
        }
      }
      recordDelete(ss, Ms) {
        this._isSchema ? (this._opPut(ss, Ms), this._markDirty(ss)) : this.collDirty.set(ss, Ms)
      }
      recordRaw(ss, Ms) {
        this._isSchema ? (this._opPut(ss, Ms), this._markDirty(ss)) : this.collDirty.set(ss, Ms)
      }
      recordPure(ss) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ss])
      }
      operationAt(ss) {
        if (this._isSchema) {
          const Ms = this._opAt(ss);
          return 0 === Ms ? void 0 : Ms
        }
        return this.collDirty.get(ss)
      }
      setOperationAt(ss, Ms) {
        if (this._isSchema) this._opPut(ss, Ms);
        else {
          const qs = this.collDirty;
          qs.has(ss) && qs.set(ss, Ms)
        }
      }
      forEach(ss) {
        this.forEachWithCtx(ss, Eq)
      }
      forEachWithCtx(ss, Ms) {
        if (this._isSchema) {
          let qs = this.dirtyLow,
            Ps = this.dirtyHigh;
          const as = this.ops;
          if (void 0 !== as) {
            for (; 0 !== qs;) {
              const Ps = qs & -qs,
                Ys = 31 - Math.clz32(Ps);
              qs ^= Ps, Ms(ss, Ys, as[Ys])
            }
            for (; 0 !== Ps;) {
              const qs = Ps & -Ps,
                Ys = 31 - Math.clz32(qs) + 32;
              Ps ^= qs, Ms(ss, Ys, as[Ys])
            }
          } else {
            const Ps = this.opsLow,
              as = this.opsHigh;
            for (; 0 !== qs;) {
              const Ys = qs & -qs,
                bs = 31 - Math.clz32(Ys);
              qs ^= Ys, Ms(ss, bs, Wq(Ps, as, bs))
            }
          }
          return
        }
        const qs = this.collDirty,
          Ps = this.collPureOps;
        if (void 0 !== Ps && Ps.length > 0) {
          let as = 0,
            Ys = 0;
          for (const [bs, gs] of qs) {
            for (; as < Ps.length && Ps[as][0] <= Ys;) {
              const qs = Ps[as++][1];
              Ms(ss, -qs, qs)
            }
            Ms(ss, bs, gs), Ys++
          }
          for (; as < Ps.length;) {
            const qs = Ps[as++][1];
            Ms(ss, -qs, qs)
          }
        } else
          for (const [as, Ys] of qs) Ms(ss, as, Ys)
      }
      size() {
        return this._isSchema ? sq(this.dirtyLow) + sq(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ss, Ms) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const qs = this.collDirty,
          Ps = new Map,
          Ys = !this.paused && !this.isFullStateOnly;
        if (ss > 0)
          for (const [as, bs] of qs) as < ss && Ps.set(as, bs);
        if (Ys)
          for (let bs = 0; bs < Ms; bs++) Ps.set(ss + bs, as.ADD);
        for (const [as, bs] of qs) as >= ss && Ps.set(as + Ms, bs);
        this.collDirty = Ps, Ys && this.root?.enqueueChangeTree(this)
      }
      removeAt(ss, Ms) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const qs = this.collDirty,
          Ps = ss + Ms;
        let as = !1;
        for (const bs of qs.keys())
          if (bs >= Ps) {
            as = !0;
            break
          } if (!as) {
          for (let Ms = ss; Ms < Ps; Ms++) qs.delete(Ms);
          return
        }
        const Ys = new Map;
        for (const [bs, gs] of qs) bs < ss ? Ys.set(bs, gs) : bs >= Ps && Ys.set(bs - Ms, gs);
        this.collDirty = Ys
      }
      unshift(ss) {
        this.insertAt(0, ss)
      }
      setRoot(ss) {
        ! function(ss, Ms) {
          ss.root = Ms;
          const qs = Ms.add(ss);
          gq(ss, ss.parent, ss.parentIndex), qs && tq(ss, Ms, Gq)
        }(this, ss)
      }
      setParent(ss, Ms, qs) {
        iq(this, ss, Ms, qs)
      }
      forEachChild(ss) {
        tq(this, ss, Dq)
      }
      forEachChildWithCtx(ss, Ms) {
        tq(this, ss, Ms)
      }
      forEachLive(ss) {
        bq(this, ss, Yq)
      }
      forEachLiveWithCtx(ss, Ms) {
        bq(this, ss, Ms)
      }
      operation(ss) {
        this.paused || this.isFullStateOnly || (this.recordPure(ss), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ss, Ms, qs) {
        if (!this.paused && !this.isFieldFullStateOnly(ss)) {
          if (this.isFieldUnreliable(ss) && !this.isNew) {
            const Ps = this.ensureUnreliableRecorder();
            return qs ? Ps.recordRaw(ss, Ms) : Ps.record(ss, Ms), void this.root?.enqueueUnreliable(this)
          }
          qs ? this.recordRaw(ss, Ms) : this.record(ss, Ms), this.root?.enqueueChangeTree(this)
        }
      }
      change(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as.ADD;
        this._routeAndRecord(ss, Ms, !1)
      }
      indexedOperation(ss, Ms) {
        this._routeAndRecord(ss, Ms, !0)
      }
      getChange(ss) {
        return this.operationAt(ss)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ss) {
        const Ms = this.paused;
        this.paused = !0;
        try {
          return ss()
        } finally {
          this.paused = Ms
        }
      }
      markDirty(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as.ADD;
        const qs = this.paused;
        this.paused = !1;
        try {
          this.change(ss, Ms)
        } finally {
          this.paused = qs
        }
      }
      getValue(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[ds](ss, Ms)
      }
      delete(ss, Ms) {
        if (void 0 === ss) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ss}'`)
          } catch (ga) {
            console.warn(ga)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ss)) return this.getValue(ss);
        const qs = this.isFieldUnreliable(ss) && !this.isNew;
        qs ? this.ensureUnreliableRecorder().recordDelete(ss, Ms ?? as.DELETE) : this.recordDelete(ss, Ms ?? as.DELETE);
        const Ps = this.getValue(ss);
        return Ps && Ps[Os] && this.root?.remove(Ps[Os]), qs ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Ps
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[ts]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[ts]?.()
      }
      discard() {
        this._isSchema || this.refTarget[ts]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ss = ss => {
          if (ss < 0) return;
          const Ms = this.getValue(ss);
          Ms && Ms[Os] && Ms[Os].discardAll()
        };
        this.forEach(ss), this.unreliableRecorder?.forEach(ss), this.discard()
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
      addParent(ss, Ms) {
        ! function(ss, Ms, qs) {
          if (ss.parentRef) {
            if (ss.parentRef[Os] === Ms[Os]) return void(ss._parentIndex = qs);
            if (Pq(ss, ((ss, qs) => ss[Os] === Ms[Os]))) return void(ss._parentIndex = qs)
          }
          void 0 === ss.parentRef ? (ss.parentRef = Ms, ss._parentIndex = qs) : (ss.extraParents = {
            ref: ss.parentRef,
            index: ss._parentIndex,
            next: ss.extraParents
          }, ss.parentRef = Ms, ss._parentIndex = qs)
        }(this, ss, Ms)
      }
      setParentIndex(ss, Ms) {
        ! function(ss, Ms, qs) {
          if (void 0 !== ss.extraParents)
            if (ss.parentRef[Os] !== Ms[Os]) {
              for (let Ps = ss.extraParents; void 0 !== Ps; Ps = Ps.next)
                if (Ps.ref[Os] === Ms[Os]) return void(Ps.index = qs)
            } else ss._parentIndex = qs;
          else ss._parentIndex = qs
        }(this, ss, Ms)
      }
      removeParent() {
        return function(ss, Ms) {
          if (ss.parentRef && ss.parentRef[Os] === Ms[Os]) return ss.extraParents ? (ss.parentRef = ss.extraParents.ref, ss._parentIndex = ss.extraParents.index, ss.extraParents = ss.extraParents.next) : (ss.parentRef = void 0, ss._parentIndex = void 0), !0;
          let qs = ss.extraParents,
            Ps = null;
          for (; qs;) {
            if (qs.ref[Os] === Ms[Os]) return Ps ? Ps.next = qs.next : ss.extraParents = qs.next, !0;
            Ps = qs, qs = qs.next
          }
          return void 0 === ss.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ss) {
        return function(ss, Ms) {
          if (void 0 !== ss.parentRef && Ms(ss.parentRef, ss._parentIndex)) return {
            ref: ss.parentRef,
            index: ss._parentIndex
          };
          for (let qs = ss.extraParents; void 0 !== qs; qs = qs.next)
            if (Ms(qs.ref, qs.index)) return {
              ref: qs.ref,
              index: qs.index
            }
        }(this, ss)
      }
      hasParent(ss) {
        return Pq(this, ss)
      }
      indexInParent(ss) {
        return function(ss, Ms) {
          if (ss.parentRef && ss.parentRef[Os] === Ms[Os]) return ss._parentIndex;
          for (let qs = ss.extraParents; void 0 !== qs; qs = qs.next)
            if (qs.ref[Os] === Ms[Os]) return qs.index
        }(this, ss)
      }
      getAllParents() {
        return function(ss) {
          const Ms = [];
          ss.parentRef && Ms.push({
            ref: ss.parentRef,
            index: ss._parentIndex
          });
          let qs = ss.extraParents;
          for (; qs;) Ms.push({
            ref: qs.ref,
            index: qs.index
          }), qs = qs.next;
          return Ms
        }(this)
      }
    }
    class Iq {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ss) {
        this.ref = ss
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
      untracked(ss) {
        return ss()
      }
      markDirty() {}
      forEachChild(ss) {
        const Ms = this.ref;
        if (Ms[is]) {
          if ("string" !== typeof Ms[is])
            for (const [qs, Ps] of Ms.entries()) Ps && ss(Ps[Os], Ms._collectionIndexes?.[qs] ?? qs);
          return
        }
        const qs = Ms.constructor,
          Ps = qs?.[Symbol.metadata];
        if (!Ps) return;
        const as = Ps[ps] ?? [];
        for (let Ys = 0; Ys < as.length; Ys++) {
          const qs = as[Ys],
            bs = Ms[Ps[qs].name];
          bs && ss(bs[Os], qs)
        }
      }
      forEachChildWithCtx(ss, Ms) {
        this.forEachChild(((qs, Ps) => Ms(ss, qs, Ps)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function kq(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      var qs;
      Object.defineProperty(ss, Os, {
        value: (qs = Ms, new Iq(qs)),
        enumerable: !1,
        writable: !0
      })
    }

    function xq(ss, Ms, qs, Ps, Ys, bs, vs) {
      void 0 !== vs ? vs(Ms, Ps, bs) : "string" === typeof qs ? PM[qs]?.(Ms, Ps, bs) : null != qs[Symbol.metadata] ? (PM.number(Ms, Ps[gs], bs), (Ys & as.ADD) === as.ADD && ss.tryEncodeTypeId(Ms, qs, Ps.constructor, bs)) : PM.number(Ms, Ps[gs], bs)
    }
    const Lq = function(ss, Ms, qs, Ps, Ys, bs, gs, vs) {
        if (Ms[bs.offset++] = 255 & (Ps | Ys), Ys === as.DELETE) return;
        const Fs = qs.encDescriptor,
          zs = qs.ref,
          Xs = zs[Us][Ps] ?? zs[Fs.names[Ps]];
        xq(ss, Ms, Fs.types[Ps], Xs, Ys, bs, Fs.encoders[Ps])
      },
      Tq = function(ss, Ms, qs, Ps, Ys, bs) {
        if (Ms[bs.offset++] = 255 & Ys, PM.number(Ms, Ps, bs), Ys === as.DELETE) return;
        const gs = qs.ref;
        if ((Ys & as.ADD) === as.ADD) {
          const ss = gs.$indexes.get(Ps);
          PM.string(Ms, ss, bs)
        }
        xq(ss, Ms, gs[is], gs[ds](Ps), Ys, bs)
      },
      lq = function(ss, Ms, qs, Ps, Ys, bs) {
        if (Ms[bs.offset++] = 255 & Ys, PM.number(Ms, Ps, bs), Ys === as.DELETE) return;
        const gs = qs.ref;
        xq(ss, Ms, gs[is], gs[ds](Ps), Ys, bs)
      },
      Aq = function(ss, Ms, qs, Ps, Ys, bs) {
        const gs = qs.ref;
        (Ys & as.ADD) === as.ADD && "function" === typeof gs.set ? Tq(ss, Ms, qs, Ps, Ys, bs) : lq(ss, Ms, qs, Ps, Ys, bs)
      },
      fq = function(ss, Ms, qs, Ps, Ys, bs, vs, Fs) {
        const zs = qs.refTarget,
          Xs = zs[is],
          os = "string" !== typeof Xs;
        let Bs;
        if (Fs && qs.isFiltered && os) {
          const ss = zs.tmpItems[Ps];
          if (!ss) return;
          if (Bs = ss[gs], Ys === as.DELETE) Ys = as.DELETE_BY_REFID;
          else if ((Ys & as.ADD) === as.ADD) Ys = as.ADD_BY_REFID;
          else if ((Ys & as.MOVE) === as.MOVE) return
        } else if (Ys === as.DELETE && os) {
          const ss = zs.tmpItems[Ps];
          if (!ss) return;
          Bs = ss[gs], Ys = as.DELETE_BY_REFID
        } else Bs = Ps;
        if (Ms[bs.offset++] = 255 & Ys, PM.number(Ms, Bs, bs), Ys === as.DELETE || Ys === as.DELETE_BY_REFID) return;
        xq(ss, Ms, Xs, zs[ds](Ps, vs), Ys, bs)
      };

    function Rq(ss, Ms, qs, Ps, Ys, bs, vs) {
      const Fs = ss.resyncVisited;
      let zs = Fs.get(ss.currentRefId);
      if (void 0 === zs && Fs.set(ss.currentRefId, zs = new Set), zs.add(Ps), void 0 !== Ys && qs === as.ADD && Ys !== bs) {
        const qs = Ys[gs];
        void 0 !== qs && (ss.root.removeRef(qs), vs?.push({
          ref: Ms,
          refId: ss.currentRefId,
          op: as.DELETE,
          dynamicIndex: Ps,
          value: void 0,
          previousValue: Ys
        }))
      }
    }

    function yq(ss, Ms, qs, Ps) {
      const as = Ms[gs];
      if (void 0 === as || qs.has(as)) return;
      qs.add(as);
      const Ys = Ms.constructor[Symbol.metadata],
        bs = Ys?.[ps];
      if (void 0 === bs) return;
      const vs = Ys[Is];
      for (let gs = 0; gs < bs.length; gs++) {
        const as = bs[gs];
        if (void 0 !== vs && vs.includes(as)) continue;
        const Fs = Ys[as],
          zs = Ms[Fs.name];
        zs && (KP.is(Fs.type) ? yq(ss, zs, qs, Ps) : Cq(ss, zs, qs, Ps))
      }
    }

    function Cq(ss, Ms, qs, Ps) {
      const Ys = Ms[Ds] ?? Ms,
        bs = Ys[gs];
      if (void 0 === bs || qs.has(bs)) return;
      qs.add(bs);
      const vs = ss.resyncVisited.get(bs);
      if (void 0 === vs) return;
      const Fs = ss.root;
      Ys[Bs](vs, ((ss, qs) => {
        Ps?.push({
          ref: Ms,
          refId: bs,
          op: as.DELETE,
          dynamicIndex: qs,
          value: void 0,
          previousValue: ss
        });
        const Ys = ss?.[gs];
        void 0 !== Ys && Fs.removeRef(Ys)
      }), (Ms => {
        KP.isSchema(Ms) && yq(ss, Ms, qs, Ps)
      }))
    }
    const eq = 1,
      hq = 2,
      Nq = 3,
      uq = 4,
      Vq = 5;

    function wq(ss, Ms, qs, Ps, Ys, bs, vs, Fs, zs) {
      const Xs = ss.root;
      let ds;
      if ((Ms & as.DELETE) === as.DELETE) {
        const ss = Ys?.[gs];
        void 0 !== ss && Xs.removeRef(ss), Ms !== as.DELETE_AND_ADD && qs[os](Ps), ds = void 0
      }
      if (Ms === as.DELETE);
      else if ("string" === typeof bs) ds = ZM[bs](vs, Fs);
      else if (lM(bs)) ds = function(ss, Ms, qs) {
        return fM(ss, (0, ZM[ss.wire])(Ms, qs))
      }(bs.quantized, vs, Fs);
      else if (KP.is(bs)) {
        const qs = ZM.number(vs, Fs);
        if (ds = Xs.refs.get(qs), (Ms & as.ADD) === as.ADD) {
          const Ps = ss.getInstanceType(vs, Fs, bs);
          ds || (ds = ss.createInstanceOfType(Ps)), Xs.addRef(qs, ds, ds !== Ys || Ms === as.DELETE_AND_ADD && ds === Ys)
        }
      } else {
        const qs = (Bs = Object.keys(bs)[0], UM[Bs]),
          Ps = ZM.number(vs, Fs);
        null !== ss.resyncVisited && function(ss, Ms) {
          const qs = ss.resyncVisited;
          qs.has(Ms) || qs.set(Ms, new Set)
        }(ss, Ps);
        const os = Xs.refs.has(Ps) ? Ys || Xs.refs.get(Ps) : qs.constructor.initializeForDecoder();
        if (ds = os.clone(!0), ds[is] = Object.values(bs)[0], Ys) {
          let ss = Ys[gs];
          if (void 0 !== ss && Ps !== ss) {
            (Ms & as.DELETE) !== as.DELETE && Xs.removeRef(ss);
            const qs = Ys.entries();
            let Ps;
            for (;
              (Ps = qs.next()) && !Ps.done;) {
              const [Ms, qs] = Ps.value;
              "object" === typeof qs && (ss = qs[gs]), zs?.push({
                ref: Ys,
                refId: ss,
                op: as.DELETE,
                field: Ms,
                value: void 0,
                previousValue: qs
              })
            }
          }
        }
        Xs.addRef(Ps, ds, os !== Ys || Ms === as.DELETE_AND_ADD && os === Ys)
      }
      var Bs;
      return ds
    }
    const rq = function(ss, Ms, qs, Ps, as) {
        const Ys = Ms[qs.offset++],
          bs = Ps.constructor[Symbol.metadata],
          gs = Ys >> 6 << 6,
          vs = Ys % (gs || 255),
          Fs = bs[vs];
        if (void 0 === Fs) return console.warn("@colyseus/schema: field not defined at", {
          index: vs,
          ref: Ps.constructor.name,
          metadata: bs
        }), -1;
        const zs = !0 === Fs.deprecated,
          Xs = zs ? void 0 : Ps[ds](vs),
          os = wq(ss, gs, Ps, vs, Xs, Fs.type, Ms, qs, as);
        zs || (null !== os && void 0 !== os && (Ps[Fs.name] = os), Xs !== os && as?.push({
          ref: Ps,
          refId: ss.currentRefId,
          op: gs,
          field: Fs.name,
          value: os,
          previousValue: Xs
        }))
      },
      jq = function(ss, Ms, qs, Ps, Ys) {
        const bs = Ps[Ds] ?? Ps,
          gs = Ms[qs.offset++];
        if (gs === as.CLEAR) return ss.removeChildRefs(bs, Ys), void bs.clear();
        const vs = ZM.number(Ms, qs),
          Fs = bs[is],
          zs = bs.constructor.COLLECTION_KIND;
        let Xs;
        (gs & as.ADD) === as.ADD ? zs === eq ? (Xs = ZM.string(Ms, qs), bs.setIndex(vs, Xs)) : Xs = vs : Xs = bs.getIndex(vs);
        const os = bs[ds](vs),
          Bs = wq(ss, gs, Ps, vs, os, Fs, Ms, qs, Ys);
        if (null !== ss.resyncVisited && Rq(ss, Ps, gs, Xs, os, Bs, Ys), null !== Bs && void 0 !== Bs) switch (zs) {
          case eq:
            bs.$items.set(Xs, Bs);
            break;
          case hq:
            bs.$setAt(vs, Bs, null !== ss.resyncVisited && gs === as.ADD ? as.REPLACE : gs);
            break;
          case Nq:
          case uq:
          case Vq:
            bs.$items.has(vs) || (bs.$items.set(vs, Bs), "number" === typeof bs.$refId && vs >= bs.$refId && (bs.$refId = vs + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${bs.constructor?.name} \u2014 item at index ${vs} was not stored.`)
        }
        os !== Bs && Ys?.push({
          ref: Ps,
          refId: ss.currentRefId,
          op: gs,
          dynamicIndex: Xs,
          value: Bs,
          previousValue: os
        })
      },
      mq = function(ss, Ms, qs, Ps, Ys) {
        const bs = Ps[Ds] ?? Ps;
        let gs, vs = Ms[qs.offset++];
        if (vs === as.CLEAR) return ss.removeChildRefs(bs, Ys), void bs.clear();
        if (vs === as.REVERSE) return void bs.items.reverse();
        if (vs === as.DELETE_BY_REFID) {
          const vs = ZM.number(Ms, qs),
            Fs = ss.root.refs.get(vs);
          if (void 0 === Fs) return;
          if (ss.root.removeRef(vs), gs = bs.findIndex((ss => ss === Fs)), -1 === gs) return;
          return bs[os](gs), void Ys?.push({
            ref: Ps,
            refId: ss.currentRefId,
            op: as.DELETE,
            dynamicIndex: gs,
            value: void 0,
            previousValue: Fs
          })
        }
        if (vs === as.ADD_BY_REFID) {
          const Ps = ZM.number(Ms, qs),
            as = ss.root.refs.get(Ps);
          as && (gs = bs.findIndex((ss => ss === as))), -1 !== gs && void 0 !== gs || (gs = bs.length)
        } else gs = ZM.number(Ms, qs);
        const Fs = bs[is];
        let zs = gs;
        const Xs = bs.items[gs],
          ds = wq(ss, vs, Ps, gs, Xs, Fs, Ms, qs, Ys);
        null !== ss.resyncVisited && Rq(ss, Ps, vs, gs, Xs, ds, Ys), null !== ds && void 0 !== ds && ds !== Xs && bs.$setAt(gs, ds, null !== ss.resyncVisited && vs === as.ADD ? as.REPLACE : vs), Xs !== ds && Ys?.push({
          ref: Ps,
          refId: ss.currentRefId,
          op: vs,
          dynamicIndex: zs,
          value: ds,
          previousValue: Xs
        })
      };
    class sP extends Error {}

    function MP(ss, Ms, qs, Ps) {
      if (!(ss instanceof Ms)) throw new sP(`a '${Ms.name}' was expected, but '${ss&&ss.constructor.name}' was provided in ${qs.constructor.name}#${Ps}`)
    }
    const qP = (ss, Ms) => {
        const qs = ss.toString(),
          Ps = Ms.toString();
        return qs < Ps ? -1 : qs > Ps ? 1 : 0
      },
      PP = {
        get: (ss, Ms) => "symbol" === typeof Ms || isNaN(Ms) ? Reflect.get(ss, Ms) : ss.items[Ms],
        set: (ss, Ms, qs) => {
          if ("symbol" !== typeof Ms && !isNaN(Ms)) {
            if (void 0 === qs || null === qs) ss.$deleteAt(Ms);
            else {
              let Ps;
              if (qs[Os]) {
                MP(qs, ss[is], ss, Ms);
                const Ys = ss.items[Ms];
                ss.isMovingItems ? (Ps = ss.$wireIndex(Number(Ms)), void 0 !== Ys ? qs[Os].isNew ? ss[Os].indexedOperation(Ps, as.MOVE_AND_ADD) : (ss[Os].getChange(Ps) & as.DELETE) === as.DELETE ? ss[Os].indexedOperation(Ps, as.DELETE_AND_MOVE) : ss[Os].indexedOperation(Ps, as.MOVE) : qs[Os].isNew && ss[Os].indexedOperation(Ps, as.ADD), qs[Os].setParent(ss, ss[Os].root, Ps)) : Ps = ss.$changeAt(Number(Ms), qs), void 0 !== Ys && Ys[Os].root?.remove(Ys[Os])
              } else Ps = ss.$changeAt(Number(Ms), qs);
              ss.items[Ms] = qs, void 0 !== Ps && (ss.tmpItems[Ps] = qs)
            }
            return !0
          }
          return Reflect.set(ss, Ms, qs)
        },
        deleteProperty: (ss, Ms) => ("number" === typeof Ms ? ss.$deleteAt(Ms) : delete ss[Ms], !0),
        has: (ss, Ms) => "symbol" === typeof Ms || isNaN(Number(Ms)) ? Reflect.has(ss, Ms) : Reflect.has(ss.items, Ms)
      };
    class aP {
      [Os];
      [gs];
      [Ds];
      [is];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Fs] = fq;
      static[zs] = mq;
      static COLLECTION_KIND = hq;
      static[Xs](ss, Ms, qs) {
        if (!qs) return !0;
        const Ps = ss[Ds] ?? ss;
        return "string" === typeof Ps[is] || qs.isChangeTreeVisible(Ps.tmpItems[Ms]?.[Os])
      }
      static is(ss) {
        return Array.isArray(ss) || void 0 !== ss.array
      }
      static from(ss) {
        return new aP(...Array.from(ss))
      }
      constructor() {
        this[is] = void 0, this[Ds] = this;
        const ss = new Proxy(this, PP);
        return Object.defineProperty(this, Os, {
          value: new nq(ss, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ss
      }
      static initializeForDecoder() {
        const ss = Object.create(aP.prototype);
        ss.items = [], ss.isMovingItems = !1, ss._needsCompaction = !1, ss[is] = void 0, ss[Ds] = ss;
        const Ms = new Proxy(ss, PP);
        return kq(ss, Ms), Ms
      }
      set length(ss) {
        0 === ss ? this.clear() : ss < this.items.length ? this.splice(ss, this.length - ss) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Os].pause()
      }
      resumeTracking() {
        this[Os].resume()
      }
      untracked(ss) {
        return this[Os].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Os].paused
      }
      push() {
        const ss = this[Ds],
          Ms = ss.items,
          qs = ss.tmpItems,
          Ps = ss[Os],
          Ys = ss[is];
        let bs = qs.length;
        for (let gs = 0, vs = arguments.length; gs < vs; gs++, bs++) {
          const vs = gs < 0 || arguments.length <= gs ? void 0 : arguments[gs];
          if (void 0 === vs || null === vs) return;
          "object" === typeof vs && Ys && MP(vs, Ys, ss, gs), Ps.indexedOperation(bs, as.ADD), Ms.push(vs), qs.push(vs), vs[Os]?.setParent(this, Ps.root, bs)
        }
        return bs
      }
      pop() {
        const ss = this[Ds],
          Ms = ss.tmpItems,
          qs = ss.deletedIndexes;
        let Ps = -1;
        for (let Ys = Ms.length - 1; Ys >= 0; Ys--)
          if (!0 !== qs[Ys]) {
            Ps = Ys;
            break
          } if (Ps < 0) return;
        const as = ss.$isUnsentAdd(Ps);
        return ss[Os].delete(Ps), as ? ss.$cancelAdd(Ps) : qs[Ps] = !0, ss.items.pop()
      }
      at(ss) {
        return ss < 0 && (ss += this.length), this.items[ss]
      }
      $wireIndex(ss) {
        const Ms = this.deletedIndexes;
        if (0 === Ms.length) return ss;
        const qs = this.tmpItems;
        let Ps = 0;
        for (let as = 0; as < qs.length; as++)
          if (!0 !== Ms[as]) {
            if (Ps === ss) return as;
            Ps++
          } return qs.length + (ss - Ps)
      }
      $isUnsentAdd(ss) {
        const Ms = this[Os];
        return 0 === (576 & Ms.flags) && !Ms.paused && "string" !== typeof this[is] && Ms.operationAt(ss) === as.ADD
      }
      $cancelAdd(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const qs = this[Os],
          Ps = this.tmpItems[ss];
        this.tmpItems.splice(ss, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ss, 1), qs.removeAt(ss, 1);
        const as = Ps?.[Os];
        void 0 !== as && void 0 === as.root && as.removeParent(this), Ms && this.$reindexChildren(ss)
      }
      $reindexChildren(ss, Ms) {
        if (!this[Os].hasFilteredFields) return;
        if ("string" === typeof this[is]) return;
        const qs = this.tmpItems,
          Ps = qs.length;
        if (void 0 !== Ms)
          for (; ss < Ps && qs[ss] === Ms[ss];) ss++;
        for (let as = ss; as < Ps; as++) qs[as]?.[Os]?.setParentIndex(this, as)
      }
      $changeAt(ss, Ms) {
        if (void 0 === Ms || null === Ms) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ss] === Ms) return;
        const qs = void 0 !== this.items[ss] ? "object" === typeof Ms ? as.DELETE_AND_ADD : as.REPLACE : as.ADD,
          Ps = this.$wireIndex(ss),
          Ys = this[Os];
        return Ys.change(Ps, qs), Ms[Os]?.setParent(this, Ys.root, Ps), Ps
      }
      $deleteAt(ss, Ms) {
        this[Os].delete(this.$wireIndex(ss), Ms)
      }
      $setAt(ss, Ms, qs) {
        qs === as.ADD && void 0 !== this.items[ss] ? this.items.splice(ss, 0, Ms) : qs === as.DELETE_AND_MOVE ? (this.items.splice(ss, 1), this.items[ss] = Ms) : (ss > this.items.length && (this._needsCompaction = !0), this.items[ss] = Ms)
      }
      clear() {
        const ss = this[Ds];
        if (0 === ss.items.length) return;
        const Ms = ss[Os];
        Ms.forEachChild(((ss, qs) => {
          Ms.root?.remove(ss)
        })), Ms.discard(), Ms.operation(as.CLEAR), ss.items.length = 0, ss.tmpItems.length = 0
      } [Gs]() {
        const ss = this[Ds] ?? this,
          Ms = ss[Os];
        if (Ms.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const qs = ss.items;
        for (let Ps = 0; Ps < qs.length; Ps++) qs[Ps]?.[Gs]?.();
        ss.items.length = 0, ss.tmpItems.length = 0, ss.deletedIndexes.length = 0, Ms.recycle(), ss[gs] = void 0
      }
      concat() {
        return new aP(...this.items.concat(...arguments))
      }
      join(ss) {
        return this.items.join(ss)
      }
      reverse() {
        const ss = this[Ds],
          Ms = ss[Os];
        if (Ms.has() || ss.deletedIndexes.length > 0) {
          const Ms = ss.items.slice().reverse();
          return this.clear(), this.push(...Ms), this
        }
        return Ms.operation(as.REVERSE), ss.items.reverse(), ss.tmpItems.reverse(), ss.$reindexChildren(0), this
      }
      shift() {
        const ss = this[Ds],
          Ms = ss.items;
        if (0 === Ms.length) return;
        const qs = ss[Os],
          Ps = ss.deletedIndexes;
        let Ys = 0;
        for (; !0 === Ps[Ys];) Ys++;
        const bs = ss.$isUnsentAdd(Ys);
        return qs.delete(Ys, as.DELETE), bs ? ss.$cancelAdd(Ys) : Ps[Ys] = !0, Ms.shift()
      }
      slice(ss, Ms) {
        const qs = new aP;
        return qs.push(...this.items.slice(ss, Ms)), qs
      }
      sort() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qP;
        const Ms = this[Ds];
        Ms.isMovingItems = !0;
        const qs = Ms[Os];
        return Ms.items.sort(ss).forEach(((ss, Ms) => qs.change(Ms, as.REPLACE))), Ms.tmpItems.sort(ss), Ms.$reindexChildren(0), Ms.isMovingItems = !1, this
      }
      splice(ss, Ms) {
        const qs = this[Ds],
          Ps = qs[Os],
          Ys = qs.items,
          bs = qs.tmpItems,
          gs = qs.deletedIndexes,
          vs = Ys.length,
          Fs = bs.length;
        for (var zs = arguments.length, Xs = new Array(zs > 2 ? zs - 2 : 0), ds = 2; ds < zs; ds++) Xs[ds - 2] = arguments[ds];
        const os = Xs.length,
          Bs = [];
        for (let as = 0; as < Fs; as++) !0 !== gs[as] && Bs.push(as);
        let is;
        if (vs > ss) {
          void 0 === Ms && (Ms = vs - ss);
          for (let Ys = ss; Ys < ss + Ms; Ys++) {
            const ss = Bs[Ys],
              Ms = qs.$isUnsentAdd(ss);
            Ps.delete(ss, as.DELETE), Ms ? (is ??= []).push(ss) : gs[ss] = !0
          }
        } else Ms = 0;
        if (os > 0) {
          const Ys = Bs[ss] ?? vs,
            Fs = Math.min(os, Ms);
          for (let ss = 0; ss < Fs; ss++) {
            const Ms = Ys + ss;
            let qs;
            const vs = void 0 !== is ? is.indexOf(Ms) : -1; - 1 !== vs ? (is.splice(vs, 1), qs = as.ADD) : qs = gs[Ms] ? as.DELETE_AND_ADD : as.ADD, Ps.indexedOperation(Ms, qs), bs[Ms] = Xs[ss], gs[Ms] = !1, Xs[ss][Os]?.setParent(this, Ps.root, Ms)
          }
          const zs = os - Fs;
          if (zs > 0) {
            const ss = Ys + Fs;
            Ps.insertAt(ss, zs);
            for (let Ms = 0; Ms < zs; Ms++) Xs[Fs + Ms][Os]?.setParent(this, Ps.root, ss + Ms);
            gs.length > 0 && gs.splice(ss, 0, ...new Array(zs).fill(!1)), bs.splice(ss, 0, ...Xs.slice(Fs)), qs.$reindexChildren(ss + zs)
          }
        }
        if (void 0 !== is && is.length > 0) {
          for (let ss = is.length - 1; ss >= 0; ss--) qs.$cancelAdd(is[ss], !1);
          qs.$reindexChildren(is[0])
        }
        return Ps.root?.enqueueChangeTree(Ps), Ys.splice(ss, Ms, ...Xs)
      }
      unshift() {
        const ss = this[Ds],
          Ms = ss[Os];
        Ms.unshift(arguments.length);
        for (let Ps = 0; Ps < arguments.length; Ps++)(Ps < 0 || arguments.length <= Ps ? void 0 : arguments[Ps])?.[Os]?.setParent(this, Ms.root, Ps);
        const qs = ss.deletedIndexes;
        return qs.length > 0 && qs.unshift(...new Array(arguments.length).fill(!1)), ss.tmpItems.unshift(...arguments), ss.$reindexChildren(arguments.length), ss.items.unshift(...arguments)
      }
      indexOf(ss, Ms) {
        return this.items.indexOf(ss, Ms)
      }
      lastIndexOf(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ss, Ms)
      }
      every(ss, Ms) {
        return this.items.every(ss, Ms)
      }
      some(ss, Ms) {
        return this.items.some(ss, Ms)
      }
      forEach(ss, Ms) {
        return this.items.forEach(ss, Ms)
      }
      map(ss, Ms) {
        return this.items.map(ss, Ms)
      }
      filter(ss, Ms) {
        return this.items.filter(ss, Ms)
      }
      reduce(ss, Ms) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ss, Ms) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ss, Ms) {
        return this.items.find(ss, Ms)
      }
      findIndex(ss, Ms) {
        return this.items.findIndex(ss, Ms)
      }
      fill(ss, Ms, qs) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ss, Ms, qs) {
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
        return aP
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
      includes(ss, Ms) {
        return this.items.includes(ss, Ms)
      }
      flatMap(ss, Ms) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ss) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ss, Ms) {
        const qs = this.items.slice();
        return ss < 0 && (ss += this.length), qs[ss] = Ms, new aP(...qs)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ss) {
        return this.items.slice().sort(ss)
      }
      toSpliced(ss, Ms) {
        for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
        const Ys = this.items.slice();
        return Ys.splice.apply(Ys, arguments), Ys
      }
      shuffle() {
        return this.move((ss => {
          let Ms = this.items.length;
          for (; 0 != Ms;) {
            let ss = Math.floor(Math.random() * Ms);
            Ms--, [this[Ms], this[ss]] = [this[ss], this[Ms]]
          }
        }))
      }
      move(ss) {
        return this.isMovingItems = !0, ss(this), this.isMovingItems = !1, this
      } [ds](ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this[Ds] ?? this;
        return Ms || qs.deletedIndexes[ss] ? qs.items[ss] : qs.tmpItems[ss] || qs.items[ss]
      } [os](ss) {
        const Ms = this[Ds] ?? this;
        Ms.items[ss] = void 0, Ms._needsCompaction = !0
      } [ts]() {
        const ss = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ss), this.deletedIndexes.length = 0)
      } [Zs]() {
        const ss = this[Ds] ?? this;
        ss._needsCompaction && (ss._needsCompaction = !1, ss.items = ss.items.filter((ss => void 0 !== ss)))
      } [Bs](ss, Ms, qs) {
        const Ps = this[Ds] ?? this,
          as = Ps.items;
        let Ys = !1;
        for (let bs = 0; bs < as.length; bs++) {
          const gs = as[bs];
          ss.has(bs) ? qs(gs) : (Ys = !0, Ms(gs, bs), Ps[os](bs))
        }
        Ys && Ps[Zs]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ss => "function" === typeof ss.toJSON ? ss.toJSON() : ss))
      }
      clone(ss) {
        let Ms;
        return ss ? (Ms = new aP, Ms.push(...this.items)) : Ms = new aP(...this.map((ss => ss[Os] ? ss.clone() : ss))), Ms
      }
    }
    WM("array", {
      constructor: aP
    });
    class YP {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ss) {
        const Ms = this.indexByKey[ss];
        return void 0 === Ms ? void 0 : Ms
      }
      assign(ss) {
        const Ms = this.nextIndex++;
        return this.indexByKey[ss] = Ms, this.keyByIndex.set(Ms, ss), Ms
      }
      snapshot(ss, Ms) {
        (this.snapshots ??= new Map).set(ss, Ms)
      }
      forgetSnapshot(ss) {
        this.snapshots?.delete(ss)
      }
      snapshotAt(ss) {
        return this.snapshots?.get(ss)
      }
      setIndex(ss, Ms) {
        this.keyByIndex.set(ss, Ms), this.indexByKey[Ms] = ss
      }
      keyOf(ss) {
        return this.keyByIndex.get(ss)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ss] of this.snapshots) {
            const Ms = this.keyByIndex.get(ss);
            void 0 !== Ms && (delete this.indexByKey[Ms], this.keyByIndex.delete(ss))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class bP {
      [Os];
      [gs];
      childType;
      [is];
      $items = new Map;
      journal = new YP;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= SM()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= SM()).priority = ss
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Fs] = Tq;
      static[zs] = jq;
      static COLLECTION_KIND = eq;
      static[Xs](ss, Ms, qs) {
        if (!qs || "string" === typeof ss[is]) return !0;
        const Ps = ss[ds](Ms) ?? ss.journal.snapshotAt(Ms);
        return qs.isChangeTreeVisible(Ps[Os])
      }
      static is(ss) {
        return void 0 !== ss.map
      }
      constructor(ss) {
        if (Object.defineProperty(this, Os, {
            value: new nq(this),
            enumerable: !1,
            writable: !0
          }), this[is] = void 0, ss)
          if (ss instanceof Map || ss instanceof bP) ss.forEach(((ss, Ms) => this.set(Ms, ss)));
          else
            for (const Ms in ss) this.set(Ms, ss[Ms])
      }
      static initializeForDecoder() {
        const ss = Object.create(bP.prototype);
        return ss.$items = new Map, ss.journal = new YP, ss[is] = void 0, kq(ss), ss
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return bP
      }
      set(ss, Ms) {
        if (void 0 === Ms || null === Ms) throw new Error(`MapSchema#set('${ss}', ${Ms}): trying to set ${Ms} value on '${ss}'.`);
        "object" === typeof Ms && this[is] && MP(Ms, this[is], this, ss), ss = ss.toString();
        const qs = this[Os],
          Ps = void 0 !== Ms[Os],
          Ys = this.journal;
        let bs, gs = Ys.indexOf(ss);
        if (void 0 !== gs) {
          bs = as.REPLACE;
          const qs = this.$items.get(ss);
          if (qs === Ms) return;
          Ps && (bs = as.DELETE_AND_ADD, void 0 !== qs && qs[Os].root?.remove(qs[Os])), void 0 !== Ys.snapshotAt(gs) && Ys.forgetSnapshot(gs)
        } else gs = Ys.assign(ss), bs = as.ADD;
        return this.$items.set(ss, Ms), bs === as.ADD && qs.isStreamCollection ? void 0 !== qs.root && HM(this, qs.root, gs) : qs.change(gs, bs), Ps && Ms[Os].setParent(this, qs.root, gs), this
      }
      get(ss) {
        return this.$items.get(ss)
      }
      getOrInsert(ss, Ms) {
        return this.$items.has(ss) ? this.$items.get(ss) : (this.set(ss, Ms), Ms)
      }
      getOrInsertComputed(ss, Ms) {
        if (this.$items.has(ss)) return this.$items.get(ss);
        const qs = Ms(ss);
        return this.set(ss, qs), qs
      }
      delete(ss) {
        if (!this.$items.has(ss)) return !1;
        const Ms = this.journal.indexOf(ss),
          qs = this.$items.get(ss),
          Ps = this[Os];
        if (Ps.isStreamCollection) {
          const as = Ps.root;
          let Ys = !1;
          return void 0 !== as && (Ys = KM(this, as, this[gs], Ms)), void 0 !== qs?.[Os] && as?.remove(qs[Os]), this.$items.delete(ss), Ys || this.journal.snapshot(Ms, qs), !0
        }
        return this.journal.snapshot(Ms, qs), Ps.delete(Ms), this.$items.delete(ss)
      }
      clear() {
        const ss = this[Os];
        ss.discard(), ss.forEachChild(((Ms, qs) => {
          ss.root?.remove(Ms)
        })), this.journal.reset(), this.$items.clear(), ss.operation(as.CLEAR)
      } [Gs]() {
        const ss = this[Os];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Gs]?.())), this.$items.clear(), this.journal.reset(), ss.recycle(), this[gs] = void 0
      }
      has(ss) {
        return this.$items.has(ss)
      }
      forEach(ss) {
        this.$items.forEach(ss)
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
        this[Os].pause()
      }
      resumeTracking() {
        this[Os].resume()
      }
      untracked(ss) {
        return this[Os].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Os].paused
      }
      setIndex(ss, Ms) {
        this.journal.setIndex(ss, Ms)
      }
      getIndex(ss) {
        return this.journal.keyOf(ss)
      } [ds](ss) {
        const Ms = this.journal.keyOf(ss);
        return void 0 !== Ms ? this.$items.get(Ms) : void 0
      } [os](ss) {
        const Ms = this.journal.keyOf(ss);
        void 0 !== Ms && (this.$items.delete(Ms), this.journal.keyByIndex.delete(ss))
      } [Bs](ss, Ms, qs) {
        let Ps = null;
        if (this.$items.forEach(((as, Ys) => {
            ss.has(Ys) ? qs(as) : ((Ps ??= new Set).add(Ys), Ms(as, Ys))
          })), null !== Ps) {
          Ps.forEach((ss => {
            this.$items.delete(ss), delete this.journal.indexByKey[ss]
          }));
          const ss = [];
          this.journal.keyByIndex.forEach(((Ms, qs) => {
            Ps.has(Ms) && ss.push(qs)
          }));
          for (let Ms = 0; Ms < ss.length; Ms++) this.journal.keyByIndex.delete(ss[Ms])
        }
      } [ts]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ss) {
        xM(this, ss)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ss => {
          let [Ms, qs] = ss;
          return [Ms, "function" === typeof qs.toJSON ? qs.toJSON() : qs]
        })))
      }
      clone(ss) {
        let Ms;
        return ss ? Ms = Object.assign(new bP, this) : (Ms = new bP, this.forEach(((ss, qs) => {
          ss[Os] ? Ms.set(qs, ss.clone()) : Ms.set(qs, ss)
        }))), Ms
      }
    }
    WM("map", {
      constructor: bP
    });
    class gP {
      [Os];
      [gs];
      [is];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= SM()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= SM()).priority = ss
      }
      static[Fs] = lq;
      static[zs] = jq;
      static COLLECTION_KIND = uq;
      static[Xs](ss, Ms, qs) {
        return !qs || "string" === typeof ss[is] || qs.isChangeTreeVisible((ss[ds](Ms) ?? ss.deletedItems[Ms])[Os])
      }
      static is(ss) {
        return void 0 !== ss.collection
      }
      constructor(ss) {
        Object.defineProperty(this, Os, {
          value: new nq(this),
          enumerable: !1,
          writable: !0
        }), this[is] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(gP.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[is] = void 0, kq(ss), ss
      }
      add(ss) {
        const Ms = this.$refId++,
          qs = this[Os];
        return this.$items.set(Ms, ss), qs.isStreamCollection ? void 0 !== qs.root && HM(this, qs.root, Ms) : qs.change(Ms), void 0 !== ss[Os] && ss[Os].setParent(this, qs.root, Ms), Ms
      }
      at(ss) {
        const Ms = Array.from(this.$items.keys())[ss];
        return this.$items.get(Ms)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const Ms = this.$items.entries();
        let qs, Ps;
        for (;
          (Ps = Ms.next()) && !Ps.done;)
          if (ss === Ps.value[1]) {
            qs = Ps.value[0];
            break
          } if (void 0 === qs) return !1;
        const as = this[Os];
        if (as.isStreamCollection) {
          const ss = as.root,
            Ms = this.$items.get(qs);
          return void 0 !== ss && KM(this, ss, this[gs], qs), void 0 !== Ms?.[Os] && ss?.remove(Ms[Os]), this.deletedItems[qs] = Ms, this.$items.delete(qs)
        }
        return this.deletedItems[qs] = as.delete(qs), this.$items.delete(qs)
      }
      clear() {
        const ss = this[Os];
        ss.discard(), ss.forEachChild(((Ms, qs) => {
          ss.root?.remove(Ms)
        })), this.$items.clear(), ss.operation(as.CLEAR)
      } [Gs]() {
        const ss = this[Os];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Gs]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[gs] = void 0
      }
      has(ss) {
        return Array.from(this.$items.values()).some((Ms => Ms === ss))
      }
      forEach(ss) {
        this.$items.forEach(((Ms, qs, Ps) => ss(Ms, qs, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Os].pause()
      }
      resumeTracking() {
        this[Os].resume()
      }
      untracked(ss) {
        return this[Os].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Os].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, Ms) {}
      getIndex(ss) {
        return ss
      } [ds](ss) {
        return this.$items.get(ss)
      } [os](ss) {
        this.$items.delete(ss)
      } [Bs](ss, Ms, qs) {
        let Ps = null;
        if (this.$items.forEach(((as, Ys) => {
            ss.has(Ys) ? qs(as) : ((Ps ??= []).push(Ys), Ms(as, Ys))
          })), null !== Ps)
          for (let as = 0; as < Ps.length; as++) this[os](Ps[as])
      } [ts]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        xM(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((Ms, qs) => {
          ss.push("function" === typeof Ms.toJSON ? Ms.toJSON() : Ms)
        })), ss
      }
      clone(ss) {
        let Ms;
        return ss ? Ms = Object.assign(new gP, this) : (Ms = new gP, this.forEach((ss => {
          ss[Os] ? Ms.add(ss.clone()) : Ms.add(ss)
        }))), Ms
      }
    }
    WM("collection", {
      constructor: gP
    });
    class vP {
      [Os];
      [gs];
      [is];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= SM()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= SM()).priority = ss
      }
      static[Fs] = lq;
      static[zs] = jq;
      static COLLECTION_KIND = Nq;
      static[Xs](ss, Ms, qs) {
        return !qs || "string" === typeof ss[is] || qs.isVisible((ss[ds](Ms) ?? ss.deletedItems[Ms])[Os])
      }
      static is(ss) {
        return void 0 !== ss.set
      }
      constructor(ss) {
        Object.defineProperty(this, Os, {
          value: new nq(this),
          enumerable: !1,
          writable: !0
        }), this[is] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(vP.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[is] = void 0, kq(ss), ss
      }
      add(ss) {
        if (this.has(ss)) return !1;
        const Ms = this.$refId++,
          qs = this[Os];
        return this.$items.set(Ms, ss), qs.isStreamCollection ? void 0 !== qs.root && HM(this, qs.root, Ms) : qs.change(Ms, as.ADD), void 0 !== ss[Os] && ss[Os].setParent(this, qs.root, Ms), Ms
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const Ms = this.$items.entries();
        let qs, Ps;
        for (;
          (Ps = Ms.next()) && !Ps.done;)
          if (ss === Ps.value[1]) {
            qs = Ps.value[0];
            break
          } if (void 0 === qs) return !1;
        const as = this[Os];
        if (as.isStreamCollection) {
          const ss = as.root,
            Ms = this.$items.get(qs);
          return void 0 !== ss && KM(this, ss, this[gs], qs), void 0 !== Ms?.[Os] && ss?.remove(Ms[Os]), this.deletedItems[qs] = Ms, this.$items.delete(qs)
        }
        return this.deletedItems[qs] = as.delete(qs), this.$items.delete(qs)
      }
      clear() {
        const ss = this[Os];
        ss.discard(), this.$items.clear(), ss.operation(as.CLEAR)
      } [Gs]() {
        const ss = this[Os];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Gs]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[gs] = void 0
      }
      has(ss) {
        const Ms = this.$items.values();
        let qs, Ps = !1;
        for (;
          (qs = Ms.next()) && !qs.done;)
          if (ss === qs.value) {
            Ps = !0;
            break
          } return Ps
      }
      forEach(ss) {
        this.$items.forEach(((Ms, qs, Ps) => ss(Ms, qs, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Os].pause()
      }
      resumeTracking() {
        this[Os].resume()
      }
      untracked(ss) {
        return this[Os].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Os].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, Ms) {}
      getIndex(ss) {
        return ss
      } [ds](ss) {
        return this.$items.get(ss)
      } [os](ss) {
        this.$items.delete(ss)
      } [Bs](ss, Ms, qs) {
        let Ps = null;
        if (this.$items.forEach(((as, Ys) => {
            ss.has(Ys) ? qs(as) : ((Ps ??= []).push(Ys), Ms(as, Ys))
          })), null !== Ps)
          for (let as = 0; as < Ps.length; as++) this[os](Ps[as])
      } [ts]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        xM(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((Ms, qs) => {
          ss.push("function" === typeof Ms.toJSON ? Ms.toJSON() : Ms)
        })), ss
      }
      clone(ss) {
        let Ms;
        return ss ? Ms = Object.assign(new vP, this) : (Ms = new vP, this.forEach((ss => {
          ss[Os] ? Ms.add(ss.clone()) : Ms.add(ss)
        }))), Ms
      }
    }
    WM("set", {
      constructor: vP
    });
    class FP {
      [Os];
      [gs];
      [is];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= SM()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= SM()).priority = ss
      }
      static $isStream = !0;
      static[Fs] = lq;
      static[zs] = jq;
      static COLLECTION_KIND = Vq;
      static[Xs](ss, Ms, qs) {
        if (!qs) return !0;
        const Ps = ss[ds](Ms);
        return void 0 !== Ps && qs.isVisible(Ps[Os])
      }
      static is(ss) {
        return ss && void 0 !== ss.stream
      }
      constructor() {
        Object.defineProperty(this, Os, {
          value: new nq(this),
          enumerable: !1,
          writable: !0
        }), this[is] = void 0
      }
      static initializeForDecoder() {
        const ss = Object.create(FP.prototype);
        return ss.$items = new Map, ss.$nextPosition = 0, ss._itemIndex = new Map, ss[is] = void 0, kq(ss), ss
      }
      add(ss) {
        if (this._itemIndex.has(ss)) return -1;
        const Ms = this.$nextPosition++;
        this.$items.set(Ms, ss), this._itemIndex.set(ss, Ms);
        const qs = this[Os].root;
        return void 0 !== ss[Os] && ss[Os].setParent(this, qs, Ms), void 0 !== qs && HM(this, qs, Ms), Ms
      }
      remove(ss) {
        const Ms = this._itemIndex.get(ss);
        if (void 0 === Ms) return !1;
        this._itemIndex.delete(ss), this.$items.delete(Ms);
        const qs = this[Os].root;
        return void 0 !== qs && (KM(this, qs, this[gs], Ms), void 0 !== ss[Os] && qs.remove(ss[Os])), !0
      }
      has(ss) {
        return this._itemIndex.has(ss)
      }
      clear() {
        const ss = this[Os].root;
        if (void 0 !== ss) {
          ! function(ss, Ms, qs) {
            const Ps = ss._stream;
            if (void 0 !== Ps) {
              Ps.broadcastPending.clear();
              for (const ss of Ps.sentBroadcast) Ps.broadcastDeletes.add(ss);
              Ps.sentBroadcast.clear(), Ms.forEachActiveView((ss => {
                Ps.pendingByView.get(ss.id)?.clear();
                const Ms = Ps.sentByView.get(ss.id);
                if (void 0 !== Ms && Ms.size > 0) {
                  let Ps = ss.changes.get(qs);
                  void 0 === Ps && (Ps = new Map, ss.changes.set(qs, Ps));
                  for (const ss of Ms) Ps.set(ss, as.DELETE);
                  Ms.clear()
                }
              }))
            }
          }(this, ss, this[gs]);
          for (const Ms of this.$items.values()) void 0 !== Ms[Os] && ss.remove(Ms[Os])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ss) {
        for (const [Ms, qs] of this.$items) ss(qs, Ms, this)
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
      setIndex(ss, Ms) {}
      getIndex(ss) {
        return ss
      } [ds](ss) {
        return this.$items.get(ss)
      } [os](ss) {
        const Ms = this.$items.get(ss);
        void 0 !== Ms && (this._itemIndex.delete(Ms), this.$items.delete(ss))
      } [Bs]() {} [ts]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach((Ms => {
          ss.push("function" === typeof Ms?.toJSON ? Ms.toJSON() : Ms)
        })), ss
      }
      clone(ss) {
        if (ss) {
          return Object.assign(new FP, this)
        }
        const Ms = new FP;
        return Ms.maxPerTick = this.maxPerTick, this.forEach((ss => {
          Ms.add("function" === typeof ss?.clone ? ss.clone() : ss)
        })), Ms
      }
      _dropView(ss) {
        xM(this, ss)
      }
      _unregister() {}
    }
    WM("stream", {
      constructor: FP
    });
    class zP {
      [Qs] = !0;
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
      constructor(ss) {
        this._type = ss
      }
      default (ss) {
        return this._default = ss, this._hasDefault = !0, this
      }
      view(ss) {
        return this._view = ss ?? -1, this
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
        const ss = this._type;
        if (ss && "object" === typeof ss && void 0 !== ss.array) throw new Error(cM);
        return this._stream = !0, this
      }
      priority(ss) {
        return this._streamPriority = ss, this
      }
      deprecated() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ss, this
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

    function XP(ss) {
      return null != ss && !0 === ss[Qs]
    }

    function dP(ss) {
      return () => new zP(ss)
    }

    function oP(ss) {
      if (XP(ss)) {
        const Ms = ss._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Ms?`use the type name instead: t.array("${Ms}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ss
    }

    function BP(ss) {
      return new zP({
        quantized: TM(ss)
      })
    }
    const OP = Object.freeze({
        string: dP("string"),
        number: dP("number"),
        boolean: dP("boolean"),
        int8: dP("int8"),
        uint8: dP("uint8"),
        int16: dP("int16"),
        uint16: dP("uint16"),
        int32: dP("int32"),
        uint32: dP("uint32"),
        int64: dP("int64"),
        uint64: dP("uint64"),
        float32: dP("float32"),
        float64: dP("float64"),
        bigint64: dP("bigint64"),
        biguint64: dP("biguint64"),
        ref: ss => new zP(ss),
        array: ss => new zP({
          array: oP(ss)
        }),
        map: ss => new zP({
          map: oP(ss)
        }),
        set: ss => new zP({
          set: oP(ss)
        }),
        collection: ss => new zP({
          collection: oP(ss)
        }),
        stream: ss => {
          const Ms = new zP({
            stream: oP(ss)
          });
          return Ms._stream = !0, Ms
        },
        quantized: BP,
        angle: ss => BP({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ss?.bits ?? 16
        })
      }),
      JP = -1;

    function iP(ss) {
      return yM.register(ss), ss
    }

    function DP() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JP;
      return function(Ms, qs) {
        const Ps = wM.initialize(Ms.constructor);
        wM.setTag(Ps, qs, ss)
      }
    }

    function tP(ss, Ms) {
      const qs = wM.initialize(ss.constructor);
      wM.setUnreliable(qs, Ms)
    }

    function GP(ss, Ms) {
      const qs = wM.initialize(ss.constructor);
      wM.setPatchOnly(qs, Ms)
    }

    function ZP(ss, Ms) {
      const qs = wM.initialize(ss.constructor);
      wM.setFullStateOnly(qs, Ms)
    }

    function UP(ss, Ms) {
      return function(qs, Ps) {
        const as = qs.constructor;
        if (!ss) throw new Error(`${as.name}: @type() reference provided for "${Ps}" is undefined. Make sure you don't have any circular dependencies.`);
        ss = eM(ss, `${as.name}.${Ps}`), yM.register(as);
        const Ys = Object.getPrototypeOf(as)[Symbol.metadata],
          bs = wM.initialize(as);
        let gs = bs[Ps];
        if (void 0 !== bs[gs]) {
          if (bs[gs].deprecated) return;
          if (void 0 !== bs[gs].type) {
            const ss = new Error(`@colyseus/schema: Duplicate '${Ps}' definition on '${as.name}'.\nCheck @type() annotation`);
            throw new Error(`${ss.message} ${ss.stack.split("\n")[4].trim()}`)
          }
        } else gs = bs[Ss] ?? (Ys && Ys[Ss]) ?? -1, gs++;
        if (Ms && Ms.manual) wM.addField(bs, gs, Ps, ss, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Ms,
            childType: qs
          } = CM(ss);
          wM.addField(bs, gs, Ps, ss, WP(Ps, gs, qs, Ms))
        }
        bs[Ws][Ps] && Object.defineProperty(qs, Ps, bs[Ws][Ps]), ("string" === typeof ss || lM(ss)) && (bs[cs] || Object.defineProperty(bs, cs, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), bs[cs][gs] = "string" === typeof ss ? PM[ss] : RM(ss.quantized))
      }
    }
    const QP = {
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

    function WP(ss, Ms, qs, Ps) {
      let Ys;
      return Ys = Ps ? function(ss, Ms, qs, Ps) {
        const Ys = Ps.constructor === aP,
          bs = Ps.constructor === bP;
        return function(ss) {
          const Ps = this[Us],
            gs = Ps[Ms];
          if (ss !== gs) {
            if (void 0 !== ss && null !== ss) {
              if (!Ys || ss instanceof aP)
                if (!bs || ss instanceof bP) ss[is] = qs;
                else {
                  const Ms = new bP;
                  if (Ms[is] = qs, ss instanceof Map) ss.forEach(((ss, qs) => Ms.set(qs, ss)));
                  else
                    for (const qs in ss) Ms.set(qs, ss[qs]);
                  ss = Ms
                }
              else {
                const Ms = new aP;
                Ms[is] = qs, Ms.push(...ss), ss = Ms
              }
              const Ps = this[Os],
                Fs = this.constructor;
              void 0 !== gs && null !== gs && gs[Os] ? (Ps.root?.remove(gs[Os]), Fs[vs](Ps, Ms, as.DELETE_AND_ADD)) : Fs[vs](Ps, Ms, as.ADD), ss[Os]?.setParent(this, Ps.root, Ms)
            } else void 0 !== gs && null !== gs && this[Os].delete(Ms);
            Ps[Ms] = ss
          }
        }
      }(0, Ms, qs, Ps) : "string" === typeof qs ? function(ss, Ms, qs) {
        const Ps = QP[qs],
          Ys = "string" === qs,
          bs = "boolean" === qs;
        return function(qs) {
          const gs = this[Us],
            Fs = gs[Ms];
          if (qs !== Fs) {
            if (void 0 !== qs && null !== qs) {
              if (!bs && void 0 !== Ps && typeof qs !== Ps && (!Ys || null !== qs)) {
                const Ms = qs && qs.constructor ? ` (${qs.constructor.name})` : "";
                throw new sP(`a '${Ps}' was expected, but '${JSON.stringify(qs)}'${Ms} was provided in ${this.constructor.name}#${ss}`)
              }
              this.constructor[vs](this[Os], Ms, as.ADD)
            } else void 0 !== Fs && null !== Fs && this[Os].delete(Ms);
            gs[Ms] = qs
          }
        }
      }(ss, Ms, qs) : lM(qs) ? function(ss, Ms, qs) {
        return function(Ps) {
          const Ys = this[Us],
            bs = Ys[Ms];
          if (void 0 !== Ps && null !== Ps) {
            if ("number" !== typeof Ps) throw new sP(`a 'number' was expected, but '${JSON.stringify(Ps)}' was provided in ${this.constructor.name}#${ss}`);
            if ((Ps = fM(qs, AM(qs, Ps))) === bs) return;
            this.constructor[vs](this[Os], Ms, as.ADD)
          } else {
            if (Ps === bs) return;
            void 0 !== bs && null !== bs && this[Os].delete(Ms)
          }
          Ys[Ms] = Ps
        }
      }(ss, Ms, qs.quantized) : function(ss, Ms, qs) {
        return function(Ps) {
          const Ys = this[Us],
            bs = Ys[Ms];
          if (Ps !== bs) {
            if (void 0 !== Ps && null !== Ps) {
              MP(Ps, qs, this, ss);
              const Ys = this[Os],
                gs = this.constructor;
              void 0 !== bs && null !== bs && bs[Os] ? (Ys.root?.remove(bs[Os]), gs[vs](Ys, Ms, as.DELETE_AND_ADD)) : gs[vs](Ys, Ms, as.ADD), Ps[Os]?.setParent(this, Ys.root, Ms)
            } else void 0 !== bs && null !== bs && this[Os].delete(Ms);
            Ys[Ms] = Ps
          }
        }
      }(ss, Ms, qs), {
        get: function() {
          return this[Us][Ms]
        },
        set: Ys,
        enumerable: !0,
        configurable: !0
      }
    }

    function EP() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Ms, qs) {
        const Ps = wM.initialize(Ms.constructor);
        wM.setDeprecated(Ps, qs), ss && (Ps[Ws] ??= {}, Ps[Ws][qs] = {
          get: function() {
            throw new Error(`${qs} is deprecated.`)
          },
          set: function(ss) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Ms, qs, Ps[Ws][qs]))
      }
    }
    let cP = !1;

    function SP(ss, Ms, qs) {
      cP || (cP = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Ps in Ms) UP(Ms[Ps], qs)(ss.prototype, Ps);
      return ss
    }

    function pP(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KP;
      if (null == ss || "object" !== typeof ss) throw new Error(`schema(): first argument must be a fields object (got ${typeof ss}).`);
      const Ps = {},
        as = {},
        Ys = {},
        bs = {},
        gs = (ss, Ms) => {
          if (Ms.hasDefault)((ss, Ms) => {
            "function" === typeof Ms ? bs[ss] = Ms : Ms && "function" === typeof Ms.clone ? bs[ss] = () => Ms.clone() : Ys[ss] = Ms
          })(ss, Ms.default);
          else if (!Ms.optional) {
            const qs = function(ss) {
              if (ss && "object" === typeof ss) {
                if (void 0 !== ss.array) return () => new aP;
                if (void 0 !== ss.map) return () => new bP;
                if (void 0 !== ss.set) return () => new vP;
                if (void 0 !== ss.collection) return () => new gP;
                if (void 0 !== ss.stream) return () => new FP
              } else if ("function" === typeof ss && KP.is(ss) && (!ss.prototype.initialize || 0 === ss.prototype.initialize.length)) return () => new ss
            }(Ms.type);
            qs && (bs[ss] = qs)
          }
        },
        vs = {},
        Fs = [],
        zs = [],
        Xs = {},
        ds = [],
        os = [],
        Bs = {},
        Os = [];
      for (const Us in ss) {
        const qs = ss[Us],
          Ys = `schema(${Ms?`'${Ms}'`:""}): field '${Us}'`;
        if (XP(qs)) {
          const ss = qs.toDefinition();
          if (ss.noSync) {
            if (void 0 !== ss.view || ss.unreliable || ss.patchOnly || ss.fullStateOnly || ss.stream) throw new Error(`${Ys} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            gs(Us, ss);
            continue
          }
          if (ss.patchOnly && ss.fullStateOnly) throw new Error(`${Ys} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Ms = eM(ss.type, Ys);
          if ("function" === typeof Ms && !KP.is(Ms)) throw new Error(`${Ys} is a synced ref to non-Schema class '${Ms.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Ps[Us] = Ms, void 0 !== ss.view && (vs[Us] = ss.view), ss.unreliable && Fs.push(Us), ss.patchOnly && zs.push(Us), ss.deprecated && (Xs[Us] = ss.deprecatedThrows), ss.fullStateOnly && ds.push(Us), ss.stream && os.push(Us), void 0 !== ss.streamPriority && (Bs[Us] = ss.streamPriority), ss.optional && Os.push(Us), gs(Us, ss)
        } else {
          if ("function" !== typeof qs) throw new Error(`${Ys} must be a t.* builder, Schema subclass, or method (got ${typeof qs}).`);
          KP.is(qs) ? (Ps[Us] = qs, qs.prototype.initialize && 0 !== qs.prototype.initialize.length || (bs[Us] = () => new qs)) : as[Us] = qs
        }
      }
      const is = ss => {
          for (const Ms in Ys) ss[Ms] = Ys[Ms];
          for (const Ms in bs) ss[Ms] = bs[Ms]()
        },
        Ds = () => {
          const ss = {};
          return is(ss), ss
        },
        ts = "function" === typeof as.initialize,
        Gs = as.initialize ?? qs._initialize,
        Zs = class extends qs {
          constructor() {
            for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
            const as = Ms[0];
            void 0 === as ? (super(), is(this)) : super(Object.assign(Ds(), ts ? (ss => {
              const Ms = Object.keys(Ps),
                qs = {};
              for (const Ps in ss) Ms.includes(Ps) || (qs[Ps] = ss[Ps]);
              return qs
            })(as) : as)), Gs && new.target === Zs && Gs.apply(this, Ms)
          }
        };
      Ms && Object.defineProperty(Zs, "name", {
        value: Ms
      }), wM.setFields(Zs, Ps), Zs._getDefaultValues = Ds, Zs._initialize = Gs, Object.assign(Zs.prototype, as);
      for (const Us in vs) DP(vs[Us])(Zs.prototype, Us);
      for (const Us of Fs) tP(Zs.prototype, Us);
      for (const Us of zs) GP(Zs.prototype, Us);
      for (const Us in Xs) EP(Xs[Us])(Zs.prototype, Us);
      if (ds.length > 0 || os.length > 0) {
        const ss = Zs[Symbol.metadata];
        for (const Ms of ds) wM.setFullStateOnly(ss, Ms);
        for (const Ms of os) wM.setStream(ss, Ms);
        for (const Ms in Bs) wM.setStreamPriority(ss, Ms, Bs[Ms])
      }
      if (Os.length > 0) {
        const ss = Zs[Symbol.metadata];
        for (const Ms of Os) ss[ss[Ms]].optional = !0
      }
      return Zs.extend = (ss, Ms) => pP(ss, Ms, Zs), Zs
    }

    function HP(ss) {
      const Ms = ss[Os].root,
        qs = {
          ops: {},
          refs: []
        };
      let Ps = Ms.changes.next;
      for (; Ps;) {
        const ss = Ps.changeTree;
        void 0 !== ss ? (qs.refs.push(`refId#${ss.ref[gs]}`), ss.forEach(((ss, Ms) => {
          if (ss < 0 || !Ms) return;
          const Ps = as[Ms];
          qs.ops[Ps] || (qs.ops[Ps] = 0), qs.ops[Ps]++
        })), Ps = Ps.next) : Ps = Ps.next
      }
      return qs
    }
    class KP {
      static[Fs] = Lq;
      static[zs] = rq;
      [gs];
      [Us];
      static initialize(ss) {
        Object.defineProperty(ss, Os, {
          value: new nq(ss),
          enumerable: !1,
          writable: !0
        }), ss[Us] = []
      }
      static initializeForDecoder() {
        const ss = Object.create(this.prototype);
        return kq(ss), ss[Us] = [], ss
      }
      static reset(ss) {
        const Ms = ss?.[Os];
        if (void 0 === Ms || "function" !== typeof Ms.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Ms.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ss.constructor.name}) with multiple parents.`);
        ss[Gs]()
      } [Gs]() {
        const ss = this.constructor[Symbol.metadata],
          Ms = ss?.[ps] ?? [],
          qs = this[Us];
        for (let Ps = 0; Ps < Ms.length; Ps++) {
          const ss = qs[Ms[Ps]];
          ss?.[Gs]?.()
        }
        this[Os].recycle(), this[gs] = void 0
      }
      static is(ss) {
        const Ms = ss[Symbol.metadata];
        return "object" === typeof Ms && null !== Ms
      }
      static isSchema(ss) {
        return "function" === typeof ss?.assign
      }
      static[vs](ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as.ADD;
        ss.change(Ms, qs)
      }
      static[Xs](ss, Ms, qs) {
        const Ps = ss.constructor[Symbol.metadata],
          as = Ps[Ms]?.tag;
        return void 0 === qs ? void 0 === as : void 0 === as || (as === JP ? qs.isChangeTreeVisible(ss[Os]) : qs.hasTagOnTree(ss[Os], as))
      }
      constructor(ss) {
        KP.initialize(this), ss && KP.assignProps(this, ss)
      }
      assign(ss) {
        return KP.assignProps(this, ss), this
      }
      static assignProps(ss, Ms) {
        const qs = ss.constructor[Symbol.metadata];
        if (qs && void 0 !== qs[Ss])
          for (let as = 0; as <= qs[Ss]; as++) {
            const Ps = qs[as];
            if (!Ps) continue;
            const Ys = Ms[Ps.name];
            void 0 !== Ys && (ss[Ps.name] = Ys)
          }
        const Ps = Object.keys(Ms);
        for (let as = 0; as < Ps.length; as++) {
          const Ys = Ps[as];
          qs && void 0 !== qs[Ys] || (ss[Ys] = Ms[Ys])
        }
      }
      restore(ss) {
        const Ms = this.constructor[Symbol.metadata];
        for (const qs in Ms) {
          const Ps = Ms[qs],
            as = Ps.name,
            Ys = Ps.type,
            bs = ss[as];
          if (void 0 !== bs && null !== bs)
            if ("string" === typeof Ys) this[as] = bs;
            else if (KP.is(Ys)) {
            const ss = new Ys;
            ss.restore(bs), this[as] = ss
          } else if ("object" === typeof Ys) {
            const ss = Object.keys(Ys)[0],
              Ms = Ys[ss];
            if ("map" === ss) {
              const ss = this[as];
              for (const qs in bs)
                if (KP.is(Ms)) {
                  const Ps = new Ms;
                  Ps.restore(bs[qs]), ss.set(qs, Ps)
                } else ss.set(qs, bs[qs])
            } else if ("array" === ss) {
              const ss = this[as];
              for (let qs = 0; qs < bs.length; qs++)
                if (KP.is(Ms)) {
                  const Ps = new Ms;
                  Ps.restore(bs[qs]), ss.push(Ps)
                } else ss.push(bs[qs])
            }
          }
        }
        return this
      }
      setDirty(ss, Ms) {
        const qs = this.constructor[Symbol.metadata];
        this[Os].change(qs[qs[ss]].index, Ms)
      }
      pauseTracking() {
        this[Os].pause()
      }
      resumeTracking() {
        this[Os].resume()
      }
      untracked(ss) {
        return this[Os].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Os].paused
      }
      clone() {
        const ss = Object.create(this.constructor.prototype);
        KP.initialize(ss);
        const Ms = this.constructor[Symbol.metadata];
        for (const qs in Ms) {
          const Ps = Ms[qs].name;
          "object" === typeof this[Ps] && "function" === typeof this[Ps]?.clone ? ss[Ps] = this[Ps].clone() : ss[Ps] = this[Ps]
        }
        return ss
      }
      toJSON() {
        const ss = {},
          Ms = this.constructor[Symbol.metadata];
        for (const qs in Ms) {
          const Ps = Ms[qs],
            as = Ps.name;
          Ps.deprecated || null === this[as] || "undefined" === typeof this[as] || (ss[as] = "function" === typeof this[as].toJSON ? this[as].toJSON() : this[as])
        }
        return ss
      }
      discardAllChanges() {
        this[Os].discardAll()
      } [ds](ss) {
        return this[this.constructor[Symbol.metadata][ss].name]
      } [os](ss) {
        this[this.constructor[Symbol.metadata][ss].name] = void 0
      }
      static debugRefIds(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Ys = Ms ? ` - ${JSON.stringify(ss.toJSON())}` : "",
          bs = ss[Os],
          vs = ss[gs],
          Fs = Ps ? Ps.root.refCount[vs] : bs.refCount,
          zs = Fs > 1 ? ` [\xd7${Fs}]` : "";
        let Xs = `${function(ss){return new Array(ss).fill(0).map(((Ms,qs)=>qs===ss-1?"\u2514\u2500 ":"   ")).join("")}(qs)}${as}${ss.constructor.name} (refId: ${vs})${zs}${Ys}\n`;
        return bs.forEachChild(((as, Ys) => {
          let bs = Ys;
          "number" === typeof Ys && ss.$indexes && (bs = ss.$indexes.get(Ys) ?? Ys);
          const gs = void 0 !== ss.forEach && void 0 !== bs ? `["${bs}"]: ` : "";
          Xs += this.debugRefIds(as.ref, Ms, qs + 1, Ps, gs)
        })), Xs
      }
      static debugRefIdEncodingOrder(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const qs = [],
          Ps = ss[Os];
        if ("changes" === Ms) {
          let ss = Ps.root.changes?.next;
          for (; ss;) ss.changeTree && qs.push(ss.changeTree.ref[gs]), ss = ss.next;
          return qs
        }
        const as = "allFilteredChanges" === Ms,
          Ys = new Set,
          bs = ss => {
            Ys.has(ss) || (Ys.add(ss), ss.isFiltered === as && qs.push(ss.ref[gs]), ss.forEachChild(((ss, Ms) => bs(ss))))
          };
        return bs(Ps), qs
      }
      static debugRefIdsFromDecoder(ss) {
        return this.debugRefIds(ss.state, !1, 0, ss)
      }
      static debugChanges(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = ss[Os],
          Ps = Ms ? "allChanges" : "changes";
        let Ys = `${ss.constructor.name} (${ss[gs]}) -> .${Ps}:\n`;
        return Ms ? qs.forEachLive((ss => {
          Ys += `- [${ss}]: ADD (${JSON.stringify(qs.getValue(Number(ss),!0))})\n`
        })) : qs.forEach(((ss, Ms) => {
          ss < 0 || !Ms || (Ys += `- [${ss}]: ${as[Ms]} (${JSON.stringify(qs.getValue(Number(ss),!1))})\n`)
        })), Ys
      }
    }
    Ys(KP);
    const nP = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class IP {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ss = {};
        for (const Ms in this.changeTrees) ss[Ms] = this.changeTrees[Ms].refCount;
        return ss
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
      enqueueFilterRefresh(ss) {
        this.types.hasFilters && (ss.flags & Hq || (ss.flags |= Hq, this.pendingFilterRefresh.push(ss)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ss) {
        this._freeViewIds.push(ss)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ss) {
        this.activeViews.set(ss.id, new WeakRef(ss))
      }
      unregisterView(ss) {
        this.activeViews.delete(ss.id);
        const Ms = ss.id;
        for (const qs of this.streamTrees) qs._dropView(Ms)
      }
      forEachActiveView(ss) {
        for (const [Ms, qs] of this.activeViews) {
          const Ps = qs.deref();
          if (void 0 !== Ps) ss(Ps);
          else {
            this.activeViews.delete(Ms);
            for (const ss of this.streamTrees) ss._dropView(Ms)
          }
        }
      }
      registerStream(ss) {
        this.streamTrees.add(ss)
      }
      unregisterStream(ss) {
        this.streamTrees.delete(ss)
      }
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ss, this.nextUniqueId = Ms
      }
      add(ss) {
        const Ms = ss.ref;
        void 0 === Ms[gs] && (nP.value = this.nextUniqueId++, Object.defineProperty(Ms, gs, nP));
        const qs = Ms[gs],
          Ps = void 0 === this.changeTrees[qs];
        Ps && (this.changeTrees[qs] = ss), ss.needsRestage && (ss.needsRestage = !1, ss.forEachLiveWithCtx(ss, aq));
        const as = Ps ? 0 : ss.refCount;
        return ss.refCount = as + 1, as > 0 && this.enqueueFilterRefresh(ss), Ps
      }
      remove(ss) {
        const Ms = ss.refCount - 1;
        if (Ms <= 0) {
          if (ss.root = void 0, delete this.changeTrees[ss.ref[gs]], ss.isStreamCollection) {
            const Ms = ss.ref;
            Ms._unregister?.(), this.unregisterStream(Ms)
          }
          this.removeFromQueue(ss), this.removeFromUnreliableQueue(ss), ss.refCount = 0, ss.needsRestage = !0, ss.forEachChild(((Ms, qs) => {
            Ms.removeParent(ss.ref) && (void 0 === Ms.parentRef || Ms.refCount > 0 ? this.remove(Ms) : this.moveNextToParent(Ms))
          }))
        } else ss.refCount = Ms, this.enqueueFilterRefresh(ss), this.recursivelyMoveNextToParent(ss);
        return Ms
      }
      recursivelyMoveNextToParent(ss) {
        this.moveNextToParent(ss), ss.forEachChild(((ss, Ms) => this.recursivelyMoveNextToParent(ss)))
      }
      moveNextToParent(ss) {
        ss.changesNode && this._moveNextToParentInList(this.changes, ss, ss.changesNode, "changesNode"), ss.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ss, ss.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ss, Ms, qs, Ps) {
        const as = Ms.parent;
        if (!as || !as[Os]) return;
        const Ys = as[Os][Ps];
        Ys && Ys !== qs && (qs.position > Ys.position || (qs.prev ? qs.prev.next = qs.next : ss.next = qs.next, qs.next ? qs.next.prev = qs.prev : ss.tail = qs.prev, qs.prev = ss.tail, qs.next = void 0, ss.tail.next = qs, ss.tail = qs, qs.position = ss.nextPosition++))
      }
      enqueueChangeTree(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.changesNode) || (ss.changesNode = this._appendToList(this.changes, ss))
      }
      enqueueUnreliable(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.unreliableChangesNode) || (ss.unreliableChangesNode = this._appendToList(this.unreliableChanges, ss))
      }
      _appendToList(ss, Ms) {
        const qs = this._nodePool;
        let Ps;
        return qs.length > 0 ? (Ps = qs.pop(), Ps.changeTree = Ms, Ps.next = void 0, Ps.prev = void 0) : Ps = {
          changeTree: Ms,
          next: void 0,
          prev: void 0,
          position: 0
        }, ss.next ? (Ps.prev = ss.tail, ss.tail.next = Ps, ss.tail = Ps) : (ss.nextPosition = 0, ss.next = Ps, ss.tail = Ps), Ps.position = ss.nextPosition++, Ps
      }
      releaseNode(ss) {
        ss.changeTree = void 0, ss.prev = void 0, ss.next = void 0, this._nodePool.push(ss)
      }
      removeFromQueue(ss) {
        return this._removeNode(this.changes, ss, ss.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ss) {
        return this._removeNode(this.unreliableChanges, ss, ss.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ss, Ms, qs, Ps) {
        return !(!qs || qs.changeTree !== Ms) && (qs.prev ? qs.prev.next = qs.next : ss.next = qs.next, qs.next ? qs.next.prev = qs.prev : ss.tail = qs.prev, Ms[Ps] = void 0, this.releaseNode(qs), !0)
      }
    }

    function kP(ss, Ms) {
      if (-1 === Ms || Ms >= ss.length) return !1;
      const qs = ss.length - 1;
      for (let Ps = Ms; Ps < qs; Ps++) ss[Ps] = ss[Ps + 1];
      return ss.length = qs, !0
    }

    function xP(ss, Ms, qs) {
      const Ps = ~qs,
        as = ss.changeTrees;
      for (const Ys in as) {
        const ss = as[Ys],
          qs = ss.visibleViews;
        void 0 !== qs && Ms < qs.length && (qs[Ms] &= Ps);
        const bs = ss.subscribedViews;
        void 0 !== bs && Ms < bs.length && (bs[Ms] &= Ps);
        const gs = ss.tagViews;
        void 0 !== gs && gs.forEach((ss => {
          Ms < ss.length && (ss[Ms] &= Ps)
        }))
      }
    }
    const LP = new FinalizationRegistry((ss => {
      let {
        root: Ms,
        id: qs,
        slot: Ps,
        bit: as
      } = ss;
      xP(Ms, Ps, as), Ms.activeViews.delete(qs);
      for (const Ys of Ms.streamTrees) Ys._dropView(qs);
      Ms.releaseViewId(qs)
    }));

    function TP(ss) {
      if (void 0 === ss) return "undefined";
      if (null === ss) return "null";
      const Ms = typeof ss;
      return "string" === Ms ? JSON.stringify(ss.length > 30 ? `${ss.slice(0,30)}\u2026` : ss) : "object" !== Ms && "function" !== Ms ? `${Ms} ${String(ss)}` : Array.isArray(ss) ? `Array(${ss.length})` : ss.constructor?.name ?? "Object"
    }
    class lP {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ss, ss && (this.items = [])
      }
      _bindRoot(ss) {
        void 0 === this._root && (this._root = ss, this.id = ss.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ss.registerView(this), LP.register(this, {
          root: ss,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), xP(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), LP.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ss) {
        const Ms = ss.visibleViews,
          qs = this._slot;
        return void 0 !== Ms && qs < Ms.length && 0 !== (Ms[qs] & this._bit)
      }
      markVisible(ss) {
        const Ms = this._slot;
        let qs = ss.visibleViews;
        for (void 0 === qs && (qs = ss.visibleViews = []); qs.length <= Ms;) qs.push(0);
        qs[Ms] |= this._bit
      }
      unmarkVisible(ss) {
        const Ms = ss.visibleViews;
        if (void 0 === Ms) return;
        const qs = this._slot;
        qs < Ms.length && (Ms[qs] &= ~this._bit)
      }
      isSubscribed(ss) {
        const Ms = ss.subscribedViews,
          qs = this._slot;
        return void 0 !== Ms && qs < Ms.length && 0 !== (Ms[qs] & this._bit)
      }
      _setSubscribed(ss) {
        const Ms = this._slot;
        let qs = ss.subscribedViews;
        for (void 0 === qs && (qs = ss.subscribedViews = []); qs.length <= Ms;) qs.push(0);
        qs[Ms] |= this._bit
      }
      _clearSubscribed(ss) {
        const Ms = ss.subscribedViews;
        if (void 0 === Ms) return;
        const qs = this._slot;
        qs < Ms.length && (Ms[qs] &= ~this._bit)
      }
      hasTagOnTree(ss, Ms) {
        const qs = ss.tagViews;
        if (void 0 === qs) return !1;
        const Ps = this._slot,
          as = this._bit;
        for (let Ys = Ms; 0 !== Ys; Ys &= Ys - 1) {
          const ss = qs.get(Ys & -Ys);
          if (void 0 !== ss && Ps < ss.length && 0 !== (ss[Ps] & as)) return !0
        }
        return !1
      }
      addTag(ss, Ms) {
        if (Ms === JP) return;
        let qs = ss.tagViews;
        void 0 === qs && (qs = ss.tagViews = new Map);
        const Ps = this._slot,
          as = this._bit;
        for (let Ys = Ms; Ys > 0; Ys &= Ys - 1) {
          const ss = Ys & -Ys;
          let Ms = qs.get(ss);
          for (void 0 === Ms && (Ms = [], qs.set(ss, Ms)); Ms.length <= Ps;) Ms.push(0);
          Ms[Ps] |= as
        }
      }
      removeTag(ss, Ms) {
        if (Ms === JP) return;
        const qs = ss.tagViews;
        if (void 0 === qs) return;
        const Ps = this._slot,
          as = ~this._bit;
        for (let Ys = Ms; Ys > 0; Ys &= Ys - 1) {
          const ss = qs.get(Ys & -Ys);
          void 0 !== ss && Ps < ss.length && (ss[Ps] &= as)
        }
      }
      removeAllTagsOnTree(ss) {
        const Ms = ss.tagViews;
        if (void 0 === Ms) return;
        const qs = this._slot,
          Ps = ~this._bit;
        Ms.forEach((ss => {
          qs < ss.length && (ss[qs] &= Ps)
        }))
      }
      add(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JP,
          qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ss, Ms, qs, !1)
      }
      _addImmediate(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JP;
        this._add(ss, Ms, !0, !0)
      }
      _add(ss, Ms, qs, Ps) {
        const Ys = ss?.[Os];
        if (!Ys) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${TP(ss)}`), !1;
        const bs = Ys.parent;
        if (!bs && 0 !== ss[gs]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Ys.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Ys.root && this._bindRoot(Ys.root);
        const vs = bs?.[Os];
        if (!Ps && vs?.isStreamCollection) return kM(bs, this.id, Ys.parentIndex), !0;
        const Fs = ss.constructor[Symbol.metadata],
          zs = this.isVisible(Ys);
        if (!this.iterable || !qs || zs && -1 !== this.items.indexOf(ss) || this.items.push(ss), this.markVisible(Ys), qs && bs && this.addParentOf(Ys, Ms), !Ps && Ys.isStreamCollection) return !0;
        if (Ms === JP && Ys.isNew) return this._markSubtreeVisible(Ys, Ms), !1;
        let Xs = this.changes.get(ss[gs]);
        void 0 === Xs && (Xs = new Map, this.changes.set(ss[gs], Xs));
        let ds = !1;
        const os = Ys.encDescriptor.tags;
        if (Ys.forEachChild(((ss, qs) => {
            const Ps = os[qs];
            if (void 0 !== Ps) {
              if (!(Ps === JP || Ms !== JP && 0 !== (Ps & Ms))) return
            }
            this.add(ss.ref, Ms, !1) && (ds = !0)
          })), Ms !== JP) {
          this.addTag(Ys, Ms);
          const ss = Fs?.[Ks];
          if (void 0 !== ss)
            for (let qs = Ms; qs > 0; qs &= qs - 1) ss[qs & -qs]?.forEach((ss => {
              Ys.getChange(ss) !== as.DELETE && Xs.set(ss, as.ADD)
            }))
        }
        if ((Ms === JP || !zs) && (!Ys.isNew || ds))
          if (Ys.isArray && "string" !== typeof Ys.refTarget[is]) Ys.refTarget.items.length > 0 && (Xs.set(-1, as.ADD), ds = !0);
          else {
            const ss = Ys.encDescriptor.tags;
            Ys.forEachLive((qs => {
              const Ps = ss[qs];
              (void 0 === Ps || Ps === JP || Ms !== JP && 0 !== (Ps & Ms)) && (Xs.set(qs, as.ADD), ds = !0)
            }))
          } return ds
      }
      _markSubtreeVisible(ss, Ms) {
        const qs = ss.encDescriptor.tags;
        ss.forEachChild(((ss, Ps) => {
          const as = qs[Ps];
          if (void 0 !== as) {
            if (!(as === JP || Ms !== JP && 0 !== (as & Ms))) return
          }
          ss.isNew ? (this.markVisible(ss), this._markSubtreeVisible(ss, Ms)) : this._add(ss.ref, Ms, !1, !1)
        }))
      }
      addParentOf(ss, Ms) {
        const qs = ss.parent[Os],
          Ps = ss.parentIndex;
        this.isVisible(qs) || this.markVisible(qs);
        const Ys = qs.parent?.[Os];
        if (Ys && this.addParentOf(qs, Ms), qs.hasFilteredFields && qs.getChange(Ps) !== as.DELETE) {
          let Ys = this.changes.get(qs.ref[gs]);
          void 0 === Ys && (Ys = new Map, this.changes.set(qs.ref[gs], Ys));
          const bs = qs.encDescriptor.tags[Ps];
          void 0 !== bs && bs !== JP && 0 !== (bs & Ms) && this.addTag(qs, Ms), Ys.set(qs.isArray ? ss : Ps, as.ADD)
        }
      }
      _touchAncestorsOf(ss) {
        let Ms = ss.parent?.[Os];
        if (void 0 === Ms) return;
        const qs = [];
        for (; void 0 !== Ms;) {
          if (Ms.hasFilteredFields) {
            const ss = Ms.ref[gs];
            if (this.changes.has(ss)) break;
            qs.push(Ms)
          }
          Ms = Ms.parent?.[Os]
        }
        for (let Ps = qs.length - 1; Ps >= 0; Ps--) this.changes.set(qs[Ps].ref[gs], new Map)
      }
      remove(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JP,
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = ss?.[Os];
        if (!Ps) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${TP(ss)}`), this;
        const Ys = Ps.parent?.[Os];
        if (Ys?.isStreamCollection) return this.unmarkVisible(Ps), this.iterable && !qs && kP(this.items, this.items.indexOf(ss)),
          function(ss, Ms, qs, Ps, Ys) {
            const bs = ss._stream;
            if (void 0 === bs) return !1;
            const gs = bs.pendingByView.get(Ms);
            if (gs?.has(Ps)) return gs.delete(Ps), !1;
            const vs = bs.sentByView.get(Ms);
            if (vs?.has(Ps)) {
              vs.delete(Ps);
              let ss = Ys.get(qs);
              return void 0 === ss && (ss = new Map, Ys.set(qs, ss)), ss.set(Ps, as.DELETE), !0
            }
          }(Ps.parent, this.id, Ps.parent[gs], Ps.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Ps), this;
        if (Ps.isStreamCollection) {
          this.unmarkVisible(Ps), this.iterable && !qs && kP(this.items, this.items.indexOf(ss));
          const Ms = Ps.ref,
            Ys = Ms._stream;
          if (void 0 !== Ys) {
            Ys.pendingByView.get(this.id)?.clear();
            const ss = Ys.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              const qs = Ms[gs];
              let Ps = this.changes.get(qs);
              void 0 === Ps && (Ps = new Map, this.changes.set(qs, Ps));
              for (const Ms of ss) Ps.set(Ms, as.DELETE);
              ss.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Ps), this.iterable && !qs && kP(this.items, this.items.indexOf(ss));
        const bs = Ps.ref,
          vs = bs.constructor[Symbol.metadata],
          Fs = bs[gs];
        this._touchAncestorsOf(Ps);
        let zs = this.changes.get(Fs);
        if (void 0 === zs && (zs = new Map, this.changes.set(Fs, zs)), Ms === JP) {
          const ss = Ps.parent;
          if (ss && !wM.isValidInstance(ss) && Ps.isFiltered) {
            const Ms = Ys.isArray ? Ps : Ps.parentIndex,
              qs = ss[gs];
            let bs = this.changes.get(qs);
            void 0 === bs ? (bs = new Map, this.changes.set(qs, bs)) : bs.get(Ms) === as.ADD && this._dropPendingEntries(Ps), bs.set(Ms, as.DELETE), this._recursiveDeleteVisibleChangeTree(Ps)
          } else vs?.[Hs]?.forEach((ss => this._removeViewField(Ps, zs, ss)))
        } else {
          const ss = vs?.[Ks];
          if (void 0 !== ss)
            for (let qs = Ms; qs > 0; qs &= qs - 1) ss[qs & -qs]?.forEach((ss => this._removeViewField(Ps, zs, ss)))
        }
        return void 0 === Ms ? this.removeAllTagsOnTree(Ps) : this.removeTag(Ps, Ms), this
      }
      has(ss) {
        return this.isVisible(ss[Os])
      }
      hasTag(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JP;
        return this.hasTagOnTree(ss[Os], Ms)
      }
      subscribe(ss, Ms) {
        const qs = ss?.[Os];
        if (!qs) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${TP(ss)}`), this;
        if (void 0 === this._root && void 0 !== qs.root && this._bindRoot(qs.root), void 0 !== Ms)
          if (qs.isStreamCollection) {
            const qs = pM(ss);
            null === Ms ? qs.priorityByView?.delete(this.id) : (qs.priorityByView ??= new Map).set(this.id, Ms)
          } else {
            const Ms = ss?.constructor?.name ?? "collection",
              Ps = qs.parent;
            if (void 0 === Ps) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Ms} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ss = Ps?.constructor?.[Symbol.metadata]?.[qs.parentIndex]?.name,
                as = ss ? `${Ps.constructor.name}#${ss}` : Ms;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${as} is a ${Ms}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(qs)) return this;
        const Ps = void 0 !== qs.parent && !this.isVisible(qs);
        if (Ps ? (this.addParentOf(qs, JP), this._add(ss, JP, !1, !1)) : this.markVisible(qs), this._setSubscribed(qs), qs.isStreamCollection) {
          const Ms = ss;
          qs.forEachChild(((ss, qs) => {
            kM(Ms, this.id, qs)
          }))
        } else Ps || qs.forEachChild((ss => {
          this.markVisible(ss)
        }));
        return this
      }
      unsubscribe(ss) {
        const Ms = ss?.[Os];
        if (!Ms) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${TP(ss)}`), this;
        if (!this.isSubscribed(Ms)) return this;
        this._clearSubscribed(Ms);
        const qs = Ms.ref[gs];
        if (Ms.isStreamCollection) {
          const Ms = ss._stream;
          if (void 0 !== Ms) {
            Ms.pendingByView.get(this.id)?.clear();
            const ss = Ms.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              let Ms = this.changes.get(qs);
              void 0 === Ms && (Ms = new Map, this.changes.set(qs, Ms));
              for (const qs of ss) Ms.set(qs, as.DELETE);
              ss.clear()
            }
          }
        } else {
          const ss = Ms.isArray;
          let Ps = this.changes.get(qs);
          Ms.forEachChild(((Ms, Ys) => {
            void 0 === Ps && (Ps = new Map, this.changes.set(qs, Ps)), Ps.set(ss ? Ms : Ys, as.DELETE), this.unmarkVisible(Ms)
          }))
        }
        return this.unmarkVisible(Ms), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ss = 0, Ms = this.items.length; ss < Ms; ss++) this.remove(this.items[ss], JP, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ss) {
        let Ms = this.isVisible(ss);
        if (!Ms && ss.isVisibilitySharedWithParent)
          if (this.isVisible(ss.parent[Os])) this.markVisible(ss), Ms = !0;
          else
            for (let qs = ss.extraParents; void 0 !== qs; qs = qs.next) {
              const Ps = qs.ref[Os];
              if (Ps.isFiltered && this.isVisible(Ps)) {
                this.markVisible(ss), Ms = !0;
                break
              }
            }
        return Ms
      }
      _recursiveDeleteVisibleChangeTree(ss) {
        ss.forEachChild((ss => {
          this.unmarkVisible(ss), this._recursiveDeleteVisibleChangeTree(ss)
        }))
      }
      _dropPendingEntries(ss) {
        this.changes.delete(ss.ref[gs]), ss.forEachChild((ss => this._dropPendingEntries(ss)))
      }
      _removeViewField(ss, Ms, qs) {
        const Ps = Ms.get(qs) === as.ADD;
        Ms.set(qs, as.DELETE);
        const Ys = ss.ref[ss.encDescriptor.names[qs]],
          bs = Ys?.[Os];
        bs && (this.unmarkVisible(bs), this._recursiveDeleteVisibleChangeTree(bs), Ps && this._dropPendingEntries(bs))
      }
    }

    function AP(ss) {
      ss.structSwitchEmitted || (ss.shouldEmitSwitch && (ss.buffer[ss.it.offset++] = 255, PM.number(ss.buffer, ss.ref[gs], ss.it)), ss.structSwitchEmitted = !0)
    }

    function fP(ss, Ms) {
      CP(ss, Ms, as.ADD)
    }

    function RP(ss, Ms) {
      if (Ms._fullSyncGen === ss.gen) return;
      Ms._fullSyncGen = ss.gen;
      if (!ss.hasView || ss.view.isChangeTreeVisible(Ms)) {
        const qs = Ms.encDescriptor;
        ss.changeTree = Ms, ss.ref = Ms.ref, ss.encoder = qs.encoder, ss.filter = qs.filter, ss.metadata = qs.metadata, ss.treeIsFiltered = Ms.isFiltered, ss.isSchema = qs.isSchema, ss.filterBitmask = qs.filterBitmask, ss.tags = qs.tags, ss.structSwitchEmitted = !1, ss.shouldEmitSwitch = ss.hasView || ss.it.offset > ss.initialOffset || Ms !== ss.rootChangeTree, Ms.isArray && Ms.collDirty.size > 0 && (Ms.flags |= 512), bq(Ms, ss, fP)
      }
      tq(Ms, ss, yP)
    }

    function yP(ss, Ms, qs) {
      RP(ss, Ms)
    }

    function CP(ss, Ms, qs) {
      if (Ms < 0) {
        if (ss.treeIsFiltered !== ss.emitFiltered) return;
        return AP(ss), void(ss.buffer[ss.it.offset++] = 255 & Math.abs(Ms))
      }
      if ((ss.isSchema ? ss.treeIsFiltered || (Ms < 32 ? 0 !== (ss.filterBitmask & 1 << Ms) : void 0 !== ss.tags[Ms]) : ss.treeIsFiltered) !== ss.emitFiltered) return;
      const Ps = ss.isEncodeAll ? as.ADD : qs;
      void 0 !== Ps && (void 0 === ss.filter || ss.filter(ss.ref, Ms, ss.view)) && (AP(ss), ss.encoder(ss.self, ss.buffer, ss.changeTree, Ms, Ps, ss.it, ss.isEncodeAll, ss.hasView, ss.metadata))
    }

    function eP(ss, Ms) {
      const qs = new Uint8Array(ss.length + Ms.length);
      return qs.set(ss, 0), qs.set(Ms, ss.length), qs
    }
    class hP {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(hP.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ss, Ms) {
        this.context = yM.cache(ss.constructor), this.root = Ms ?? new IP(this.context), this.setState(ss)
      }
      setState(ss) {
        this.state = ss, this.state[Os].setRoot(this.root)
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, Ms, qs, Ps, !1)
      }
      encodeUnreliable() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, Ms, qs, Ps, !0)
      }
      _encodeChannel(ss, Ms, qs, Ps, as) {
        this.root.pendingFilterRefresh.length > 0 && vq(this.root);
        const Ys = void 0 !== Ms,
          bs = this.state[Os],
          gs = this._encodeCtx;
        gs.self = this, gs.buffer = qs, gs.it = ss, gs.view = Ms, gs.isEncodeAll = !1, gs.hasView = Ys, gs.emitFiltered = Ys;
        let vs = as ? this.root.unreliableChanges : this.root.changes;
        for (; vs = vs.next;) {
          const qs = vs.changeTree;
          if (Ys && !Ms.isChangeTreeVisible(qs)) continue;
          const Fs = as ? qs.unreliableRecorder : qs;
          if (!Fs || !Fs.has()) continue;
          const zs = qs.encDescriptor;
          gs.changeTree = qs, gs.ref = qs.ref, gs.encoder = zs.encoder, gs.filter = zs.filter, gs.metadata = zs.metadata, gs.treeIsFiltered = qs.isFiltered, gs.isSchema = zs.isSchema, gs.filterBitmask = zs.filterBitmask, gs.tags = zs.tags, gs.structSwitchEmitted = !1, gs.isRootTree = qs === bs, gs.shouldEmitSwitch = Ys || ss.offset > Ps || !gs.isRootTree, Fs.forEachWithCtx(gs, CP)
        }
        return as || Ys || !this._isStreamBroadcastMode || this._emitStreamBroadcast(qs, ss), ss.offset > qs.byteLength ? (qs = this._resizeBuffer(qs, ss.offset), ss.offset = Ps, this._encodeChannel(ss, Ms, qs, Ps, as)) : qs.subarray(0, ss.offset)
      }
      encodeFullSync(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.offset;
        this.root.pendingFilterRefresh.length > 0 && vq(this.root);
        const Ys = void 0 !== Ps,
          bs = this.state[Os],
          gs = this._encodeCtx;
        return gs.self = this, gs.buffer = Ms, gs.it = ss, gs.view = Ps, gs.isEncodeAll = !0, gs.hasView = Ys, gs.emitFiltered = qs, gs.gen = ++this._fullSyncGen, gs.initialOffset = as, gs.rootChangeTree = bs, RP(gs, bs), ss.offset > Ms.byteLength ? (Ms = this._resizeBuffer(Ms, ss.offset), ss.offset = as, this.encodeFullSync(ss, Ms, qs, Ps, as)) : Ms.subarray(0, ss.offset)
      }
      _resizeBuffer(ss, Ms) {
        const qs = Math.ceil(Ms / hP.BUFFER_SIZE) * hP.BUFFER_SIZE,
          Ps = new Uint8Array(qs);
        return Ps.set(ss), ss === this.sharedBuffer && (this.sharedBuffer = Ps), Ps
      }
      encodeAll() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ss, Ms, !1)
      }
      encodeAllView(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const as = qs.offset;
        return Ps = this.encodeFullSync(qs, Ps, !0, ss, as), eP(Ps.subarray(0, Ms), Ps.subarray(as, qs.offset))
      }
      ensureCapacity(ss, Ms) {
        if (Ms + hP.BUFFER_SIZE <= ss.byteLength) return ss;
        const qs = Math.ceil((Ms + hP.BUFFER_SIZE) / hP.BUFFER_SIZE) * hP.BUFFER_SIZE,
          Ps = new Uint8Array(qs);
        return Ps.set(ss.subarray(0, Ms)), ss === this.sharedBuffer && (this.sharedBuffer = Ps), Ps
      }
      encodeView(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Ys = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const bs = qs.offset;
        this._emitStreamPriority(ss);
        for (const vs of ss.changes.keys()) {
          const Ms = ss.changes.get(vs),
            Ys = this.root.changeTrees[vs];
          if (void 0 === Ys) {
            ss.changes.delete(vs);
            continue
          }
          if (0 === Ms.size) continue;
          const bs = Ys.encDescriptor,
            Fs = bs.encoder,
            zs = bs.metadata,
            Xs = Ys.ref,
            os = Ys.refTarget;
          Ps = this.ensureCapacity(Ps, qs.offset), Ps[qs.offset++] = 255, PM.number(Ps, Xs[gs], qs);
          for (const [vs, Bs] of Ms) {
            let Ms;
            if (-1 === vs) {
              const ss = os.tmpItems,
                Ms = os.deletedIndexes;
              for (let bs = 0; bs < ss.length; bs++) void 0 !== ss[bs] && !0 !== Ms[bs] && Fs(this, Ps, Ys, bs, as.ADD, qs, !1, !0, zs);
              continue
            }
            if ("number" === typeof vs) Ms = vs;
            else {
              const qs = vs.indexInParent(Xs);
              if (void 0 === qs) continue;
              if (Ms = qs, Bs === as.ADD && Ys.getChange(Ms) === as.DELETE) {
                ss.changes.delete(vs.ref[gs]);
                continue
              }
            }
            Fs(this, Ps, Ys, Ms, void 0 !== os[ds](Ms) && Bs || as.DELETE, qs, !1, !0, zs)
          }
        }
        return ss.changes.clear(), Ps = this.encode(qs, ss, Ps), Ys ? eP(Ps.subarray(0, Ms), Ps.subarray(bs, qs.offset)) : Ps.subarray(bs, qs.offset)
      }
      encodeUnreliableView(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const as = qs.offset;
        return Ps = this.encodeUnreliable(qs, ss, Ps, as), eP(Ps.subarray(0, Ms), Ps.subarray(as, qs.offset))
      }
      _emitStreamBroadcast(ss, Ms) {
        const qs = this.root.streamTrees;
        for (const Ps of qs) {
          const qs = Ps,
            Ys = qs[Os],
            bs = qs[gs];
          if (void 0 === bs) continue;
          const vs = qs._stream,
            Fs = vs.broadcastDeletes,
            zs = vs.broadcastPending,
            Xs = vs.sentBroadcast,
            os = Fs.size > 0,
            Bs = zs.size > 0,
            is = Ys.encDescriptor,
            Ds = is.encoder,
            ts = is.metadata;
          if (os || Bs) {
            if (ss[Ms.offset++] = 255, PM.number(ss, bs, Ms), os) {
              for (const qs of Fs) Ds(this, ss, Ys, qs, as.DELETE, Ms, !1, !1, ts);
              Fs.clear()
            }
            const Ps = vs.maxPerTick,
              Bs = [];
            let is = 0;
            const Gs = [];
            for (const bs of zs) {
              if (is >= Ps) break;
              const gs = qs[ds](bs);
              void 0 !== gs ? (Ds(this, ss, Ys, bs, as.ADD, Ms, !1, !1, ts), Xs.add(bs), Bs.push(gs), Gs.push(bs), is++) : Gs.push(bs)
            }
            for (const ss of Gs) zs.delete(ss);
            for (const qs of Bs) {
              const Ps = qs[Os];
              if (void 0 === Ps) continue;
              const Ys = qs[gs];
              if (void 0 === Ys) continue;
              ss[Ms.offset++] = 255, PM.number(ss, Ys, Ms);
              const bs = Ps.encDescriptor,
                vs = bs.encoder,
                Fs = bs.metadata;
              Ps.forEachLive((qs => {
                wM.hasUnreliableAtIndex(Fs, qs) || vs(this, ss, Ps, qs, as.ADD, Ms, !1, !1, Fs)
              }))
            }
          }
          for (const Ps of Xs) {
            const as = qs[ds](Ps);
            if (void 0 === as) continue;
            const Ys = as[Os];
            if (void 0 === Ys || !Ys.has()) continue;
            const bs = as[gs];
            if (void 0 === bs) continue;
            ss[Ms.offset++] = 255, PM.number(ss, bs, Ms);
            const vs = Ys.encDescriptor,
              Fs = vs.encoder,
              zs = vs.metadata;
            Ys.forEach(((qs, Ps) => {
              qs < 0 || wM.hasUnreliableAtIndex(zs, qs) || Fs(this, ss, Ys, qs, Ps, Ms, !1, !1, zs)
            }))
          }
        }
      }
      _emitStreamPriority(ss) {
        const Ms = this.root.streamTrees;
        if (0 === Ms.size) return;
        const qs = ss.id;
        for (const Ps of Ms) {
          const Ms = Ps,
            Ys = Ms._stream,
            bs = Ys.pendingByView.get(qs);
          if (void 0 === bs || 0 === bs.size) continue;
          const vs = Ys.priorityByView?.get(qs),
            Fs = void 0 !== vs,
            zs = Ys.priority,
            Xs = Ys.maxPerTick,
            os = [],
            Bs = [];
          if (Fs || void 0 !== zs) {
            const qs = [],
              Ps = [];
            let as = 0;
            for (const Ys of bs) {
              const bs = Ms[ds](Ys);
              if (void 0 === bs) {
                Bs.push(Ys);
                continue
              }
              const gs = Fs ? vs(bs) : zs(ss, bs);
              if (as < Xs) {
                let ss = as++;
                for (; ss > 0 && Ps[ss - 1] < gs;) Ps[ss] = Ps[ss - 1], qs[ss] = qs[ss - 1], ss--;
                Ps[ss] = gs, qs[ss] = Ys
              } else if (gs > Ps[Xs - 1]) {
                let ss = Xs - 1;
                for (; ss > 0 && Ps[ss - 1] < gs;) Ps[ss] = Ps[ss - 1], qs[ss] = qs[ss - 1], ss--;
                Ps[ss] = gs, qs[ss] = Ys
              }
            }
            for (let ss = 0; ss < as; ss++) os.push(qs[ss])
          } else
            for (const ss of bs) {
              if (os.length >= Xs) break;
              os.push(ss)
            }
          for (const ss of Bs) bs.delete(ss);
          const is = os.length;
          let Ds = Ys.sentByView.get(qs);
          void 0 === Ds && (Ds = new Set, Ys.sentByView.set(qs, Ds));
          for (let qs = 0; qs < is; qs++) {
            const Ps = os[qs],
              Ys = Ms[ds](Ps);
            if (void 0 === Ys) {
              bs.delete(Ps);
              continue
            }
            ss._addImmediate(Ys);
            const vs = Ys[Os];
            if (void 0 !== vs) {
              const Ms = Ys[gs];
              let qs = ss.changes.get(Ms);
              void 0 === qs && (qs = new Map, ss.changes.set(Ms, qs));
              const Ps = vs.metadata;
              vs.forEachLive((ss => {
                wM.hasUnreliableAtIndex(Ps, ss) || qs.set(ss, as.ADD)
              }))
            }
            bs.delete(Ps), Ds.add(Ps)
          }
        }
      }
      discardChanges() {
        const ss = this.root.changes;
        let Ms = ss.next;
        const qs = this.root;
        for (; Ms;) {
          const ss = Ms.next;
          Ms.changeTree.endEncode(), qs.releaseNode(Ms), Ms = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      discardUnreliableChanges() {
        const ss = this.root.unreliableChanges;
        let Ms = ss.next;
        const qs = this.root;
        for (; Ms;) {
          const ss = Ms.next;
          Ms.changeTree.endEncodeUnreliable(), qs.releaseNode(Ms), Ms = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      tryEncodeTypeId(ss, Ms, qs, Ps) {
        const as = this.context.getTypeId(Ms),
          Ys = this.context.getTypeId(qs);
        void 0 !== Ys ? as !== Ys && (ss[Ps.offset++] = 213, PM.number(ss, Ys, Ps)) : console.warn(`@colyseus/schema WARNING: Class "${qs.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ss = this.root;
        if (0 === ss.streamTrees.size) return !1;
        const Ms = 0 === ss.activeViews.size;
        for (const qs of ss.streamTrees)
          if (Ms ? IM(qs) : nM(qs, ss)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class NP extends Error {
      constructor(ss) {
        super(ss), this.name = "DecodingWarning"
      }
    }
    const uP = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class VP {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ss, Ms), void 0 === Ms[gs] ? (uP.value = ss, Object.defineProperty(Ms, gs, uP)) : Ms[gs] !== ss && (Ms[gs] = ss), qs && (this.refCount[ss] = (this.refCount[ss] || 0) + 1), this.deletedRefs.has(ss) && this.deletedRefs.delete(ss)
      }
      removeRef(ss) {
        const Ms = this.refCount[ss];
        if (void 0 !== Ms)
          if (0 !== Ms)(this.refCount[ss] = Ms - 1) <= 0 && this.deletedRefs.add(ss);
          else try {
            const Ms = this.refs.get(ss);
            throw new NP(`trying to remove refId '${ss}' with 0 refCount (${Ms.constructor.name}: ${JSON.stringify(Ms)})`)
          } catch (ga) {
            console.warn(ga)
          } else try {
            throw new NP("trying to remove refId that doesn't exist: " + ss)
          } catch (ga) {
            console.warn(ga)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ss => {
          if (this.refCount[ss] > 0) return;
          const Ms = this.refs.get(ss),
            qs = Ms.constructor[Symbol.metadata];
          if (null != qs)
            for (const Ps in qs) {
              const ss = Ms[qs[Ps].name];
              if ("object" === typeof ss && ss) {
                const Ms = ss[gs];
                void 0 === Ms || this.deletedRefs.has(Ms) || this.removeRef(Ms)
              }
            } else "function" === typeof Ms[is] && Array.from(Ms.values()).forEach((ss => {
              const Ms = ss[gs];
              void 0 === Ms || this.deletedRefs.has(Ms) || this.removeRef(Ms)
            }));
          this.refs.delete(ss), delete this.refCount[ss], delete this.callbacks[ss]
        })), this.deletedRefs.clear()
      }
      addCallback(ss, Ms, qs) {
        if (void 0 === ss) {
          const ss = "number" === typeof Ms ? as[Ms] : Ms;
          throw new Error(`Can't addCallback on '${ss}' (refId is undefined)`)
        }
        return this.callbacks[ss] || (this.callbacks[ss] = {}), this.callbacks[ss][Ms] || (this.callbacks[ss][Ms] = []), this.callbacks[ss][Ms].push(qs), () => this.removeCallback(ss, Ms, qs)
      }
      removeCallback(ss, Ms, qs) {
        const Ps = this.callbacks?.[ss]?.[Ms]?.indexOf(qs);
        void 0 !== Ps && -1 !== Ps && kP(this.callbacks[ss][Ms], Ps)
      }
    }
    class wP {
      context;
      state;
      root;
      currentRefId = 0;
      zC;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ss, Ms) {
        this.setState(ss), this.context = Ms || new yM(ss.constructor)
      }
      setState(ss) {
        this.state = ss, this.root = new VP, this.root.addRef(0, ss)
      }
      decode(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const as = void 0 !== this.zC ? [] : null,
          Ys = this.root,
          bs = ss.byteLength;
        let gs = qs.constructor[zs];
        for (this.currentRefId = 0; Ms.offset < bs;) {
          if (ss[Ms.offset] == Ps) {
            Ms.offset++, qs[Zs]?.();
            const Ps = ZM.number(ss, Ms),
              as = Ys.refs.get(Ps);
            as ? (qs = as, gs = qs.constructor[zs], this.currentRefId = Ps) : (console.error(`"refId" not found: ${Ps}`, {
              previousRef: qs,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ss, Ms, bs));
            continue
          } - 1 !== gs(this, ss, Ms, qs, as) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ss, Ms, bs))
        }
        return qs[Zs]?.(), null !== this.resyncVisited && function(ss, Ms) {
          ss.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : yq(ss, ss.state, new Set, Ms)
        }(this, as), null !== as && this.zC?.(as), Ys.garbageCollectDeletedRefs(), as
      }
      decodeResync(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ss, Ms)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ss, Ms, qs) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const as = {
          offset: Ms.offset
        };
        for (; Ms.offset < qs && (ss[Ms.offset] !== Ps || (as.offset = Ms.offset + 1, !this.root.refs.has(ZM.number(ss, as))));) Ms.offset++
      }
      getInstanceType(ss, Ms, qs) {
        let Ps;
        if (213 === ss[Ms.offset]) {
          Ms.offset++;
          const qs = ZM.number(ss, Ms);
          Ps = this.context.get(qs)
        }
        return Ps || qs
      }
      createInstanceOfType(ss) {
        return ss.initializeForDecoder()
      }
      removeChildRefs(ss, Ms) {
        const qs = "string" !== typeof ss[is],
          Ps = ss[gs];
        ss.forEach(((Ys, bs) => {
          Ms?.push({
            ref: ss,
            refId: Ps,
            op: as.DELETE,
            field: bs,
            value: void 0,
            previousValue: Ys
          }), qs && this.root.removeRef(Ys[gs])
        }))
      }
    }
    const rP = pP({
        min: OP.float64(),
        max: OP.float64(),
        bits: OP.uint8(),
        mode: OP.uint8()
      }, "QuantizedDescriptor"),
      jP = pP({
        name: OP.string(),
        type: OP.string(),
        referencedType: OP.number(),
        childPrimitive: OP.string(),
        quantized: OP.ref(rP).optional()
      }, "ReflectionField"),
      mP = pP({
        id: OP.number(),
        extendsId: OP.number(),
        fields: OP.array(jP)
      }, "ReflectionType"),
      sa = pP({
        types: OP.array(mP),
        rootType: OP.number()
      }, "Reflection");

    function Ma(ss) {
      const Ms = ss.root,
        qs = Ms.callbacks,
        Ps = new WeakMap;
      let Ys;

      function bs(ss, qs) {
        let Fs = qs.instance?.constructor[Symbol.metadata] || ss,
          zs = qs.instance && "function" === typeof qs.instance.forEach || ss && !KP.is(ss);
        if (Fs && !zs) {
          const ss = function(ss, as, bs, vs) {
            return vs && void 0 !== qs.instance[as] && !Ps.has(Ys) && bs(qs.instance[as], void 0), Ms.addCallback(ss[gs], as, bs)
          };
          return new Proxy({
            listen: function(Ms, as) {
              let bs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (qs.instance) return ss(qs.instance, Ms, as, bs);
              {
                let gs = () => {};
                return qs.onInstanceAvailable(((qs, vs) => {
                  gs = ss(qs, Ms, as, bs && vs && !Ps.has(Ys))
                })), () => gs()
              }
            },
            onChange: function(ss) {
              return Ms.addCallback(qs.instance[gs], as.REPLACE, ss)
            },
            bindTo: function(ss, Ps) {
              return Ps || (Ps = Object.keys(Fs).map((ss => Fs[ss].name))), Ms.addCallback(qs.instance[gs], as.REPLACE, (() => {
                Ps.forEach((Ms => ss[Ms] = qs.instance[Ms]))
              }))
            }
          }, {
            get(ss, Ms) {
              const Ps = Fs[Fs[Ms]];
              if (Ps) {
                const ss = qs.instance?.[Ms],
                  as = Ps => {
                    const as = vs(qs.instance).listen(Ms, ((ss, Ms) => {
                      Ps(ss, !1), as?.()
                    }), !1);
                    void 0 !== ss?.[gs] && Ps(ss, !0)
                  };
                return bs(Ps.type, {
                  instance: void 0 !== ss?.[gs] && ss,
                  parentInstance: qs.instance,
                  onInstanceAvailable: as
                })
              }
              return ss[Ms]
            },
            has: (ss, Ms) => void 0 !== Fs[Ms],
            set(ss, Ms, qs) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, Ms) {
              throw new Error("not allowed")
            }
          })
        } {
          const ss = function(ss, qs, bs) {
              return bs && ss.forEach(((ss, Ms) => qs(ss, Ms))), Ms.addCallback(ss[gs], as.ADD, ((ss, Ms) => {
                Ps.set(qs, !0), Ys = qs, qs(ss, Ms), Ps.delete(qs), Ys = void 0
              }))
            },
            bs = function(ss, qs) {
              return Ms.addCallback(ss[gs], as.DELETE, qs)
            },
            vs = function(ss, qs) {
              return Ms.addCallback(ss[gs], as.REPLACE, qs)
            };
          return new Proxy({
            WE: function(Ms) {
              let as = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (qs.instance) return ss(qs.instance, Ms, as && !Ps.has(Ys));
              if (qs.onInstanceAvailable) {
                let bs = () => {};
                return qs.onInstanceAvailable(((qs, gs) => {
                  bs = ss(qs, Ms, as && gs && !Ps.has(Ys))
                })), () => bs()
              }
            },
            Gy: function(ss) {
              if (qs.instance) return bs(qs.instance, ss);
              if (qs.onInstanceAvailable) {
                let Ms = () => {};
                return qs.onInstanceAvailable((qs => {
                  Ms = bs(qs, ss)
                })), () => Ms()
              }
            },
            onChange: function(ss) {
              if (qs.instance) return vs(qs.instance, ss);
              if (qs.onInstanceAvailable) {
                let Ms = () => {};
                return qs.onInstanceAvailable((qs => {
                  Ms = vs(qs, ss)
                })), () => Ms()
              }
            }
          }, {
            get(ss, Ms) {
              if (!ss[Ms]) throw new Error(`Can't access '${Ms}' through callback proxy. access the instance directly.`);
              return ss[Ms]
            },
            has: (ss, Ms) => void 0 !== ss[Ms],
            set(ss, Ms, qs) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, Ms) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function vs(ss) {
        return bs(void 0, {
          instance: ss
        })
      }
      return ss.zC = function(ss) {
        const Ms = new Set;
        for (let Ps = 0, Ys = ss.length; Ps < Ys; Ps++) {
          const Ys = ss[Ps],
            bs = Ys.refId,
            vs = Ys.ref,
            Fs = qs[bs];
          if (Fs) {
            if ((Ys.op & as.DELETE) === as.DELETE && KP.isSchema(Ys.previousValue)) {
              const ss = qs[Ys.previousValue[gs]]?.[as.DELETE];
              for (let Ms = ss?.length - 1; Ms >= 0; Ms--) ss[Ms]()
            }
            if (KP.isSchema(vs)) {
              if (!Ms.has(bs)) {
                const ss = Fs?.[as.REPLACE];
                for (let Ms = ss?.length - 1; Ms >= 0; Ms--) ss[Ms]()
              }
              if (Fs.hasOwnProperty(Ys.field)) {
                const ss = Fs[Ys.field];
                for (let Ms = ss?.length - 1; Ms >= 0; Ms--) ss[Ms](Ys.value, Ys.previousValue)
              }
            } else {
              if ((Ys.op & as.DELETE) === as.DELETE) {
                if (void 0 !== Ys.previousValue) {
                  const ss = Fs[as.DELETE];
                  for (let Ms = ss?.length - 1; Ms >= 0; Ms--) ss[Ms](Ys.previousValue, Ys.dynamicIndex ?? Ys.field)
                }
                if ((Ys.op & as.ADD) === as.ADD) {
                  const ss = Fs[as.ADD];
                  for (let Ms = ss?.length - 1; Ms >= 0; Ms--) ss[Ms](Ys.value, Ys.dynamicIndex ?? Ys.field)
                }
              } else if ((Ys.op & as.ADD) === as.ADD && Ys.previousValue !== Ys.value) {
                const ss = Fs[as.ADD];
                for (let Ms = ss?.length - 1; Ms >= 0; Ms--) ss[Ms](Ys.value, Ys.dynamicIndex ?? Ys.field)
              }
              if (Ys.value !== Ys.previousValue && (void 0 !== Ys.value || void 0 !== Ys.previousValue)) {
                const ss = Fs[as.REPLACE];
                for (let Ms = ss?.length - 1; Ms >= 0; Ms--) ss[Ms](Ys.value, Ys.dynamicIndex ?? Ys.field)
              }
            }
            Ms.add(bs)
          }
        }
      }, vs
    }

    function qa(ss, Ms) {
      ss.zC = Ms
    }
    sa.encode = function(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const qs = ss.context,
        Ps = new sa,
        as = new hP(Ps),
        Ys = qs.schemas.get(ss.state.constructor);
      Ys > 0 && (Ps.rootType = Ys);
      const bs = new Set,
        gs = {},
        vs = ss => {
          if (void 0 === ss.extendsId || bs.has(ss.extendsId)) {
            bs.add(ss.id), Ps.types.push(ss);
            const Ms = gs[ss.id];
            void 0 !== Ms && (delete gs[ss.id], Ms.forEach((ss => vs(ss))))
          } else void 0 === gs[ss.extendsId] && (gs[ss.extendsId] = []), gs[ss.extendsId].push(ss)
        };
      qs.schemas.forEach(((ss, Ms) => {
        const Ps = new mP;
        Ps.id = Number(ss);
        const as = Object.getPrototypeOf(Ms);
        as !== KP && (Ps.extendsId = qs.schemas.get(as));
        const Ys = Ms[Symbol.metadata];
        if (Ys !== as[Symbol.metadata]) {
          const ss = Ys[Ss] ?? -1;
          for (let Ms = 0; Ms <= ss; Ms++) {
            const ss = Ys[Ms];
            if (void 0 === ss) continue;
            const as = ss.name;
            if (!Object.prototype.hasOwnProperty.call(Ys, as)) continue;
            const bs = new jP;
            let gs;
            if (bs.name = as, "string" === typeof ss.type) gs = ss.type;
            else if (lM(ss.type)) {
              const Ms = ss.type.quantized;
              gs = "quantized";
              const qs = new rP;
              qs.min = Ms.min, qs.max = Ms.max, qs.bits = Ms.bits, qs.mode = Ms.wrap ? 1 : 0, bs.quantized = qs
            } else {
              let Ms;
              KP.is(ss.type) ? (gs = "ref", Ms = ss.type) : (gs = Object.keys(ss.type)[0], "string" === typeof ss.type[gs] ? bs.childPrimitive = ss.type[gs] : Ms = ss.type[gs]), bs.referencedType = Ms ? qs.getTypeId(Ms) : -1
            }
            bs.type = gs, Ps.fields.push(bs)
          }
        }
        vs(Ps)
      }));
      for (const Fs in gs) gs[Fs].forEach((ss => Ps.types.push(ss)));
      return as.encodeAll(Ms).slice(0, Ms.offset)
    }, sa.decode = function(ss, Ms) {
      const qs = new sa;
      new wP(qs).decode(ss, Ms);
      const Ps = new yM;
      qs.types.forEach((ss => {
        const Ms = Ps.get(ss.extendsId) ?? KP,
          qs = class extends Ms {};
        yM.register(qs), Ps.add(qs, ss.id)
      }), {});
      qs.types.forEach((ss => {
        const Ms = Ps.get(ss.id),
          as = wM.initialize(Ms),
          Ys = [];
        let bs = ss;
        do {
          Ys.push(bs), bs = qs.types.find((ss => ss.id === bs.extendsId))
        } while (bs);
        let gs = 0;
        Ys.reverse().forEach((ss => {
          ((ss, Ms, qs) => {
            Ms.fields.forEach(((Ms, as) => {
              const Ys = qs + as;
              if (void 0 !== Ms.quantized) {
                const qs = Ms.quantized;
                wM.addField(ss, Ys, Ms.name, {
                  quantized: TM({
                    min: qs.min,
                    max: qs.max,
                    bits: qs.bits,
                    mode: 1 === qs.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Ms.referencedType) {
                const qs = Ms.type,
                  as = Ps.get(Ms.referencedType) ?? Ms.childPrimitive;
                "ref" === qs ? wM.addField(ss, Ys, Ms.name, as) : wM.addField(ss, Ys, Ms.name, {
                  [qs]: as
                })
              } else wM.addField(ss, Ys, Ms.name, Ms.type)
            }))
          })(as, ss, gs), gs += ss.fields.length
        }))
      }));
      const as = new(Ps.get(qs.rootType || 0));
      return new wP(as, Ps)
    }, sa.makeEncodable = function(ss) {
      const Ms = ss[Symbol.metadata];
      if (!Ms) return ss;
      const qs = Ms[Ss];
      if (void 0 === qs) return ss;
      for (let Ps = 0; Ps <= qs; Ps++) {
        const qs = Ms[Ps];
        qs && wM.defineField(ss, Ms, Ps, qs.name, qs.type)
      }
      return Object.prototype.hasOwnProperty.call(ss, Es) && delete ss[Es], ss
    };
    class Pa {
      sX;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ss) {
        this.sX = ss, this.sX.zC = this.zC.bind(this)
      }
      get callbacks() {
        return this.sX.root.callbacks
      }
      get state() {
        return this.sX.state
      }
      addCallback(ss, Ms, qs) {
        return this.sX.root.addCallback(ss, Ms, qs)
      }
      addCallbackOrWaitCollectionAvailable(ss, Ms, qs, Ps) {
        let Ys = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bs = () => {};
        const vs = () => bs(),
          Fs = ss[Ms];
        if (Fs && void 0 !== Fs[gs]) return Ys = Ys && !1 === this.isTriggering, qs === as.ADD && Ys && Fs.forEach(((ss, Ms) => {
          Ps(ss, Ms)
        })), this.addCallback(Fs[gs], qs, Ps);
        {
          let as;
          return as = this.addCallback(ss[gs], Ms, ((ss, Ms) => {
            null !== ss && void 0 !== ss && (as(), bs = this.addCallback(ss[gs], qs, Ps))
          })), bs = as, vs
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ss, Ms, qs) {
        let Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Ps = Ps && !1 === this.isTriggering;
        const as = ss[Ms];
        return Ps && null !== as && void 0 !== as && qs(as, void 0), this.addCallback(ss[gs], Ms, qs)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ss = arguments.length <= 0 ? void 0 : arguments[0],
            Ms = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ss[gs], as.REPLACE, Ms)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], as.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], as.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      WE() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], as.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], as.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      Gy() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], as.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], as.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ss, Ms, qs) {
        let Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Ys = ss.constructor[Symbol.metadata];
        qs || (qs = Object.keys(Ys).filter((ss => !isNaN(Number(ss)))).map((ss => Ys[ss].name)));
        const bs = () => {
          for (const Ps of qs) {
            const qs = ss[Ps];
            void 0 !== qs && (Ms[Ps] = qs)
          }
        };
        return Ps && bs(), this.addCallback(ss[gs], as.REPLACE, bs)
      }
      zC(ss) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Ms = 0, qs = ss.length; Ms < qs; Ms++) {
          const qs = ss[Ms],
            Ps = qs.refId,
            Ys = qs.ref,
            bs = this.callbacks[Ps];
          if (bs) {
            if ((qs.op & as.DELETE) === as.DELETE && KP.isSchema(qs.previousValue)) {
              const ss = qs.previousValue[gs],
                Ms = this.callbacks[ss]?.[as.DELETE];
              if (Ms)
                for (let qs = Ms.length - 1; qs >= 0; qs--) try {
                  Ms[qs]()
                } catch (ga) {
                  console.error(ga)
                }
            }
            if (KP.isSchema(Ys)) {
              if (!this.uniqueRefIds.has(Ps)) {
                const ss = bs[as.REPLACE];
                if (ss)
                  for (let Ms = ss.length - 1; Ms >= 0; Ms--) try {
                    ss[Ms]()
                  } catch (ga) {
                    console.error(ga)
                  }
              }
              const ss = bs[qs.field];
              if (ss)
                for (let Ms = ss.length - 1; Ms >= 0; Ms--) try {
                  ss[Ms](qs.value, qs.previousValue)
                } catch (ga) {
                  console.error(ga)
                }
            } else {
              const ss = qs.dynamicIndex ?? qs.field;
              if ((qs.op & as.DELETE) === as.DELETE) {
                if (void 0 !== qs.previousValue) {
                  const Ms = bs[as.DELETE];
                  if (Ms)
                    for (let Ps = Ms.length - 1; Ps >= 0; Ps--) try {
                      Ms[Ps](qs.previousValue, ss)
                    } catch (ga) {
                      console.error(ga)
                    }
                }
                if ((qs.op & as.ADD) === as.ADD) {
                  const Ms = bs[as.ADD];
                  if (Ms)
                    for (let Ps = Ms.length - 1; Ps >= 0; Ps--) try {
                      Ms[Ps](qs.value, ss)
                    } catch (ga) {
                      console.error(ga)
                    }
                }
              } else if ((qs.op & as.ADD) === as.ADD && qs.previousValue !== qs.value) {
                const Ms = bs[as.ADD];
                if (Ms)
                  for (let Ps = Ms.length - 1; Ps >= 0; Ps--) try {
                    Ms[Ps](qs.value, ss)
                  } catch (ga) {
                    console.error(ga)
                  }
              }
              if (qs.value !== qs.previousValue) {
                const Ms = bs[as.REPLACE];
                if (Ms)
                  for (let Ps = Ms.length - 1; Ps >= 0; Ps--) try {
                    Ms[Ps](ss, qs.value)
                  } catch (ga) {
                    console.error(ga)
                  }
              }
            }
            this.uniqueRefIds.add(Ps)
          }
        }
        this.isTriggering = !1
      }
    }
    const aa = {
      get(ss) {
        if (ss instanceof wP) return new Pa(ss);
        if ("sX" in ss.sG) return new Pa(ss.sG.sX);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ss) {
        if (ss instanceof wP) return Ma(ss);
        if ("sX" in ss.sG) return Ma(ss.sG.sX);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ss, Ms) => qa(ss, Ms)
    };
    class Ya {
      _free = [];
      _factory;
      _maxSize;
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ss, this._maxSize = Ms.maxSize ?? 1 / 0;
        const qs = Ms.preallocate ?? 0;
        for (let Ps = 0; Ps < qs; Ps++) this._free.push(ss())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ss) {
        KP.reset(ss), this._free.length < this._maxSize && this._free.push(ss)
      }
      get size() {
        return this._free.length
      }
    }

    function ba(ss) {
      return new Ya((() => new ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    WM("map", {
      constructor: bP
    }), WM("array", {
      constructor: aP
    }), WM("set", {
      constructor: vP
    }), WM("collection", {
      constructor: gP
    })
  },
  11124: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      __addDisposableResource: () => Ts,
      __assign: () => Ys,
      __asyncDelegator: () => cs,
      __asyncGenerator: () => Es,
      __asyncValues: () => Ss,
      __await: () => Ws,
      __awaiter: () => Bs,
      __classPrivateFieldGet: () => ks,
      __classPrivateFieldIn: () => Ls,
      __classPrivateFieldSet: () => xs,
      __createBinding: () => is,
      __decorate: () => gs,
      __disposeResources: () => As,
      __esDecorate: () => Fs,
      __exportStar: () => Ds,
      __extends: () => as,
      __generator: () => Os,
      __importDefault: () => Is,
      __importStar: () => ns,
      __makeTemplateObject: () => ps,
      __metadata: () => os,
      __param: () => vs,
      __propKey: () => Xs,
      __read: () => Gs,
      __rest: () => bs,
      __rewriteRelativeImportExtension: () => fs,
      __runInitializers: () => zs,
      __setFunctionName: () => ds,
      __spread: () => Zs,
      __spreadArray: () => Qs,
      __spreadArrays: () => Us,
      __values: () => ts,
      default: () => Rs
    });
    var Ps = function(ss, Ms) {
      return Ps = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ss, Ms) {
        ss.__proto__ = Ms
      } || function(ss, Ms) {
        for (var qs in Ms) Object.prototype.hasOwnProperty.call(Ms, qs) && (ss[qs] = Ms[qs])
      }, Ps(ss, Ms)
    };

    function as(ss, Ms) {
      if ("function" !== typeof Ms && null !== Ms) throw new TypeError("Class extends value " + String(Ms) + " is not a constructor or null");

      function qs() {
        this.constructor = ss
      }
      Ps(ss, Ms), ss.prototype = null === Ms ? Object.create(Ms) : (qs.prototype = Ms.prototype, new qs)
    }
    var Ys = function() {
      return Ys = Object.assign || function(ss) {
        for (var Ms, qs = 1, Ps = arguments.length; qs < Ps; qs++)
          for (var as in Ms = arguments[qs]) Object.prototype.hasOwnProperty.call(Ms, as) && (ss[as] = Ms[as]);
        return ss
      }, Ys.apply(this, arguments)
    };

    function bs(ss, Ms) {
      var qs = {};
      for (var Ps in ss) Object.prototype.hasOwnProperty.call(ss, Ps) && Ms.indexOf(Ps) < 0 && (qs[Ps] = ss[Ps]);
      if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
        var as = 0;
        for (Ps = Object.getOwnPropertySymbols(ss); as < Ps.length; as++) Ms.indexOf(Ps[as]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, Ps[as]) && (qs[Ps[as]] = ss[Ps[as]])
      }
      return qs
    }

    function gs(ss, Ms, qs, Ps) {
      var as, Ys = arguments.length,
        bs = Ys < 3 ? Ms : null === Ps ? Ps = Object.getOwnPropertyDescriptor(Ms, qs) : Ps;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) bs = Reflect.decorate(ss, Ms, qs, Ps);
      else
        for (var gs = ss.length - 1; gs >= 0; gs--)(as = ss[gs]) && (bs = (Ys < 3 ? as(bs) : Ys > 3 ? as(Ms, qs, bs) : as(Ms, qs)) || bs);
      return Ys > 3 && bs && Object.defineProperty(Ms, qs, bs), bs
    }

    function vs(ss, Ms) {
      return function(qs, Ps) {
        Ms(qs, Ps, ss)
      }
    }

    function Fs(ss, Ms, qs, Ps, as, Ys) {
      function bs(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var gs, vs = Ps.kind, Fs = "getter" === vs ? "get" : "setter" === vs ? "set" : "value", zs = !Ms && ss ? Ps.static ? ss : ss.prototype : null, Xs = Ms || (zs ? Object.getOwnPropertyDescriptor(zs, Ps.name) : {}), ds = !1, os = qs.length - 1; os >= 0; os--) {
        var Bs = {};
        for (var Os in Ps) Bs[Os] = "access" === Os ? {} : Ps[Os];
        for (var Os in Ps.access) Bs.access[Os] = Ps.access[Os];
        Bs.addInitializer = function(ss) {
          if (ds) throw new TypeError("Cannot add initializers after decoration has completed");
          Ys.push(bs(ss || null))
        };
        var is = (0, qs[os])("accessor" === vs ? {
          get: Xs.get,
          set: Xs.set
        } : Xs[Fs], Bs);
        if ("accessor" === vs) {
          if (void 0 === is) continue;
          if (null === is || "object" !== typeof is) throw new TypeError("Object expected");
          (gs = bs(is.get)) && (Xs.get = gs), (gs = bs(is.set)) && (Xs.set = gs), (gs = bs(is.init)) && as.unshift(gs)
        } else(gs = bs(is)) && ("field" === vs ? as.unshift(gs) : Xs[Fs] = gs)
      }
      zs && Object.defineProperty(zs, Ps.name, Xs), ds = !0
    }

    function zs(ss, Ms, qs) {
      for (var Ps = arguments.length > 2, as = 0; as < Ms.length; as++) qs = Ps ? Ms[as].call(ss, qs) : Ms[as].call(ss);
      return Ps ? qs : void 0
    }

    function Xs(ss) {
      return "symbol" === typeof ss ? ss : "".concat(ss)
    }

    function ds(ss, Ms, qs) {
      return "symbol" === typeof Ms && (Ms = Ms.description ? "[".concat(Ms.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: qs ? "".concat(qs, " ", Ms) : Ms
      })
    }

    function os(ss, Ms) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ss, Ms)
    }

    function Bs(ss, Ms, qs, Ps) {
      return new(qs || (qs = Promise))((function(as, Ys) {
        function bs(ss) {
          try {
            vs(Ps.next(ss))
          } catch (Ms) {
            Ys(Ms)
          }
        }

        function gs(ss) {
          try {
            vs(Ps.throw(ss))
          } catch (Ms) {
            Ys(Ms)
          }
        }

        function vs(ss) {
          var Ms;
          ss.done ? as(ss.value) : (Ms = ss.value, Ms instanceof qs ? Ms : new qs((function(ss) {
            ss(Ms)
          }))).then(bs, gs)
        }
        vs((Ps = Ps.apply(ss, Ms || [])).next())
      }))
    }

    function Os(ss, Ms) {
      var qs, Ps, as, Ys = {
          label: 0,
          sent: function() {
            if (1 & as[0]) throw as[1];
            return as[1]
          },
          trys: [],
          ops: []
        },
        bs = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return bs.next = gs(0), bs.throw = gs(1), bs.return = gs(2), "function" === typeof Symbol && (bs[Symbol.iterator] = function() {
        return this
      }), bs;

      function gs(gs) {
        return function(vs) {
          return function(gs) {
            if (qs) throw new TypeError("Generator is already executing.");
            for (; bs && (bs = 0, gs[0] && (Ys = 0)), Ys;) try {
              if (qs = 1, Ps && (as = 2 & gs[0] ? Ps.return : gs[0] ? Ps.throw || ((as = Ps.return) && as.call(Ps), 0) : Ps.next) && !(as = as.call(Ps, gs[1])).done) return as;
              switch (Ps = 0, as && (gs = [2 & gs[0], as.value]), gs[0]) {
                case 0:
                case 1:
                  as = gs;
                  break;
                case 4:
                  return Ys.label++, {
                    value: gs[1],
                    done: !1
                  };
                case 5:
                  Ys.label++, Ps = gs[1], gs = [0];
                  continue;
                case 7:
                  gs = Ys.ops.pop(), Ys.trys.pop();
                  continue;
                default:
                  if (!(as = (as = Ys.trys).length > 0 && as[as.length - 1]) && (6 === gs[0] || 2 === gs[0])) {
                    Ys = 0;
                    continue
                  }
                  if (3 === gs[0] && (!as || gs[1] > as[0] && gs[1] < as[3])) {
                    Ys.label = gs[1];
                    break
                  }
                  if (6 === gs[0] && Ys.label < as[1]) {
                    Ys.label = as[1], as = gs;
                    break
                  }
                  if (as && Ys.label < as[2]) {
                    Ys.label = as[2], Ys.ops.push(gs);
                    break
                  }
                  as[2] && Ys.ops.pop(), Ys.trys.pop();
                  continue
              }
              gs = Ms.call(ss, Ys)
            } catch (vs) {
              gs = [6, vs], Ps = 0
            } finally {
              qs = as = 0
            }
            if (5 & gs[0]) throw gs[1];
            return {
              value: gs[0] ? gs[1] : void 0,
              done: !0
            }
          }([gs, vs])
        }
      }
    }
    var is = Object.create ? function(ss, Ms, qs, Ps) {
      void 0 === Ps && (Ps = qs);
      var as = Object.getOwnPropertyDescriptor(Ms, qs);
      as && !("get" in as ? !Ms.__esModule : as.writable || as.configurable) || (as = {
        enumerable: !0,
        get: function() {
          return Ms[qs]
        }
      }), Object.defineProperty(ss, Ps, as)
    } : function(ss, Ms, qs, Ps) {
      void 0 === Ps && (Ps = qs), ss[Ps] = Ms[qs]
    };

    function Ds(ss, Ms) {
      for (var qs in ss) "default" === qs || Object.prototype.hasOwnProperty.call(Ms, qs) || is(Ms, ss, qs)
    }

    function ts(ss) {
      var Ms = "function" === typeof Symbol && Symbol.iterator,
        qs = Ms && ss[Ms],
        Ps = 0;
      if (qs) return qs.call(ss);
      if (ss && "number" === typeof ss.length) return {
        next: function() {
          return ss && Ps >= ss.length && (ss = void 0), {
            value: ss && ss[Ps++],
            done: !ss
          }
        }
      };
      throw new TypeError(Ms ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Gs(ss, Ms) {
      var qs = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!qs) return ss;
      var Ps, as, Ys = qs.call(ss),
        bs = [];
      try {
        for (;
          (void 0 === Ms || Ms-- > 0) && !(Ps = Ys.next()).done;) bs.push(Ps.value)
      } catch (gs) {
        as = {
          error: gs
        }
      } finally {
        try {
          Ps && !Ps.done && (qs = Ys.return) && qs.call(Ys)
        } finally {
          if (as) throw as.error
        }
      }
      return bs
    }

    function Zs() {
      for (var ss = [], Ms = 0; Ms < arguments.length; Ms++) ss = ss.concat(Gs(arguments[Ms]));
      return ss
    }

    function Us() {
      for (var ss = 0, Ms = 0, qs = arguments.length; Ms < qs; Ms++) ss += arguments[Ms].length;
      var Ps = Array(ss),
        as = 0;
      for (Ms = 0; Ms < qs; Ms++)
        for (var Ys = arguments[Ms], bs = 0, gs = Ys.length; bs < gs; bs++, as++) Ps[as] = Ys[bs];
      return Ps
    }

    function Qs(ss, Ms, qs) {
      if (qs || 2 === arguments.length)
        for (var Ps, as = 0, Ys = Ms.length; as < Ys; as++) !Ps && as in Ms || (Ps || (Ps = Array.prototype.slice.call(Ms, 0, as)), Ps[as] = Ms[as]);
      return ss.concat(Ps || Array.prototype.slice.call(Ms))
    }

    function Ws(ss) {
      return this instanceof Ws ? (this.v = ss, this) : new Ws(ss)
    }

    function Es(ss, Ms, qs) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Ps, as = qs.apply(ss, Ms || []),
        Ys = [];
      return Ps = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), bs("next"), bs("throw"), bs("return", (function(ss) {
        return function(Ms) {
          return Promise.resolve(Ms).then(ss, Fs)
        }
      })), Ps[Symbol.asyncIterator] = function() {
        return this
      }, Ps;

      function bs(ss, Ms) {
        as[ss] && (Ps[ss] = function(Ms) {
          return new Promise((function(qs, Ps) {
            Ys.push([ss, Ms, qs, Ps]) > 1 || gs(ss, Ms)
          }))
        }, Ms && (Ps[ss] = Ms(Ps[ss])))
      }

      function gs(ss, Ms) {
        try {
          (qs = as[ss](Ms)).value instanceof Ws ? Promise.resolve(qs.value.v).then(vs, Fs) : zs(Ys[0][2], qs)
        } catch (Ps) {
          zs(Ys[0][3], Ps)
        }
        var qs
      }

      function vs(ss) {
        gs("next", ss)
      }

      function Fs(ss) {
        gs("throw", ss)
      }

      function zs(ss, Ms) {
        ss(Ms), Ys.shift(), Ys.length && gs(Ys[0][0], Ys[0][1])
      }
    }

    function cs(ss) {
      var Ms, qs;
      return Ms = {}, Ps("next"), Ps("throw", (function(ss) {
        throw ss
      })), Ps("return"), Ms[Symbol.iterator] = function() {
        return this
      }, Ms;

      function Ps(Ps, as) {
        Ms[Ps] = ss[Ps] ? function(Ms) {
          return (qs = !qs) ? {
            value: Ws(ss[Ps](Ms)),
            done: !1
          } : as ? as(Ms) : Ms
        } : as
      }
    }

    function Ss(ss) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Ms, qs = ss[Symbol.asyncIterator];
      return qs ? qs.call(ss) : (ss = ts(ss), Ms = {}, Ps("next"), Ps("throw"), Ps("return"), Ms[Symbol.asyncIterator] = function() {
        return this
      }, Ms);

      function Ps(qs) {
        Ms[qs] = ss[qs] && function(Ms) {
          return new Promise((function(Ps, as) {
            (function(ss, Ms, qs, Ps) {
              Promise.resolve(Ps).then((function(Ms) {
                ss({
                  value: Ms,
                  done: qs
                })
              }), Ms)
            })(Ps, as, (Ms = ss[qs](Ms)).done, Ms.value)
          }))
        }
      }
    }

    function ps(ss, Ms) {
      return Object.defineProperty ? Object.defineProperty(ss, "raw", {
        value: Ms
      }) : ss.raw = Ms, ss
    }
    var Hs = Object.create ? function(ss, Ms) {
        Object.defineProperty(ss, "default", {
          enumerable: !0,
          value: Ms
        })
      } : function(ss, Ms) {
        ss.default = Ms
      },
      Ks = function(ss) {
        return Ks = Object.getOwnPropertyNames || function(ss) {
          var Ms = [];
          for (var qs in ss) Object.prototype.hasOwnProperty.call(ss, qs) && (Ms[Ms.length] = qs);
          return Ms
        }, Ks(ss)
      };

    function ns(ss) {
      if (ss && ss.__esModule) return ss;
      var Ms = {};
      if (null != ss)
        for (var qs = Ks(ss), Ps = 0; Ps < qs.length; Ps++) "default" !== qs[Ps] && is(Ms, ss, qs[Ps]);
      return Hs(Ms, ss), Ms
    }

    function Is(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function ks(ss, Ms, qs, Ps) {
      if ("a" === qs && !Ps) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Ms ? ss !== Ms || !Ps : !Ms.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === qs ? Ps : "a" === qs ? Ps.call(ss) : Ps ? Ps.value : Ms.get(ss)
    }

    function xs(ss, Ms, qs, Ps, as) {
      if ("m" === Ps) throw new TypeError("Private method is not writable");
      if ("a" === Ps && !as) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Ms ? ss !== Ms || !as : !Ms.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Ps ? as.call(ss, qs) : as ? as.value = qs : Ms.set(ss, qs), qs
    }

    function Ls(ss, Ms) {
      if (null === Ms || "object" !== typeof Ms && "function" !== typeof Ms) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ss ? Ms === ss : ss.has(Ms)
    }

    function Ts(ss, Ms, qs) {
      if (null !== Ms && void 0 !== Ms) {
        if ("object" !== typeof Ms && "function" !== typeof Ms) throw new TypeError("Object expected.");
        var Ps, as;
        if (qs) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Ps = Ms[Symbol.asyncDispose]
        }
        if (void 0 === Ps) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Ps = Ms[Symbol.dispose], qs && (as = Ps)
        }
        if ("function" !== typeof Ps) throw new TypeError("Object not disposable.");
        as && (Ps = function() {
          try {
            as.call(this)
          } catch (ss) {
            return Promise.reject(ss)
          }
        }), ss.stack.push({
          value: Ms,
          dispose: Ps,
          async: qs
        })
      } else qs && ss.stack.push({
        async: !0
      });
      return Ms
    }
    var ls = "function" === typeof SuppressedError ? SuppressedError : function(ss, Ms, qs) {
      var Ps = new Error(qs);
      return Ps.name = "SuppressedError", Ps.error = ss, Ps.suppressed = Ms, Ps
    };

    function As(ss) {
      function Ms(Ms) {
        ss.error = ss.hasError ? new ls(Ms, ss.error, "An error was suppressed during disposal.") : Ms, ss.hasError = !0
      }
      var qs, Ps = 0;
      return function as() {
        for (; qs = ss.stack.pop();) try {
          if (!qs.async && 1 === Ps) return Ps = 0, ss.stack.push(qs), Promise.resolve().then(as);
          if (qs.dispose) {
            var Ys = qs.dispose.call(qs.value);
            if (qs.async) return Ps |= 2, Promise.resolve(Ys).then(as, (function(ss) {
              return Ms(ss), as()
            }))
          } else Ps |= 1
        } catch (bs) {
          Ms(bs)
        }
        if (1 === Ps) return ss.hasError ? Promise.reject(ss.error) : Promise.resolve();
        if (ss.hasError) throw ss.error
      }()
    }

    function fs(ss, Ms) {
      return "string" === typeof ss && /^\.\.?\//.test(ss) ? ss.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ss, qs, Ps, as, Ys) {
        return qs ? Ms ? ".jsx" : ".js" : !Ps || as && Ys ? Ps + as + "." + Ys.toLowerCase() + "js" : ss
      })) : ss
    }
    const Rs = {
      __extends: as,
      __assign: Ys,
      __rest: bs,
      __decorate: gs,
      __param: vs,
      __esDecorate: Fs,
      __runInitializers: zs,
      __propKey: Xs,
      __setFunctionName: ds,
      __metadata: os,
      __awaiter: Bs,
      __generator: Os,
      __createBinding: is,
      __exportStar: Ds,
      __values: ts,
      __read: Gs,
      __spread: Zs,
      __spreadArrays: Us,
      __spreadArray: Qs,
      __await: Ws,
      __asyncGenerator: Es,
      __asyncDelegator: cs,
      __asyncValues: Ss,
      __makeTemplateObject: ps,
      __importStar: ns,
      __importDefault: Is,
      __classPrivateFieldGet: ks,
      __classPrivateFieldSet: xs,
      __classPrivateFieldIn: Ls,
      __addDisposableResource: Ts,
      __disposeResources: As,
      __rewriteRelativeImportExtension: fs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);