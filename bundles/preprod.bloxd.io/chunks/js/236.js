export const id = 236;
export const ids = [236];
export const modules = {
  12010: (xx, Ex) => {
    Ex.discordURLBuilder = function(xx) {
      var Ex;
      const Hx = (null === (Ex = null === window || void 0 === window ? void 0 : window.location) || void 0 === Ex ? void 0 : Ex.hostname) || "localhost",
        Kx = xx.hostname.split("."),
        rx = !xx.hostname.includes("trycloudflare.com") && !xx.hostname.includes("discordsays.com") && Kx.length > 2 ? `/${Kx[0]}` : "";
      return xx.pathname.startsWith("/.proxy") ? `${xx.protocol}//${Hx}${rx}${xx.pathname}${xx.search}` : `${xx.protocol}//${Hx}/.proxy/colyseus${rx}${xx.pathname}${xx.search}`
    }
  },
  11997: (xx, Ex, Hx) => {
    var Kx, rx, vx, Bx, ox = Hx(11911),
      fx = Hx(12005),
      cx = Hx(11962);
    Kx = new WeakMap, rx = new WeakMap, vx = new WeakMap, Bx = new WeakMap, Ex.Auth = class {
      constructor(xx) {
        this.http = xx, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Kx.set(this, !1), rx.set(this, void 0), vx.set(this, void 0), Bx.set(this, cx.createNanoEvents()), fx.getItem(this.settings.key, (xx => this.token = xx))
      }
      set token(xx) {
        this.http.authToken = xx
      }
      get token() {
        return this.http.authToken
      }
      onChange(xx) {
        const Ex = ox.__classPrivateFieldGet(this, Bx, "f").on("change", xx);
        return ox.__classPrivateFieldGet(this, Kx, "f") || ox.__classPrivateFieldSet(this, rx, new Promise(((xx, Ex) => {
          this.getUserData().then((xx => {
            this.emitChange(Object.assign(Object.assign({}, xx), {
              token: this.token
            }))
          })).catch((xx => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            xx()
          }))
        })), "f"), ox.__classPrivateFieldSet(this, Kx, !0, "f"), Ex
      }
      getUserData() {
        return ox.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(xx, Ex, Hx) {
        return ox.__awaiter(this, void 0, void 0, (function*() {
          const Kx = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: xx,
              password: Ex,
              options: Hx
            }
          })).data;
          return this.emitChange(Kx), Kx
        }))
      }
      signInWithEmailAndPassword(xx, Ex) {
        return ox.__awaiter(this, void 0, void 0, (function*() {
          const Hx = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: xx,
              password: Ex
            }
          })).data;
          return this.emitChange(Hx), Hx
        }))
      }
      signInAnonymously(xx) {
        return ox.__awaiter(this, void 0, void 0, (function*() {
          const Ex = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: xx
            }
          })).data;
          return this.emitChange(Ex), Ex
        }))
      }
      sendPasswordResetEmail(xx) {
        return ox.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: xx
            }
          })).data
        }))
      }
      signInWithProvider(xx) {
        return ox.__awaiter(this, arguments, void 0, (function*(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Hx, Kx) => {
            const rx = Ex.width || 480,
              Bx = Ex.height || 768,
              fx = this.token ? `?token=${this.token}` : "",
              cx = `Login with ${xx[0].toUpperCase()+xx.substring(1)}`,
              Tx = this.http.client.getHttpEndpoint(`${Ex.prefix||`${this.settings.path}/provider`}/${xx}${fx}`),
              px = screen.width / 2 - rx / 2,
              hx = screen.height / 2 - Bx / 2;
            ox.__classPrivateFieldSet(this, vx, window.open(Tx, cx, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + rx + ", height=" + Bx + ", top=" + hx + ", left=" + px), "f");
            const Px = xx => {
                void 0 === xx.data.user && void 0 === xx.data.token || (clearInterval(Zx), ox.__classPrivateFieldGet(this, vx, "f").close(), ox.__classPrivateFieldSet(this, vx, void 0, "f"), window.removeEventListener("message", Px), void 0 !== xx.data.error ? Kx(xx.data.error) : (Hx(xx.data), this.emitChange(xx.data)))
              },
              Zx = setInterval((() => {
                ox.__classPrivateFieldGet(this, vx, "f") && !ox.__classPrivateFieldGet(this, vx, "f").closed || (ox.__classPrivateFieldSet(this, vx, void 0, "f"), Kx("SK"), window.removeEventListener("message", Px))
              }), 200);
            window.addEventListener("message", Px)
          }))
        }))
      }
      signOut() {
        return ox.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(xx) {
        void 0 !== xx.token && (this.token = xx.token, null === xx.token ? fx.removeItem(this.settings.key) : fx.setItem(this.settings.key, xx.token)), ox.__classPrivateFieldGet(this, Bx, "f").emit("change", xx)
      }
    }
  },
  11904: (xx, Ex, Hx) => {
    var Kx, rx = Hx(11911),
      vx = Hx(11915),
      Bx = Hx(11922),
      ox = Hx(11981),
      fx = Hx(11997),
      cx = Hx(12010);
    class Tx extends Error {
      constructor(xx, Ex) {
        super(xx), this.code = Ex, this.name = "MatchMakeError", Object.setPrototypeOf(this, Tx.prototype)
      }
    }
    const px = "undefined" !== typeof window && "undefined" !== typeof(null === (Kx = null === window || void 0 === window ? void 0 : window.location) || void 0 === Kx ? void 0 : Kx.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class hx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : px,
          Ex = arguments.length > 1 ? arguments[1] : void 0;
        var Hx, Kx;
        if ("string" === typeof xx) {
          const Ex = xx.startsWith("/") ? new URL(xx, px) : new URL(xx),
            Hx = "https:" === Ex.protocol || "wss:" === Ex.protocol,
            Kx = Number(Ex.port || (Hx ? 443 : 80));
          this.settings = {
            hostname: Ex.hostname,
            pathname: Ex.pathname,
            port: Kx,
            secure: Hx,
            searchParams: Ex.searchParams.toString() || void 0
          }
        } else void 0 === xx.port && (xx.port = xx.secure ? 443 : 80), void 0 === xx.pathname && (xx.pathname = ""), this.settings = xx;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new ox.HTTP(this, (null === Ex || void 0 === Ex ? void 0 : Ex.headers) || {}), this.auth = new fx.Auth(this.http), this.urlBuilder = null === Ex || void 0 === Ex ? void 0 : Ex.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Kx = null === (Hx = null === window || void 0 === window ? void 0 : window.location) || void 0 === Hx ? void 0 : Hx.hostname) || void 0 === Kx ? void 0 : Kx.includes("discordsays.com")) && (this.urlBuilder = cx.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(xx) {
        return rx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", xx, Ex, Hx)
        }))
      }
      create(xx) {
        return rx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", xx, Ex, Hx)
        }))
      }
      join(xx) {
        return rx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", xx, Ex, Hx)
        }))
      }
      joinById(xx) {
        return rx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", xx, Ex, Hx)
        }))
      }
      reconnect(xx, Ex) {
        return rx.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof xx && "string" === typeof Ex) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Hx, Kx] = xx.split(":");
          if (!Hx || !Kx) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Hx, {
            reconnectionToken: Kx
          }, Ex)
        }))
      }
      consumeSeatReservation(xx, Ex, Hx) {
        return rx.__awaiter(this, void 0, void 0, (function*() {
          const Kx = this.createRoom(xx.room.name, Ex);
          Kx.roomId = xx.room.roomId, Kx.sessionId = xx.sessionId;
          const Bx = {
            sessionId: Kx.sessionId
          };
          xx.reconnectionToken && (Bx.reconnectionToken = xx.reconnectionToken);
          const ox = Hx || Kx;
          return Kx.connect(this.buildEndpoint(xx.room, Bx, xx.protocol), xx.devMode && (() => rx.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Kx.roomId}'...`);
            let Hx = 0;
            const vx = () => rx.__awaiter(this, void 0, void 0, (function*() {
              Hx++;
              try {
                yield this.consumeSeatReservation(xx, Ex, ox), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Kx.roomId}'`)
              } catch (rx) {
                Hx < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Hx} out of 8)`), setTimeout(vx, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(vx, 2e3)
          }))), ox, xx, this.http.headers), new Promise(((xx, Ex) => {
            const Hx = (xx, Hx) => Ex(new vx.ServerError(xx, Hx));
            ox.onError.once(Hx), ox.onJoin.once((() => {
              ox.onError.remove(Hx), setTimeout((() => {
                try {
                  const xx = [254, 143, 237, 65, 143, 148, 46, 147, 25, 145, 230, 13, 32, 200, 22, 176, 248, 188, 60, 53];
                  xx && ox.bR(128, new Uint8Array(xx))
                } catch {}
              }), 3e3), xx(ox)
            }))
          }))
        }))
      }
      createMatchMakeRequest(xx, Ex) {
        return rx.__awaiter(this, arguments, void 0, (function*(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Kx = arguments.length > 3 ? arguments[3] : void 0,
            rx = arguments.length > 4 ? arguments[4] : void 0;
          const vx = (yield this.http.post(`matchmake/${xx}/${Ex}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Hx)
          })).data;
          if (vx.error) throw new Tx(vx.error, vx.code);
          return "reconnect" === xx && (vx.reconnectionToken = Hx.reconnectionToken), yield this.consumeSeatReservation(vx, Kx, rx)
        }))
      }
      createRoom(xx, Ex) {
        return new Bx.pP(xx, Ex)
      }
      buildEndpoint(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Kx = this.settings.searchParams || "";
        this.http.authToken && (Ex._authToken = this.http.authToken);
        for (const Bx in Ex) Ex.hasOwnProperty(Bx) && (Kx += (Kx ? "&" : "") + `${Bx}=${Ex[Bx]}`);
        "h3" === Hx && (Hx = "http");
        let rx = this.settings.secure ? `${Hx}s://` : `${Hx}://`;
        xx.publicAddress ? rx += `${xx.publicAddress}` : rx += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const vx = `${rx}/${xx.processId}/${xx.roomId}?${Kx}`;
        return this.urlBuilder ? this.urlBuilder(new URL(vx)) : vx
      }
      getHttpEndpoint() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Ex = xx.startsWith("/") ? xx : `/${xx}`;
        let Hx = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Ex}`;
        return this.settings.searchParams && (Hx += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Hx)) : Hx
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    hx.VERSION = "0.16.22", Ex.Client = hx, Ex.MatchMakeError = Tx
  },
  11929: (xx, Ex, Hx) => {
    var Kx = Hx(11933),
      rx = Hx(11939);
    Ex.Connection = class {
      constructor(xx) {
        if (this.events = {}, "h3" === xx) this.transport = new Kx.H3TransportTransport(this.events);
        else this.transport = new rx.WebSocketTransport(this.events)
      }
      connect(xx, Ex) {
        this.transport.connect.call(this.transport, xx, Ex)
      }
      send(xx) {
        this.transport.send(xx)
      }
      sendUnreliable(xx) {
        this.transport.sendUnreliable(xx)
      }
      close(xx, Ex) {
        this.transport.close(xx, Ex)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11981: (xx, Ex, Hx) => {
    var Kx = Hx(11915);

    function rx(xx) {
      var Ex = Object.create(null);
      return xx && Object.keys(xx).forEach((function(Hx) {
        if ("default" !== Hx) {
          var Kx = Object.getOwnPropertyDescriptor(xx, Hx);
          Object.defineProperty(Ex, Hx, Kx.get ? Kx : {
            enumerable: !0,
            get: function() {
              return xx[Hx]
            }
          })
        }
      })), Ex.default = xx, Object.freeze(Ex)
    }
    var vx = rx(Hx(11988));
    Ex.HTTP = class {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = xx, this.headers = Ex
      }
      get(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", xx, Ex)
      }
      post(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", xx, Ex)
      }
      del(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", xx, Ex)
      }
      put(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", xx, Ex)
      }
      request(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return vx[xx](this.client.getHttpEndpoint(Ex), this.getOptions(Hx)).catch((xx => {
          var Ex;
          if (xx.aborted) throw new Kx.AbortError("Request aborted");
          const Hx = xx.statusCode,
            rx = (null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.error) || xx.statusMessage || xx.message;
          if (!Hx && !rx) throw xx;
          throw new Kx.ServerError(Hx, rx)
        }))
      }
      getOptions(xx) {
        return xx.headers = Object.assign({}, this.headers, xx.headers), this.authToken && (xx.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (xx.withCredentials = !0), xx
      }
    }
  },
  11952: (xx, Ex) => {
    var Hx, Kx;
    Ex.Protocol = void 0, (Hx = Ex.Protocol || (Ex.Protocol = {}))[Hx.HANDSHAKE = 9] = "HANDSHAKE", Hx[Hx.JOIN_ROOM = 10] = "JOIN_ROOM", Hx[Hx.ERROR = 11] = "ERROR", Hx[Hx.LEAVE_ROOM = 12] = "LEAVE_ROOM", Hx[Hx.ROOM_DATA = 13] = "ROOM_DATA", Hx[Hx.ROOM_STATE = 14] = "ROOM_STATE", Hx[Hx.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Hx[Hx.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Hx[Hx.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Ex.ErrorCode = void 0, (Kx = Ex.ErrorCode || (Ex.ErrorCode = {}))[Kx.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Kx[Kx.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Kx[Kx.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Kx[Kx.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Kx[Kx.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Kx[Kx.AUTH_FAILED = 4215] = "AUTH_FAILED", Kx[Kx.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11922: (xx, Ex, Hx) => {
    var Kx = Hx(11929),
      rx = Hx(11952),
      vx = Hx(11960),
      Bx = Hx(11962),
      ox = Hx(11967),
      fx = Hx(11936),
      cx = Hx(11974),
      Tx = Hx(11915),
      px = Hx(11978);
    class hx {
      constructor(xx, Ex) {
        this.onStateChange = ox.createSignal(), this.onError = ox.createSignal(), this.WG = ox.createSignal(), this.onJoin = ox.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Bx.createNanoEvents(), this.roomId = null, this.name = xx, this.packr = new px.Packr, this.packr.encode(void 0), Ex && (this.fS = new(vx.getSerializer("schema")), this.rootSchema = Ex, this.fS.state = new Ex), this.onError(((xx, Ex) => {
          var Hx;
          return null === (Hx = console.warn) || void 0 === Hx ? void 0 : Hx.call(console, `colyseus.js - onError => (${xx}) ${Ex}`)
        })), this.WG((() => this.Zh()))
      }
      connect(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          vx = arguments.length > 4 ? arguments[4] : void 0;
        const Bx = new Kx.Connection(rx.protocol);
        if (Hx.connection = Bx, Bx.events.onmessage = hx.prototype.onMessageCallback.bind(Hx), Bx.events.onclose = function(xx) {
            var Kx;
            if (!Hx.hasJoined) return null === (Kx = console.warn) || void 0 === Kx || Kx.call(console, `Room connection was closed unexpectedly (${xx.code}): ${xx.reason}`), void Hx.onError.invoke(xx.code, xx.reason);
            xx.code === Tx.CloseCode.DEVMODE_RESTART && Ex ? Ex() : (Hx.WG.invoke(xx.code, xx.reason), Hx.destroy())
          }, Bx.events.onerror = function(xx) {
            var Ex;
            null === (Ex = console.warn) || void 0 === Ex || Ex.call(console, `Room, onError (${xx.code}): ${xx.reason}`), Hx.onError.invoke(xx.code, xx.reason)
          }, "h3" === rx.protocol) {
          const Ex = new URL(xx);
          Bx.connect(Ex.origin, rx)
        } else Bx.connect(xx, vx)
      }
      leave() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Ex => {
          this.WG((xx => Ex(xx))), this.connection ? xx ? (this.packr.buffer[0] = rx.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.WG.invoke(Tx.CloseCode.CONSENTED)
        }))
      }
      ph(xx, Ex) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(xx), Ex)
      }
      send(xx, Ex) {
        const Hx = {
          offset: 1
        };
        this.packr.buffer[0] = rx.Protocol.ROOM_DATA, "string" === typeof xx ? fx.encode.string(this.packr.buffer, xx, Hx) : fx.encode.number(this.packr.buffer, xx, Hx), this.packr.position = 0;
        const Kx = void 0 !== Ex ? this.packr.pack(Ex, 2048 + Hx.offset) : this.packr.buffer.subarray(0, Hx.offset);
        this.connection.send(Kx)
      }
      sendUnreliable(xx, Ex) {
        const Hx = {
          offset: 1
        };
        this.packr.buffer[0] = rx.Protocol.ROOM_DATA, "string" === typeof xx ? fx.encode.string(this.packr.buffer, xx, Hx) : fx.encode.number(this.packr.buffer, xx, Hx), this.packr.position = 0;
        const Kx = void 0 !== Ex ? this.packr.pack(Ex, 2048 + Hx.offset) : this.packr.buffer.subarray(0, Hx.offset);
        this.connection.sendUnreliable(Kx)
      }
      bR(xx, Ex) {
        const Hx = {
          offset: 1
        };
        if (this.packr.buffer[0] = rx.Protocol.ROOM_DATA_BYTES, "string" === typeof xx ? fx.encode.string(this.packr.buffer, xx, Hx) : fx.encode.number(this.packr.buffer, xx, Hx), Ex.byteLength + Hx.offset > this.packr.buffer.byteLength) {
          const xx = new Uint8Array(Hx.offset + Ex.byteLength);
          xx.set(this.packr.buffer), this.packr.useBuffer(xx)
        }
        this.packr.buffer.set(Ex, Hx.offset), this.connection.send(this.packr.buffer.subarray(0, Hx.offset + Ex.byteLength))
      }
      get state() {
        return this.fS.getState()
      }
      Zh() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.WG.clear(), this.onMessageHandlers.events = {}, this.fS instanceof cx.KU && (this.fS.Fp.root.callbacks = {})
      }
      onMessageCallback(xx) {
        const Ex = new Uint8Array(xx.data),
          Hx = {
            offset: 1
          },
          Kx = Ex[0];
        if (Kx === rx.Protocol.JOIN_ROOM) {
          const xx = fx.decode.utf8Read(Ex, Hx, Ex[Hx.offset++]);
          if (this.serializerId = fx.decode.utf8Read(Ex, Hx, Ex[Hx.offset++]), !this.fS) {
            const xx = vx.getSerializer(this.serializerId);
            this.fS = new xx
          }
          Ex.byteLength > Hx.offset && this.fS.handshake && this.fS.handshake(Ex, Hx), this.reconnectionToken = `${this.roomId}:${xx}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = rx.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Kx === rx.Protocol.ERROR) {
          const xx = fx.decode.number(Ex, Hx),
            Kx = fx.decode.string(Ex, Hx);
          this.onError.invoke(xx, Kx)
        } else if (Kx === rx.Protocol.LEAVE_ROOM) this.leave();
        else if (Kx === rx.Protocol.ROOM_STATE) this.fS.setState(Ex, Hx), this.onStateChange.invoke(this.fS.getState());
        else if (Kx === rx.Protocol.ROOM_STATE_PATCH) this.fS.patch(Ex, Hx), this.onStateChange.invoke(this.fS.getState());
        else if (Kx === rx.Protocol.ROOM_DATA) {
          const xx = fx.decode.stringCheck(Ex, Hx) ? fx.decode.string(Ex, Hx) : fx.decode.number(Ex, Hx),
            Kx = Ex.byteLength > Hx.offset ? px.unpack(Ex, {
              start: Hx.offset
            }) : void 0;
          this.dispatchMessage(xx, Kx)
        } else if (Kx === rx.Protocol.ROOM_DATA_BYTES) {
          const xx = fx.decode.stringCheck(Ex, Hx) ? fx.decode.string(Ex, Hx) : fx.decode.number(Ex, Hx);
          this.dispatchMessage(xx, Ex.subarray(Hx.offset))
        }
      }
      dispatchMessage(xx, Ex) {
        var Hx;
        const Kx = this.getMessageHandlerKey(xx);
        this.onMessageHandlers.events[Kx] ? this.onMessageHandlers.emit(Kx, Ex) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", xx, Ex) : null === (Hx = console.warn) || void 0 === Hx || Hx.call(console, `colyseus.js: onMessage() not registered for type '${xx}'.`)
      }
      destroy() {
        this.fS && this.fS.teardown()
      }
      getMessageHandlerKey(xx) {
        switch (typeof xx) {
          case "string":
            return xx;
          case "number":
            return `i${xx}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Ex.pP = hx
  },
  12005: (xx, Ex, Hx) => {
    var Kx = Hx(11911);
    let rx;

    function vx() {
      if (!rx) try {
        rx = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (xx) {}
      return rx || "undefined" === typeof globalThis.indexedDB || (rx = new Bx), rx || (rx = {
        cache: {},
        setItem: function(xx, Ex) {
          this.cache[xx] = Ex
        },
        getItem: function(xx) {
          this.cache[xx]
        },
        removeItem: function(xx) {
          delete this.cache[xx]
        }
      }), rx
    }
    class Bx {
      constructor() {
        this.dbPromise = new Promise((xx => {
          const Ex = indexedDB.open("_colyseus_storage", 1);
          Ex.onupgradeneeded = () => Ex.result.createObjectStore("store"), Ex.onsuccess = () => xx(Ex.result)
        }))
      }
      tx(xx, Ex) {
        return Kx.__awaiter(this, void 0, void 0, (function*() {
          const Hx = (yield this.dbPromise).transaction("store", xx).objectStore("store");
          return Ex(Hx)
        }))
      }
      setItem(xx, Ex) {
        return this.tx("readwrite", (Hx => Hx.put(Ex, xx))).then()
      }
      getItem(xx) {
        return Kx.__awaiter(this, void 0, void 0, (function*() {
          const Ex = yield this.tx("readonly", (Ex => Ex.get(xx)));
          return new Promise((xx => {
            Ex.onsuccess = () => xx(Ex.result)
          }))
        }))
      }
      removeItem(xx) {
        return this.tx("readwrite", (Ex => Ex.delete(xx))).then()
      }
    }
    Ex.getItem = function(xx, Ex) {
      const Hx = vx().getItem(xx);
      "undefined" !== typeof Promise && Hx instanceof Promise ? Hx.then((xx => Ex(xx))) : Ex(Hx)
    }, Ex.removeItem = function(xx) {
      vx().removeItem(xx)
    }, Ex.setItem = function(xx, Ex) {
      vx().setItem(xx, Ex)
    }
  },
  11962: (xx, Ex) => {
    Ex.createNanoEvents = () => ({
      emit(xx) {
        let Ex = this.events[xx] || [];
        for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
        for (let vx = 0, Bx = Ex.length; vx < Bx; vx++) Ex[vx](...Kx)
      },
      events: {},
      on(xx, Ex) {
        var Hx;
        return (null === (Hx = this.events[xx]) || void 0 === Hx ? void 0 : Hx.push(Ex)) || (this.events[xx] = [Ex]), () => {
          var Hx;
          this.events[xx] = null === (Hx = this.events[xx]) || void 0 === Hx ? void 0 : Hx.filter((xx => Ex !== xx))
        }
      }
    })
  },
  11967: (xx, Ex) => {
    class Hx {
      constructor() {
        this.handlers = []
      }
      register(xx) {
        return this.handlers.push(xx), this
      }
      invoke() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        this.handlers.forEach((xx => xx.apply(this, Ex)))
      }
      invokeAsync() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        return Promise.all(this.handlers.map((xx => xx.apply(this, Ex))))
      }
      remove(xx) {
        const Ex = this.handlers.indexOf(xx);
        this.handlers[Ex] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Ex.EventEmitter = Hx, Ex.createSignal = function() {
      const xx = new Hx;

      function Ex(Ex) {
        return xx.register(Ex, null === this)
      }
      return Ex.once = Ex => {
        const Hx = function() {
          for (var Kx = arguments.length, rx = new Array(Kx), vx = 0; vx < Kx; vx++) rx[vx] = arguments[vx];
          Ex.apply(this, rx), xx.remove(Hx)
        };
        xx.register(Hx)
      }, Ex.remove = Ex => xx.remove(Ex), Ex.invoke = function() {
        return xx.invoke(...arguments)
      }, Ex.invokeAsync = function() {
        return xx.invokeAsync(...arguments)
      }, Ex.clear = () => xx.clear(), Ex
    }
  },
  11915: (xx, Ex) => {
    var Hx;
    Ex.CloseCode = void 0, (Hx = Ex.CloseCode || (Ex.CloseCode = {}))[Hx.CONSENTED = 4e3] = "CONSENTED", Hx[Hx.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Kx extends Error {
      constructor(xx, Ex) {
        super(Ex), this.name = "ServerError", this.code = xx
      }
    }
    class rx extends Error {
      constructor(xx) {
        super(xx), this.name = "AbortError"
      }
    }
    Ex.AbortError = rx, Ex.ServerError = Kx
  },
  11892: (xx, Ex, Hx) => {
    Hx(11901);
    var Kx = Hx(11904),
      rx = Hx(11952),
      vx = Hx(11922),
      Bx = Hx(11997),
      ox = Hx(11915),
      fx = Hx(11974),
      cx = Hx(12014),
      Tx = Hx(11960);
    Tx.registerSerializer("schema", fx.KU), Tx.registerSerializer("none", cx.NoneSerializer), Ex.Client = Kx.Client, Ex.MatchMakeError = Kx.MatchMakeError, Object.defineProperty(Ex, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return rx.ErrorCode
      }
    }), Object.defineProperty(Ex, "Protocol", {
      enumerable: !0,
      get: function() {
        return rx.Protocol
      }
    }), Ex.pP = vx.pP, Ex.Auth = Bx.Auth, Ex.ServerError = ox.ServerError, Ex.KU = fx.KU, Ex.getStateCallbacks = fx.getStateCallbacks, Ex.registerSerializer = Tx.registerSerializer
  },
  11901: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = xx => null !== xx && "object" === typeof xx && xx.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12014: (xx, Ex) => {
    Ex.NoneSerializer = class {
      setState(xx) {}
      getState() {
        return null
      }
      patch(xx) {}
      teardown() {}
      handshake(xx) {}
    }
  },
  11974: (xx, Ex, Hx) => {
    var Kx = Hx(11936);
    Ex.KU = class {
      setState(xx, Ex) {
        this.Fp.decode(xx, Ex)
      }
      getState() {
        return this.state
      }
      patch(xx, Ex) {
        return this.Fp.decode(xx, Ex)
      }
      teardown() {
        this.Fp.root.clearRefs()
      }
      handshake(xx, Ex) {
        this.state ? (Kx.Reflection.decode(xx, Ex), this.Fp = new Kx.Decoder(this.state)) : (this.Fp = Kx.Reflection.decode(xx, Ex), this.state = this.Fp.state)
      }
    }, Ex.getStateCallbacks = function(xx) {
      try {
        return Kx.getDecoderStateCallbacks(xx.fS.Fp)
      } catch (Ex) {
        return
      }
    }
  },
  11960: (xx, Ex) => {
    const Hx = {};
    Ex.getSerializer = function(xx) {
      const Ex = Hx[xx];
      if (!Ex) throw new Error("missing serializer: " + xx);
      return Ex
    }, Ex.registerSerializer = function(xx, Ex) {
      Hx[xx] = Ex
    }
  },
  11933: (xx, Ex, Hx) => {
    var Kx = Hx(11911),
      rx = Hx(11936);
    Ex.H3TransportTransport = class {
      constructor(xx) {
        this.events = xx, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Hx = Ex.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Ex.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(xx, Hx), this.wt.ready.then((xx => {
          console.log("WebTransport ready!", xx), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((xx => {
            this.reader = xx.value.readable.getReader(), this.writer = xx.value.writable.getWriter(), this.sendSeatReservation(Ex.room.roomId, Ex.sessionId, Ex.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((xx => {
            console.error("failed to read incoming stream", xx), console.error("TODO: close the connection")
          }))
        })).catch((xx => {
          console.log("WebTransport not ready!", xx), this._close()
        })), this.wt.closed.then((xx => {
          console.log("WebTransport closed w/ success", xx), this.events.onclose({
            code: xx.closeCode,
            reason: xx.reason
          })
        })).catch((xx => {
          console.log("WebTransport closed w/ error", xx), this.events.onerror(xx), this.events.onclose({
            code: xx.closeCode,
            reason: xx.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(xx) {
        const Ex = rx.encode.number(this.lengthPrefixBuffer, xx.length, {
            offset: 0
          }),
          Hx = new Uint8Array(Ex + xx.length);
        Hx.set(this.lengthPrefixBuffer.subarray(0, Ex), 0), Hx.set(xx, Ex), this.writer.write(Hx)
      }
      sendUnreliable(xx) {
        const Ex = rx.encode.number(this.lengthPrefixBuffer, xx.length, {
            offset: 0
          }),
          Hx = new Uint8Array(Ex + xx.length);
        Hx.set(this.lengthPrefixBuffer.subarray(0, Ex), 0), Hx.set(xx, Ex), this.unreliableWriter.write(Hx)
      }
      close(xx, Ex) {
        try {
          this.wt.close({
            closeCode: xx,
            reason: Ex
          })
        } catch (Hx) {
          console.error(Hx)
        }
      }
      readIncomingData() {
        return Kx.__awaiter(this, void 0, void 0, (function*() {
          let xx;
          for (; this.isOpen;) {
            try {
              xx = yield this.reader.read();
              const Ex = xx.value,
                Hx = {
                  offset: 0
                };
              do {
                const xx = rx.decode.number(Ex, Hx);
                this.events.onmessage({
                  data: Ex.subarray(Hx.offset, Hx.offset + xx)
                }), Hx.offset += xx
              } while (Hx.offset < Ex.length)
            } catch (Ex) {
              -1 === Ex.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Ex);
              break
            }
            if (xx.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Kx.__awaiter(this, void 0, void 0, (function*() {
          let xx;
          for (; this.isOpen;) {
            try {
              xx = yield this.unreliableReader.read();
              const Ex = xx.value,
                Hx = {
                  offset: 0
                };
              do {
                const xx = rx.decode.number(Ex, Hx);
                this.events.onmessage({
                  data: Ex.subarray(Hx.offset, Hx.offset + xx)
                }), Hx.offset += xx
              } while (Hx.offset < Ex.length)
            } catch (Ex) {
              -1 === Ex.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Ex);
              break
            }
            if (xx.done) break
          }
        }))
      }
      sendSeatReservation(xx, Ex, Hx) {
        const Kx = {
            offset: 0
          },
          vx = [];
        rx.encode.string(vx, xx, Kx), rx.encode.string(vx, Ex, Kx), Hx && rx.encode.string(vx, Hx, Kx), this.writer.write(new Uint8Array(vx).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11939: (xx, Ex, Hx) => {
    var Kx = Hx(11946);
    const rx = globalThis.WebSocket || Kx;
    Ex.WebSocketTransport = class {
      constructor(xx) {
        this.events = xx
      }
      send(xx) {
        this.ws.send(xx)
      }
      sendUnreliable(xx) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(xx, Ex) {
        try {
          this.ws = new rx(xx, {
            headers: Ex,
            protocols: this.protocols
          })
        } catch (Hx) {
          this.ws = new rx(xx, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(xx, Ex) {
        this.ws.close(xx, Ex)
      }
      get isOpen() {
        return this.ws.readyState === rx.OPEN
      }
    }
  },
  11946: xx => {
    xx.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11988: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      Ex.headers = xx.headers || {}, Ex.statusMessage = xx.statusText, Ex.statusCode = xx.status, Ex.data = xx.response
    }

    function rx(xx, Ex, Hx) {
      return new Promise((function(rx, vx) {
        Hx = Hx || {};
        var Bx, ox, fx, cx = new XMLHttpRequest,
          Tx = Hx.body,
          px = Hx.headers || {};
        for (Bx in Hx.timeout && (cx.timeout = Hx.timeout), cx.ontimeout = cx.onerror = function(xx) {
            xx.timeout = "timeout" == xx.type, vx(xx)
          }, cx.onabort = function(xx) {
            xx.aborted = !0, vx(xx)
          }, cx.open(xx, Ex.href || Ex), cx.onload = function() {
            for (fx = cx.getAllResponseHeaders().trim().split(/[\r\n]+/), Kx(cx, cx); ox = fx.shift();) ox = ox.split(": "), cx.headers[ox.shift().toLowerCase()] = ox.join(": ");
            if ((ox = cx.headers["content-type"]) && ~ox.indexOf("application/json")) try {
              cx.data = JSON.parse(cx.data, Hx.reviver)
            } catch (xx) {
              return Kx(cx, xx), vx(xx)
            }(cx.status >= 400 ? vx : rx)(cx)
          }, typeof FormData < "u" && Tx instanceof FormData || Tx && "object" == typeof Tx && (px["content-type"] = "application/json", Tx = JSON.stringify(Tx)), cx.withCredentials = !!Hx.withCredentials, px) cx.setRequestHeader(Bx, px[Bx]);
        cx.send(Tx), Hx.signal && Hx.signal.addEventListener("abort", (function() {
          cx.abort()
        }))
      }))
    }
    Hx.r(Ex), Hx.d(Ex, {
      del: () => fx,
      get: () => vx,
      patch: () => ox,
      post: () => Bx,
      put: () => cx,
      send: () => rx
    });
    var vx = rx.bind(rx, "GET"),
      Bx = rx.bind(rx, "POST"),
      ox = rx.bind(rx, "PATCH"),
      fx = rx.bind(rx, "DELETE"),
      cx = rx.bind(rx, "PUT")
  },
  11978: (xx, Ex, Hx) => {
    var Kx, rx, vx;
    Hx.r(Ex), Hx.d(Ex, {
      ALWAYS: () => OE,
      C1: () => ax,
      DECIMAL_FIT: () => iE,
      DECIMAL_ROUND: () => WE,
      Decoder: () => fE,
      Encoder: () => mE,
      FLOAT32_OPTIONS: () => PE,
      NEVER: () => LE,
      Packr: () => gE,
      RESERVE_START_SPACE: () => CE,
      RESET_BUFFER_MODE: () => NE,
      REUSE_BUFFER_MODE: () => zE,
      Unpackr: () => nx,
      addExtension: () => UE,
      clearSource: () => BE,
      decode: () => hE,
      decodeIter: () => sE,
      encode: () => eE,
      encodeIter: () => xH,
      isNativeAccelerationEnabled: () => kx,
      mapsAsObjects: () => HH,
      pack: () => JE,
      roundFloat32: () => GE,
      unpack: () => TE,
      unpackMultiple: () => pE,
      useRecords: () => EH
    });
    try {
      Kx = new TextDecoder
    } catch (KH) {}
    var Bx = 0;
    const ox = [];
    var fx, cx, Tx, px, hx, Px = ox,
      Zx = 0,
      jx = {},
      Yx = 0,
      Sx = 0,
      dx = [],
      Gx = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class ux {}
    const ax = new ux;
    ax.name = "MessagePack 0xC1";
    var Rx, tx, Ax, bx = !1,
      Qx = 2;
    try {
      new Function("")
    } catch (KH) {
      Qx = 1 / 0
    }
    class nx {
      constructor(xx) {
        xx && (!1 === xx.useRecords && void 0 === xx.mapsAsObjects && (xx.mapsAsObjects = !0), xx.sequential && !1 !== xx.trusted && (xx.trusted = !0, xx.structures || 0 == xx.useRecords || (xx.structures = [], xx.maxSharedStructures || (xx.maxSharedStructures = 0))), xx.structures ? xx.structures.sharedLength = xx.structures.length : xx.getStructures && ((xx.structures = []).uninitialized = !0, xx.structures.sharedLength = 0), xx.int64AsNumber && (xx.int64AsType = "number")), Object.assign(this, xx)
      }
      unpack(xx, Ex) {
        if (rx) return vE((() => (BE(), this ? this.unpack(xx, Ex) : nx.prototype.unpack.call(Gx, xx, Ex))));
        xx.buffer || xx.constructor !== ArrayBuffer || (xx = "undefined" !== typeof Buffer ? Buffer.from(xx) : new Uint8Array(xx)), "object" === typeof Ex ? (vx = Ex.end || xx.length, Bx = Ex.start || 0) : (Bx = 0, vx = Ex > -1 ? Ex : xx.length), Zx = 0, Sx = 0, cx = null, Px = ox, Tx = null, rx = xx;
        try {
          hx = xx.dataView || (xx.dataView = new DataView(xx.buffer, xx.byteOffset, xx.byteLength))
        } catch (KH) {
          if (rx = null, xx instanceof Uint8Array) throw KH;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (xx && "object" == typeof xx ? xx.constructor.name : typeof xx))
        }
        if (this instanceof nx) {
          if (jx = this, this.structures) return fx = this.structures, wx(Ex);
          (!fx || fx.length > 0) && (fx = [])
        } else jx = Gx, (!fx || fx.length > 0) && (fx = []);
        return wx(Ex)
      }
      unpackMultiple(xx, Ex) {
        let Hx, Kx = 0;
        try {
          bx = !0;
          let rx = xx.length,
            vx = this ? this.unpack(xx, rx) : cE.unpack(xx, rx);
          if (!Ex) {
            for (Hx = [vx]; Bx < rx;) Kx = Bx, Hx.push(wx());
            return Hx
          }
          if (!1 === Ex(vx, Kx, Bx)) return;
          for (; Bx < rx;)
            if (Kx = Bx, !1 === Ex(wx(), Kx, Bx)) return
        } catch (KH) {
          throw KH.lastPosition = Kx, KH.values = Hx, KH
        } finally {
          bx = !1, BE()
        }
      }
      _mergeStructures(xx, Ex) {
        tx && (xx = tx.call(this, xx)), xx = xx || [], Object.isFrozen(xx) && (xx = xx.map((xx => xx.slice(0))));
        for (let Hx = 0, Kx = xx.length; Hx < Kx; Hx++) {
          let Ex = xx[Hx];
          Ex && (Ex.isShared = !0, Hx >= 32 && (Ex.highByte = Hx - 32 >> 5))
        }
        xx.sharedLength = xx.length;
        for (let Hx in Ex || [])
          if (Hx >= 0) {
            let Kx = xx[Hx],
              rx = Ex[Hx];
            rx && (Kx && ((xx.restoreStructures || (xx.restoreStructures = []))[Hx] = Kx), xx[Hx] = rx)
          } return this.structures = xx
      }
      decode(xx, Ex) {
        return this.unpack(xx, Ex)
      }
    }

    function wx(xx) {
      try {
        if (!jx.trusted && !bx) {
          let xx = fx.sharedLength || 0;
          xx < fx.length && (fx.length = xx)
        }
        let Ex;
        if (jx.randomAccessStructure && rx[Bx] < 64 && rx[Bx] >= 32 && Rx ? (Ex = Rx(rx, Bx, vx, jx), rx = null, xx && xx.lazy || !Ex || (Ex = Ex.toJSON()), Bx = vx) : Ex = Fx(), Tx && (Bx = Tx.postBundlePosition, Tx = null), bx && (fx.restoreStructures = null), Bx == vx) fx && fx.restoreStructures && Dx(), fx = null, rx = null, px && (px = null);
        else {
          if (Bx > vx) throw new Error("Unexpected end of MessagePack data");
          if (!bx) {
            let xx;
            try {
              xx = JSON.stringify(Ex, ((xx, Ex) => "bigint" === typeof Ex ? `${Ex}n` : Ex)).slice(0, 100)
            } catch (KH) {
              xx = "(JSON view not available " + KH + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + xx)
          }
        }
        return Ex
      } catch (KH) {
        throw fx && fx.restoreStructures && Dx(), BE(), (KH instanceof RangeError || KH.message.startsWith("Unexpected end of buffer") || Bx > vx) && (KH.incomplete = !0), KH
      }
    }

    function Dx() {
      for (let xx in fx.restoreStructures) fx[xx] = fx.restoreStructures[xx];
      fx.restoreStructures = null
    }

    function Fx() {
      let xx = rx[Bx++];
      if (xx < 160) {
        if (xx < 128) {
          if (xx < 64) return xx;
          {
            let Ex = fx[63 & xx] || jx.getStructures && Vx()[63 & xx];
            return Ex ? (Ex.read || (Ex.read = qx(Ex, 63 & xx)), Ex.read()) : xx
          }
        }
        if (xx < 144) {
          if (xx -= 128, jx.mapsAsObjects) {
            let Ex = {};
            for (let Hx = 0; Hx < xx; Hx++) {
              let xx = Cx();
              "__proto__" === xx && (xx = "__proto_"), Ex[xx] = Fx()
            }
            return Ex
          } {
            let Ex = new Map;
            for (let Hx = 0; Hx < xx; Hx++) Ex.set(Fx(), Fx());
            return Ex
          }
        } {
          xx -= 144;
          let Ex = new Array(xx);
          for (let Hx = 0; Hx < xx; Hx++) Ex[Hx] = Fx();
          return jx.freezeData ? Object.freeze(Ex) : Ex
        }
      }
      if (xx < 192) {
        let Ex = xx - 160;
        if (Sx >= Bx) return cx.slice(Bx - Yx, (Bx += Ex) - Yx);
        if (0 == Sx && vx < 140) {
          let xx = Ex < 16 ? Ox(Ex) : Lx(Ex);
          if (null != xx) return xx
        }
        return Ix(Ex)
      } {
        let Ex;
        switch (xx) {
          case 192:
            return null;
          case 193:
            return Tx ? (Ex = Fx(), Ex > 0 ? Tx[1].slice(Tx.position1, Tx.position1 += Ex) : Tx[0].slice(Tx.position0, Tx.position0 -= Ex)) : ax;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Ex = rx[Bx++], void 0 === Ex) throw new Error("Unexpected end of buffer");
            return ix(Ex);
          case 197:
            return Ex = hx.getUint16(Bx), Bx += 2, ix(Ex);
          case 198:
            return Ex = hx.getUint32(Bx), Bx += 4, ix(Ex);
          case 199:
            return zx(rx[Bx++]);
          case 200:
            return Ex = hx.getUint16(Bx), Bx += 2, zx(Ex);
          case 201:
            return Ex = hx.getUint32(Bx), Bx += 4, zx(Ex);
          case 202:
            if (Ex = hx.getFloat32(Bx), jx.useFloat32 > 2) {
              let xx = oE[(127 & rx[Bx]) << 1 | rx[Bx + 1] >> 7];
              return Bx += 4, (xx * Ex + (Ex > 0 ? .5 : -.5) | 0) / xx
            }
            return Bx += 4, Ex;
          case 203:
            return Ex = hx.getFloat64(Bx), Bx += 8, Ex;
          case 204:
            return rx[Bx++];
          case 205:
            return Ex = hx.getUint16(Bx), Bx += 2, Ex;
          case 206:
            return Ex = hx.getUint32(Bx), Bx += 4, Ex;
          case 207:
            return "number" === jx.int64AsType ? (Ex = 4294967296 * hx.getUint32(Bx), Ex += hx.getUint32(Bx + 4)) : "string" === jx.int64AsType ? Ex = hx.getBigUint64(Bx).toString() : "auto" === jx.int64AsType ? (Ex = hx.getBigUint64(Bx), Ex <= BigInt(2) << BigInt(52) && (Ex = Number(Ex))) : Ex = hx.getBigUint64(Bx), Bx += 8, Ex;
          case 208:
            return hx.getInt8(Bx++);
          case 209:
            return Ex = hx.getInt16(Bx), Bx += 2, Ex;
          case 210:
            return Ex = hx.getInt32(Bx), Bx += 4, Ex;
          case 211:
            return "number" === jx.int64AsType ? (Ex = 4294967296 * hx.getInt32(Bx), Ex += hx.getUint32(Bx + 4)) : "string" === jx.int64AsType ? Ex = hx.getBigInt64(Bx).toString() : "auto" === jx.int64AsType ? (Ex = hx.getBigInt64(Bx), Ex >= BigInt(-2) << BigInt(52) && Ex <= BigInt(2) << BigInt(52) && (Ex = Number(Ex))) : Ex = hx.getBigInt64(Bx), Bx += 8, Ex;
          case 212:
            if (Ex = rx[Bx++], 114 == Ex) return xE(63 & rx[Bx++]);
            {
              let xx = dx[Ex];
              if (xx) return xx.read ? (Bx++, xx.read(Fx())) : xx.noBuffer ? (Bx++, xx()) : xx(rx.subarray(Bx, ++Bx));
              throw new Error("Unknown extension " + Ex)
            }
          case 213:
            return Ex = rx[Bx], 114 == Ex ? (Bx++, xE(63 & rx[Bx++], rx[Bx++])) : zx(2);
          case 214:
            return zx(4);
          case 215:
            return zx(8);
          case 216:
            return zx(16);
          case 217:
            return Ex = rx[Bx++], Sx >= Bx ? cx.slice(Bx - Yx, (Bx += Ex) - Yx) : lx(Ex);
          case 218:
            return Ex = hx.getUint16(Bx), Sx >= (Bx += 2) ? cx.slice(Bx - Yx, (Bx += Ex) - Yx) : yx(Ex);
          case 219:
            return Ex = hx.getUint32(Bx), Sx >= (Bx += 4) ? cx.slice(Bx - Yx, (Bx += Ex) - Yx) : Ux(Ex);
          case 220:
            return Ex = hx.getUint16(Bx), Bx += 2, Jx(Ex);
          case 221:
            return Ex = hx.getUint32(Bx), Bx += 4, Jx(Ex);
          case 222:
            return Ex = hx.getUint16(Bx), Bx += 2, ex(Ex);
          case 223:
            return Ex = hx.getUint32(Bx), Bx += 4, ex(Ex);
          default:
            if (xx >= 224) return xx - 256;
            if (void 0 === xx) {
              let xx = new Error("Unexpected end of MessagePack data");
              throw xx.incomplete = !0, xx
            }
            throw new Error("Unknown MessagePack token " + xx)
        }
      }
    }
    const Xx = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function qx(xx, Ex) {
      function Hx() {
        if (Hx.count++ > Qx) {
          let Hx = xx.read = new Function("r", "return function(){return " + (jx.freezeData ? "Object.freeze" : "") + "({" + xx.map((xx => "__proto__" === xx ? "__proto_:r()" : Xx.test(xx) ? xx + ":r()" : "[" + JSON.stringify(xx) + "]:r()")).join(",") + "})}")(Fx);
          return 0 === xx.highByte && (xx.read = gx(Ex, xx.read)), Hx()
        }
        let Kx = {};
        for (let Ex = 0, Hx = xx.length; Ex < Hx; Ex++) {
          let Hx = xx[Ex];
          "__proto__" === Hx && (Hx = "__proto_"), Kx[Hx] = Fx()
        }
        return jx.freezeData ? Object.freeze(Kx) : Kx
      }
      return Hx.count = 0, 0 === xx.highByte ? gx(Ex, Hx) : Hx
    }
    const gx = (xx, Ex) => function() {
      let Hx = rx[Bx++];
      if (0 === Hx) return Ex();
      let Kx = xx < 32 ? -(xx + (Hx << 5)) : xx + (Hx << 5),
        vx = fx[Kx] || Vx()[Kx];
      if (!vx) throw new Error("Record id is not defined for " + Kx);
      return vx.read || (vx.read = qx(vx, xx)), vx.read()
    };

    function Vx() {
      let xx = vE((() => (rx = null, jx.getStructures())));
      return fx = jx._mergeStructures(xx, fx)
    }
    var Ix = Mx,
      lx = Mx,
      yx = Mx,
      Ux = Mx;
    let kx = !1;

    function Mx(xx) {
      let Ex;
      if (xx < 16 && (Ex = Ox(xx))) return Ex;
      if (xx > 64 && Kx) return Kx.decode(rx.subarray(Bx, Bx += xx));
      const Hx = Bx + xx,
        vx = [];
      for (Ex = ""; Bx < Hx;) {
        const xx = rx[Bx++];
        if (0 === (128 & xx)) vx.push(xx);
        else if (192 === (224 & xx)) {
          const Ex = 63 & rx[Bx++];
          vx.push((31 & xx) << 6 | Ex)
        } else if (224 === (240 & xx)) {
          const Ex = 63 & rx[Bx++],
            Hx = 63 & rx[Bx++];
          vx.push((31 & xx) << 12 | Ex << 6 | Hx)
        } else if (240 === (248 & xx)) {
          let Ex = (7 & xx) << 18 | (63 & rx[Bx++]) << 12 | (63 & rx[Bx++]) << 6 | 63 & rx[Bx++];
          Ex > 65535 && (Ex -= 65536, vx.push(Ex >>> 10 & 1023 | 55296), Ex = 56320 | 1023 & Ex), vx.push(Ex)
        } else vx.push(xx);
        vx.length >= 4096 && (Ex += mx.apply(String, vx), vx.length = 0)
      }
      return vx.length > 0 && (Ex += mx.apply(String, vx)), Ex
    }

    function Jx(xx) {
      let Ex = new Array(xx);
      for (let Hx = 0; Hx < xx; Hx++) Ex[Hx] = Fx();
      return jx.freezeData ? Object.freeze(Ex) : Ex
    }

    function ex(xx) {
      if (jx.mapsAsObjects) {
        let Ex = {};
        for (let Hx = 0; Hx < xx; Hx++) {
          let xx = Cx();
          "__proto__" === xx && (xx = "__proto_"), Ex[xx] = Fx()
        }
        return Ex
      } {
        let Ex = new Map;
        for (let Hx = 0; Hx < xx; Hx++) Ex.set(Fx(), Fx());
        return Ex
      }
    }
    var mx = String.fromCharCode;

    function Lx(xx) {
      let Ex = Bx,
        Hx = new Array(xx);
      for (let Kx = 0; Kx < xx; Kx++) {
        const xx = rx[Bx++];
        if ((128 & xx) > 0) return void(Bx = Ex);
        Hx[Kx] = xx
      }
      return mx.apply(String, Hx)
    }

    function Ox(xx) {
      if (xx < 4) {
        if (xx < 2) {
          if (0 === xx) return "";
          {
            let xx = rx[Bx++];
            return (128 & xx) > 1 ? void(Bx -= 1) : mx(xx)
          }
        } {
          let Ex = rx[Bx++],
            Hx = rx[Bx++];
          if ((128 & Ex) > 0 || (128 & Hx) > 0) return void(Bx -= 2);
          if (xx < 3) return mx(Ex, Hx);
          let Kx = rx[Bx++];
          return (128 & Kx) > 0 ? void(Bx -= 3) : mx(Ex, Hx, Kx)
        }
      } {
        let Ex = rx[Bx++],
          Hx = rx[Bx++],
          Kx = rx[Bx++],
          vx = rx[Bx++];
        if ((128 & Ex) > 0 || (128 & Hx) > 0 || (128 & Kx) > 0 || (128 & vx) > 0) return void(Bx -= 4);
        if (xx < 6) {
          if (4 === xx) return mx(Ex, Hx, Kx, vx);
          {
            let xx = rx[Bx++];
            return (128 & xx) > 0 ? void(Bx -= 5) : mx(Ex, Hx, Kx, vx, xx)
          }
        }
        if (xx < 8) {
          let ox = rx[Bx++],
            fx = rx[Bx++];
          if ((128 & ox) > 0 || (128 & fx) > 0) return void(Bx -= 6);
          if (xx < 7) return mx(Ex, Hx, Kx, vx, ox, fx);
          let cx = rx[Bx++];
          return (128 & cx) > 0 ? void(Bx -= 7) : mx(Ex, Hx, Kx, vx, ox, fx, cx)
        } {
          let ox = rx[Bx++],
            fx = rx[Bx++],
            cx = rx[Bx++],
            Tx = rx[Bx++];
          if ((128 & ox) > 0 || (128 & fx) > 0 || (128 & cx) > 0 || (128 & Tx) > 0) return void(Bx -= 8);
          if (xx < 10) {
            if (8 === xx) return mx(Ex, Hx, Kx, vx, ox, fx, cx, Tx);
            {
              let xx = rx[Bx++];
              return (128 & xx) > 0 ? void(Bx -= 9) : mx(Ex, Hx, Kx, vx, ox, fx, cx, Tx, xx)
            }
          }
          if (xx < 12) {
            let px = rx[Bx++],
              hx = rx[Bx++];
            if ((128 & px) > 0 || (128 & hx) > 0) return void(Bx -= 10);
            if (xx < 11) return mx(Ex, Hx, Kx, vx, ox, fx, cx, Tx, px, hx);
            let Px = rx[Bx++];
            return (128 & Px) > 0 ? void(Bx -= 11) : mx(Ex, Hx, Kx, vx, ox, fx, cx, Tx, px, hx, Px)
          } {
            let px = rx[Bx++],
              hx = rx[Bx++],
              Px = rx[Bx++],
              Zx = rx[Bx++];
            if ((128 & px) > 0 || (128 & hx) > 0 || (128 & Px) > 0 || (128 & Zx) > 0) return void(Bx -= 12);
            if (xx < 14) {
              if (12 === xx) return mx(Ex, Hx, Kx, vx, ox, fx, cx, Tx, px, hx, Px, Zx);
              {
                let xx = rx[Bx++];
                return (128 & xx) > 0 ? void(Bx -= 13) : mx(Ex, Hx, Kx, vx, ox, fx, cx, Tx, px, hx, Px, Zx, xx)
              }
            } {
              let jx = rx[Bx++],
                Yx = rx[Bx++];
              if ((128 & jx) > 0 || (128 & Yx) > 0) return void(Bx -= 14);
              if (xx < 15) return mx(Ex, Hx, Kx, vx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx);
              let Sx = rx[Bx++];
              return (128 & Sx) > 0 ? void(Bx -= 15) : mx(Ex, Hx, Kx, vx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx)
            }
          }
        }
      }
    }

    function Wx() {
      let xx, Ex = rx[Bx++];
      if (Ex < 192) xx = Ex - 160;
      else switch (Ex) {
        case 217:
          xx = rx[Bx++];
          break;
        case 218:
          xx = hx.getUint16(Bx), Bx += 2;
          break;
        case 219:
          xx = hx.getUint32(Bx), Bx += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Mx(xx)
    }

    function ix(xx) {
      return jx.copyBuffers ? Uint8Array.prototype.slice.call(rx, Bx, Bx += xx) : rx.subarray(Bx, Bx += xx)
    }

    function zx(xx) {
      let Ex = rx[Bx++];
      if (dx[Ex]) {
        let Hx;
        return dx[Ex](rx.subarray(Bx, Hx = Bx += xx), (xx => {
          Bx = xx;
          try {
            return Fx()
          } finally {
            Bx = Hx
          }
        }))
      }
      throw new Error("Unknown extension type " + Ex)
    }
    var Nx = new Array(4096);

    function Cx() {
      let xx = rx[Bx++];
      if (!(xx >= 160 && xx < 192)) return Bx--, sx(Fx());
      if (xx -= 160, Sx >= Bx) return cx.slice(Bx - Yx, (Bx += xx) - Yx);
      if (!(0 == Sx && vx < 180)) return Ix(xx);
      let Ex, Hx = 4095 & (xx << 5 ^ (xx > 1 ? hx.getUint16(Bx) : xx > 0 ? rx[Bx] : 0)),
        Kx = Nx[Hx],
        ox = Bx,
        fx = Bx + xx - 3,
        Tx = 0;
      if (Kx && Kx.bytes == xx) {
        for (; ox < fx;) {
          if (Ex = hx.getUint32(ox), Ex != Kx[Tx++]) {
            ox = 1879048192;
            break
          }
          ox += 4
        }
        for (fx += 3; ox < fx;)
          if (Ex = rx[ox++], Ex != Kx[Tx++]) {
            ox = 1879048192;
            break
          } if (ox === fx) return Bx = ox, Kx.string;
        fx -= 3, ox = Bx
      }
      for (Kx = [], Nx[Hx] = Kx, Kx.bytes = xx; ox < fx;) Ex = hx.getUint32(ox), Kx.push(Ex), ox += 4;
      for (fx += 3; ox < fx;) Ex = rx[ox++], Kx.push(Ex);
      let px = xx < 16 ? Ox(xx) : Lx(xx);
      return Kx.string = null != px ? px : Ix(xx)
    }

    function sx(xx) {
      if ("string" === typeof xx) return xx;
      if ("number" === typeof xx || "boolean" === typeof xx || "bigint" === typeof xx) return xx.toString();
      if (null == xx) return xx + "";
      if (jx.allowArraysInMapKeys && Array.isArray(xx) && xx.flat().every((xx => ["string", "number", "boolean", "bigint"].includes(typeof xx)))) return xx.flat().toString();
      throw new Error("Invalid property type for record: " + typeof xx)
    }
    const xE = (xx, Ex) => {
      let Hx = Fx().map(sx),
        Kx = xx;
      void 0 !== Ex && (xx = xx < 32 ? -((Ex << 5) + xx) : (Ex << 5) + xx, Hx.highByte = Ex);
      let rx = fx[xx];
      return rx && (rx.isShared || bx) && ((fx.restoreStructures || (fx.restoreStructures = []))[xx] = rx), fx[xx] = Hx, Hx.read = qx(Hx, Kx), Hx.read()
    };
    dx[0] = () => {}, dx[0].noBuffer = !0, dx[66] = xx => {
      let Ex = xx.length,
        Hx = BigInt(128 & xx[0] ? xx[0] - 256 : xx[0]);
      for (let Kx = 1; Kx < Ex; Kx++) Hx <<= BigInt(8), Hx += BigInt(xx[Kx]);
      return Hx
    };
    let EE = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    dx[101] = () => {
      let xx = Fx();
      return (EE[xx[0]] || Error)(xx[1], {
        cause: xx[2]
      })
    }, dx[105] = xx => {
      if (!1 === jx.structuredClone) throw new Error("Structured clone extension is disabled");
      let Ex = hx.getUint32(Bx - 4);
      px || (px = new Map);
      let Hx, Kx = rx[Bx];
      Hx = Kx >= 144 && Kx < 160 || 220 == Kx || 221 == Kx ? [] : {};
      let vx = {
        target: Hx
      };
      px.set(Ex, vx);
      let ox = Fx();
      return vx.used ? Object.assign(Hx, ox) : (vx.target = ox, ox)
    }, dx[112] = xx => {
      if (!1 === jx.structuredClone) throw new Error("Structured clone extension is disabled");
      let Ex = hx.getUint32(Bx - 4),
        Hx = px.get(Ex);
      return Hx.used = !0, Hx.target
    }, dx[115] = () => new Set(Fx());
    const HE = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((xx => xx + "Array"));
    let KE = "object" === typeof globalThis ? globalThis : window;
    dx[116] = xx => {
      let Ex = xx[0],
        Hx = HE[Ex];
      if (!Hx) {
        if (16 === Ex) {
          let Ex = new ArrayBuffer(xx.length - 1);
          return new Uint8Array(Ex).set(xx.subarray(1)), Ex
        }
        throw new Error("Could not find typed array for code " + Ex)
      }
      return new KE[Hx](Uint8Array.prototype.slice.call(xx, 1).buffer)
    }, dx[120] = () => {
      let xx = Fx();
      return new RegExp(xx[0], xx[1])
    };
    const rE = [];

    function vE(xx) {
      Ax && Ax();
      let Ex = vx,
        Hx = Bx,
        Kx = Zx,
        ox = Yx,
        dx = Sx,
        Gx = cx,
        ux = Px,
        ax = px,
        Rx = Tx,
        tx = new Uint8Array(rx.slice(0, vx)),
        Qx = fx,
        nx = fx.slice(0, fx.length),
        wx = jx,
        Dx = bx,
        Fx = xx();
      return vx = Ex, Bx = Hx, Zx = Kx, Yx = ox, Sx = dx, cx = Gx, Px = ux, px = ax, Tx = Rx, rx = tx, bx = Dx, (fx = Qx).splice(0, fx.length, ...nx), jx = wx, hx = new DataView(rx.buffer, rx.byteOffset, rx.byteLength), Fx
    }

    function BE() {
      rx = null, px = null, fx = null
    }
    dx[98] = xx => {
      let Ex = (xx[0] << 24) + (xx[1] << 16) + (xx[2] << 8) + xx[3],
        Hx = Bx;
      return Bx += Ex - xx.length, Tx = rE, (Tx = [Wx(), Wx()]).position0 = 0, Tx.position1 = 0, Tx.postBundlePosition = Bx, Bx = Hx, Fx()
    }, dx[255] = xx => 4 == xx.length ? new Date(1e3 * (16777216 * xx[0] + (xx[1] << 16) + (xx[2] << 8) + xx[3])) : 8 == xx.length ? new Date(((xx[0] << 22) + (xx[1] << 14) + (xx[2] << 6) + (xx[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & xx[3]) + 16777216 * xx[4] + (xx[5] << 16) + (xx[6] << 8) + xx[7])) : 12 == xx.length ? new Date(((xx[0] << 24) + (xx[1] << 16) + (xx[2] << 8) + xx[3]) / 1e6 + 1e3 * ((128 & xx[4] ? -281474976710656 : 0) + 1099511627776 * xx[6] + 4294967296 * xx[7] + 16777216 * xx[8] + (xx[9] << 16) + (xx[10] << 8) + xx[11])) : new Date("invalid");
    const oE = new Array(147);
    for (let rH = 0; rH < 256; rH++) oE[rH] = +("1e" + Math.floor(45.15 - .30103 * rH));
    const fE = nx;
    var cE = new nx({
      useRecords: !1
    });
    const TE = cE.unpack,
      pE = cE.unpackMultiple,
      hE = cE.unpack,
      PE = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let ZE, jE, YE, SE = new Float32Array(1),
      dE = new Uint8Array(SE.buffer, 0, 4);

    function GE(xx) {
      SE[0] = xx;
      let Ex = oE[(127 & dE[3]) << 1 | dE[2] >> 7];
      return (Ex * xx + (xx > 0 ? .5 : -.5) | 0) / Ex
    }
    try {
      ZE = new TextEncoder
    } catch (KH) {}
    const uE = "undefined" !== typeof Buffer,
      aE = uE ? function(xx) {
        return Buffer.allocUnsafeSlow(xx)
      } : Uint8Array,
      RE = uE ? Buffer : Uint8Array,
      tE = uE ? 4294967296 : 2144337920;
    let AE, bE, QE, nE, wE, DE = 0,
      FE = null;
    const XE = /[\u0080-\uFFFF]/,
      qE = Symbol("record-id");
    class gE extends nx {
      constructor(xx) {
        let Ex, Hx, Kx, rx;
        super(xx), this.offset = 0;
        let vx = RE.prototype.utf8Write ? function(xx, Ex) {
            return AE.utf8Write(xx, Ex, AE.byteLength - Ex)
          } : !(!ZE || !ZE.encodeInto) && function(xx, Ex) {
            return ZE.encodeInto(xx, AE.subarray(Ex)).written
          },
          Bx = this;
        xx || (xx = {});
        let ox = xx && xx.sequential,
          fx = xx.structures || xx.saveStructures,
          cx = xx.maxSharedStructures;
        if (null == cx && (cx = fx ? 32 : 0), cx > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        xx.structuredClone && void 0 == xx.moreTypes && (this.moreTypes = !0);
        let Tx = xx.maxOwnStructures;
        null == Tx && (Tx = fx ? 32 : 64), this.structures || 0 == xx.useRecords || (this.structures = []);
        let px = cx > 32 || Tx + cx > 64,
          hx = cx + 64,
          Px = cx + Tx + 64;
        if (Px > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Zx = [],
          jx = 0,
          Yx = 0;
        this.pack = this.encode = function(xx, vx) {
          if (AE || (AE = new aE(8192), QE = AE.dataView || (AE.dataView = new DataView(AE.buffer, 0, 8192)), DE = 0), nE = AE.length - 10, nE - DE < 2048 ? (AE = new aE(AE.length), QE = AE.dataView || (AE.dataView = new DataView(AE.buffer, 0, AE.length)), nE = AE.length - 10, DE = 0) : DE = DE + 7 & 2147483640, Ex = DE, vx & CE && (DE += 255 & vx), rx = Bx.structuredClone ? new Map : null, Bx.bundleStrings && "string" !== typeof xx ? (FE = [], FE.size = 1 / 0) : FE = null, Kx = Bx.structures, Kx) {
            Kx.uninitialized && (Kx = Bx._mergeStructures(Bx.getStructures()));
            let xx = Kx.sharedLength || 0;
            if (xx > cx) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Kx.sharedLength);
            if (!Kx.transitions) {
              Kx.transitions = Object.create(null);
              for (let Ex = 0; Ex < xx; Ex++) {
                let xx = Kx[Ex];
                if (!xx) continue;
                let Hx, rx = Kx.transitions;
                for (let Ex = 0, Kx = xx.length; Ex < Kx; Ex++) {
                  let Kx = xx[Ex];
                  Hx = rx[Kx], Hx || (Hx = rx[Kx] = Object.create(null)), rx = Hx
                }
                rx[qE] = Ex + 64
              }
              this.lastNamedStructuresLength = xx
            }
            ox || (Kx.nextId = xx + 64)
          }
          let fx;
          Hx && (Hx = !1);
          try {
            Bx.randomAccessStructure && xx && xx.constructor && xx.constructor === Object ? nx(xx) : Gx(xx);
            let Hx = FE;
            if (FE && yE(Ex, Gx, 0), rx && rx.idsToInsert) {
              let xx = rx.idsToInsert.sort(((xx, Ex) => xx.offset > Ex.offset ? 1 : -1)),
                Kx = xx.length,
                vx = -1;
              for (; Hx && Kx > 0;) {
                let rx = xx[--Kx].offset + Ex;
                rx < Hx.stringsPosition + Ex && -1 === vx && (vx = 0), rx > Hx.position + Ex ? vx >= 0 && (vx += 6) : (vx >= 0 && (QE.setUint32(Hx.position + Ex, QE.getUint32(Hx.position + Ex) + vx), vx = -1), Hx = Hx.previous, Kx++)
              }
              vx >= 0 && Hx && QE.setUint32(Hx.position + Ex, QE.getUint32(Hx.position + Ex) + vx), DE += 6 * xx.length, DE > nE && Ax(DE), Bx.offset = DE;
              let ox = function(xx, Ex) {
                let Hx, Kx = 6 * Ex.length,
                  rx = xx.length - Kx;
                for (; Hx = Ex.pop();) {
                  let Ex = Hx.offset,
                    vx = Hx.id;
                  xx.copyWithin(Ex + Kx, Ex, rx), Kx -= 6;
                  let Bx = Ex + Kx;
                  xx[Bx++] = 214, xx[Bx++] = 105, xx[Bx++] = vx >> 24, xx[Bx++] = vx >> 16 & 255, xx[Bx++] = vx >> 8 & 255, xx[Bx++] = 255 & vx, rx = Ex
                }
                return xx
              }(AE.subarray(Ex, DE), xx);
              return rx = null, ox
            }
            return Bx.offset = DE, vx & zE ? (AE.start = Ex, AE.end = DE, AE) : AE.subarray(Ex, DE)
          } catch (KH) {
            throw fx = KH, KH
          } finally {
            if (Kx && (Sx(), Hx && Bx.saveStructures)) {
              let Hx = Kx.sharedLength || 0,
                rx = AE.subarray(Ex, DE),
                ox = kE(Kx, Bx);
              if (!fx) return !1 === Bx.saveStructures(ox, ox.isCompatible) ? Bx.pack(xx, vx) : (Bx.lastNamedStructuresLength = Hx, AE.length > 1073741824 && (AE = null), rx)
            }
            AE.length > 1073741824 && (AE = null), vx & NE && (DE = Ex)
          }
        };
        const Sx = () => {
            Yx < 10 && Yx++;
            let xx = Kx.sharedLength || 0;
            if (Kx.length > xx && !ox && (Kx.length = xx), jx > 1e4) Kx.transitions = null, Yx = 0, jx = 0, Zx.length > 0 && (Zx = []);
            else if (Zx.length > 0 && !ox) {
              for (let xx = 0, Ex = Zx.length; xx < Ex; xx++) Zx[xx][qE] = 0;
              Zx = []
            }
          },
          dx = xx => {
            var Ex = xx.length;
            Ex < 16 ? AE[DE++] = 144 | Ex : Ex < 65536 ? (AE[DE++] = 220, AE[DE++] = Ex >> 8, AE[DE++] = 255 & Ex) : (AE[DE++] = 221, QE.setUint32(DE, Ex), DE += 4);
            for (let Hx = 0; Hx < Ex; Hx++) Gx(xx[Hx])
          },
          Gx = xx => {
            DE > nE && (AE = Ax(DE));
            var Hx, Kx = typeof xx;
            if ("string" === Kx) {
              let Kx, rx = xx.length;
              if (FE && rx >= 4 && rx < 4096) {
                if ((FE.size += rx) > 21760) {
                  let xx, Hx, Kx = (FE[0] ? 3 * FE[0].length + FE[1].length : 0) + 10;
                  DE + Kx > nE && (AE = Ax(DE + Kx)), FE.position ? (Hx = FE, AE[DE] = 200, DE += 3, AE[DE++] = 98, xx = DE - Ex, DE += 4, yE(Ex, Gx, 0), QE.setUint16(xx + Ex - 3, DE - Ex - xx)) : (AE[DE++] = 214, AE[DE++] = 98, xx = DE - Ex, DE += 4), FE = ["", ""], FE.previous = Hx, FE.size = 0, FE.position = xx
                }
                let Hx = XE.test(xx);
                return FE[Hx ? 0 : 1] += xx, AE[DE++] = 193, void Gx(Hx ? -rx : rx)
              }
              Kx = rx < 32 ? 1 : rx < 256 ? 2 : rx < 65536 ? 3 : 5;
              let Bx = 3 * rx;
              if (DE + Bx > nE && (AE = Ax(DE + Bx)), rx < 64 || !vx) {
                let Ex, vx, Bx, ox = DE + Kx;
                for (Ex = 0; Ex < rx; Ex++) vx = xx.charCodeAt(Ex), vx < 128 ? AE[ox++] = vx : vx < 2048 ? (AE[ox++] = vx >> 6 | 192, AE[ox++] = 63 & vx | 128) : 55296 === (64512 & vx) && 56320 === (64512 & (Bx = xx.charCodeAt(Ex + 1))) ? (vx = 65536 + ((1023 & vx) << 10) + (1023 & Bx), Ex++, AE[ox++] = vx >> 18 | 240, AE[ox++] = vx >> 12 & 63 | 128, AE[ox++] = vx >> 6 & 63 | 128, AE[ox++] = 63 & vx | 128) : (AE[ox++] = vx >> 12 | 224, AE[ox++] = vx >> 6 & 63 | 128, AE[ox++] = 63 & vx | 128);
                Hx = ox - DE - Kx
              } else Hx = vx(xx, DE + Kx);
              Hx < 32 ? AE[DE++] = 160 | Hx : Hx < 256 ? (Kx < 2 && AE.copyWithin(DE + 2, DE + 1, DE + 1 + Hx), AE[DE++] = 217, AE[DE++] = Hx) : Hx < 65536 ? (Kx < 3 && AE.copyWithin(DE + 3, DE + 2, DE + 2 + Hx), AE[DE++] = 218, AE[DE++] = Hx >> 8, AE[DE++] = 255 & Hx) : (Kx < 5 && AE.copyWithin(DE + 5, DE + 3, DE + 3 + Hx), AE[DE++] = 219, QE.setUint32(DE, Hx), DE += 4), DE += Hx
            } else if ("number" === Kx)
              if (xx >>> 0 === xx) xx < 32 || xx < 128 && !1 === this.useRecords || xx < 64 && !this.randomAccessStructure ? AE[DE++] = xx : xx < 256 ? (AE[DE++] = 204, AE[DE++] = xx) : xx < 65536 ? (AE[DE++] = 205, AE[DE++] = xx >> 8, AE[DE++] = 255 & xx) : (AE[DE++] = 206, QE.setUint32(DE, xx), DE += 4);
              else if ((xx | 0) === xx) xx >= -32 ? AE[DE++] = 256 + xx : xx >= -128 ? (AE[DE++] = 208, AE[DE++] = xx + 256) : xx >= -32768 ? (AE[DE++] = 209, QE.setInt16(DE, xx), DE += 2) : (AE[DE++] = 210, QE.setInt32(DE, xx), DE += 4);
            else {
              let Ex;
              if ((Ex = this.useFloat32) > 0 && xx < 4294967296 && xx >= -2147483648) {
                let Hx;
                if (AE[DE++] = 202, QE.setFloat32(DE, xx), Ex < 4 || ((Hx = xx * oE[(127 & AE[DE]) << 1 | AE[DE + 1] >> 7]) | 0) === Hx) return void(DE += 4);
                DE--
              }
              AE[DE++] = 203, QE.setFloat64(DE, xx), DE += 8
            } else if ("object" === Kx || "function" === Kx)
              if (xx) {
                if (rx) {
                  let Hx = rx.get(xx);
                  if (Hx) {
                    if (!Hx.id) {
                      let xx = rx.idsToInsert || (rx.idsToInsert = []);
                      Hx.id = xx.push(Hx)
                    }
                    return AE[DE++] = 214, AE[DE++] = 112, QE.setUint32(DE, Hx.id), void(DE += 4)
                  }
                  rx.set(xx, {
                    offset: DE - Ex
                  })
                }
                let vx = xx.constructor;
                if (vx === Object) tx(xx);
                else if (vx === Array) dx(xx);
                else if (vx === Map)
                  if (this.mapAsEmptyObject) AE[DE++] = 128;
                  else {
                    (Hx = xx.size) < 16 ? AE[DE++] = 128 | Hx : Hx < 65536 ? (AE[DE++] = 222, AE[DE++] = Hx >> 8, AE[DE++] = 255 & Hx) : (AE[DE++] = 223, QE.setUint32(DE, Hx), DE += 4);
                    for (let [Ex, Hx] of xx) Gx(Ex), Gx(Hx)
                  }
                else {
                  for (let Ex = 0, Hx = jE.length; Ex < Hx; Ex++) {
                    if (xx instanceof YE[Ex]) {
                      let Hx = jE[Ex];
                      if (Hx.write) {
                        Hx.type && (AE[DE++] = 212, AE[DE++] = Hx.type, AE[DE++] = 0);
                        let Ex = Hx.write.call(this, xx);
                        return void(Ex === xx ? Array.isArray(xx) ? dx(xx) : tx(xx) : Gx(Ex))
                      }
                      let Kx, rx = AE,
                        vx = QE,
                        Bx = DE;
                      AE = null;
                      try {
                        Kx = Hx.pack.call(this, xx, (xx => (AE = rx, rx = null, DE += xx, DE > nE && Ax(DE), {
                          target: AE,
                          targetView: QE,
                          position: DE - xx
                        })), Gx)
                      } finally {
                        rx && (AE = rx, QE = vx, DE = Bx, nE = AE.length - 10)
                      }
                      return void(Kx && (Kx.length + DE > nE && Ax(Kx.length + DE), DE = lE(Kx, AE, DE, Hx.type)))
                    }
                  }
                  if (Array.isArray(xx)) dx(xx);
                  else {
                    if (xx.toJSON) {
                      const Ex = xx.toJSON();
                      if (Ex !== xx) return Gx(Ex)
                    }
                    if ("function" === Kx) return Gx(this.writeFunction && this.writeFunction(xx));
                    tx(xx)
                  }
                }
              } else AE[DE++] = 192;
            else if ("boolean" === Kx) AE[DE++] = xx ? 195 : 194;
            else if ("bigint" === Kx) {
              if (xx < BigInt(1) << BigInt(63) && xx >= -(BigInt(1) << BigInt(63))) AE[DE++] = 211, QE.setBigInt64(DE, xx);
              else if (xx < BigInt(1) << BigInt(64) && xx > 0) AE[DE++] = 207, QE.setBigUint64(DE, xx);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Gx(xx.toString());
                  if (this.useBigIntExtension && xx < BigInt(2) ** BigInt(1023) && xx > -(BigInt(2) ** BigInt(1023))) {
                    AE[DE++] = 199, DE++, AE[DE++] = 66;
                    let Ex, Hx = [];
                    do {
                      let Kx = xx & BigInt(255);
                      Ex = (Kx & BigInt(128)) === (xx < BigInt(0) ? BigInt(128) : BigInt(0)), Hx.push(Kx), xx >>= BigInt(8)
                    } while (xx !== BigInt(0) && xx !== BigInt(-1) || !Ex);
                    AE[DE - 2] = Hx.length;
                    for (let xx = Hx.length; xx > 0;) AE[DE++] = Number(Hx[--xx]);
                    return
                  }
                  throw new RangeError(xx + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                AE[DE++] = 203, QE.setFloat64(DE, Number(xx))
              }
              DE += 8
            } else {
              if ("undefined" !== Kx) throw new Error("Unknown type: " + Kx);
              this.encodeUndefinedAsNil ? AE[DE++] = 192 : (AE[DE++] = 212, AE[DE++] = 0, AE[DE++] = 0)
            }
          },
          ux = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? xx => {
            let Ex;
            if (this.skipValues) {
              Ex = [];
              for (let Hx in xx) "function" === typeof xx.hasOwnProperty && !xx.hasOwnProperty(Hx) || this.skipValues.includes(xx[Hx]) || Ex.push(Hx)
            } else Ex = Object.keys(xx);
            let Hx, Kx = Ex.length;
            if (Kx < 16 ? AE[DE++] = 128 | Kx : Kx < 65536 ? (AE[DE++] = 222, AE[DE++] = Kx >> 8, AE[DE++] = 255 & Kx) : (AE[DE++] = 223, QE.setUint32(DE, Kx), DE += 4), this.coercibleKeyAsNumber)
              for (let rx = 0; rx < Kx; rx++) {
                Hx = Ex[rx];
                let Kx = Number(Hx);
                Gx(isNaN(Kx) ? Hx : Kx), Gx(xx[Hx])
              } else
                for (let rx = 0; rx < Kx; rx++) Gx(Hx = Ex[rx]), Gx(xx[Hx])
          } : xx => {
            AE[DE++] = 222;
            let Hx = DE - Ex;
            DE += 2;
            let Kx = 0;
            for (let Ex in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(Ex)) && (Gx(Ex), Gx(xx[Ex]), Kx++);
            if (Kx > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            AE[Hx++ + Ex] = Kx >> 8, AE[Hx + Ex] = 255 & Kx
          },
          ax = !1 === this.useRecords ? ux : xx.progressiveRecords && !px ? xx => {
            let Hx, rx, vx = Kx.transitions || (Kx.transitions = Object.create(null)),
              Bx = DE++ - Ex;
            for (let ox in xx)
              if ("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(ox)) {
                if (Hx = vx[ox], Hx) vx = Hx;
                else {
                  let fx = Object.keys(xx),
                    cx = vx;
                  vx = Kx.transitions;
                  let Tx = 0;
                  for (let xx = 0, Ex = fx.length; xx < Ex; xx++) {
                    let Ex = fx[xx];
                    Hx = vx[Ex], Hx || (Hx = vx[Ex] = Object.create(null), Tx++), vx = Hx
                  }
                  Bx + Ex + 1 == DE ? (DE--, bx(vx, fx, Tx)) : Qx(vx, fx, Bx, Tx), rx = !0, vx = cx[ox]
                }
                Gx(xx[ox])
              } if (!rx) {
              let Hx = vx[qE];
              Hx ? AE[Bx + Ex] = Hx : Qx(vx, Object.keys(xx), Bx, 0)
            }
          } : xx => {
            let Ex, Hx = Kx.transitions || (Kx.transitions = Object.create(null)),
              rx = 0;
            for (let Kx in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(Kx)) && (Ex = Hx[Kx], Ex || (Ex = Hx[Kx] = Object.create(null), rx++), Hx = Ex);
            let vx = Hx[qE];
            vx ? vx >= 96 && px ? (AE[DE++] = 96 + (31 & (vx -= 96)), AE[DE++] = vx >> 5) : AE[DE++] = vx : bx(Hx, Hx.__keys__ || Object.keys(xx), rx);
            for (let Kx in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(Kx)) && Gx(xx[Kx])
          },
          Rx = "function" == typeof this.useRecords && this.useRecords,
          tx = Rx ? xx => {
            Rx(xx) ? ax(xx) : ux(xx)
          } : ax,
          Ax = xx => {
            let Hx;
            if (xx > 16777216) {
              if (xx - Ex > tE) throw new Error("Packed buffer would be larger than maximum buffer size");
              Hx = Math.min(tE, 4096 * Math.round(Math.max((xx - Ex) * (xx > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Hx = 1 + (Math.max(xx - Ex << 2, AE.length - 1) >> 12) << 12;
            let Kx = new aE(Hx);
            return QE = Kx.dataView || (Kx.dataView = new DataView(Kx.buffer, 0, Hx)), xx = Math.min(xx, AE.length), AE.copy ? AE.copy(Kx, 0, Ex, xx) : Kx.set(AE.slice(Ex, xx)), DE -= Ex, Ex = 0, nE = Kx.length - 10, AE = Kx
          },
          bx = (xx, Ex, rx) => {
            let vx = Kx.nextId;
            vx || (vx = 64), vx < hx && this.shouldShareStructure && !this.shouldShareStructure(Ex) ? (vx = Kx.nextOwnId, vx < Px || (vx = hx), Kx.nextOwnId = vx + 1) : (vx >= Px && (vx = hx), Kx.nextId = vx + 1);
            let Bx = Ex.highByte = vx >= 96 && px ? vx - 96 >> 5 : -1;
            xx[qE] = vx, xx.__keys__ = Ex, Kx[vx - 64] = Ex, vx < hx ? (Ex.isShared = !0, Kx.sharedLength = vx - 63, Hx = !0, Bx >= 0 ? (AE[DE++] = 96 + (31 & vx), AE[DE++] = Bx) : AE[DE++] = vx) : (Bx >= 0 ? (AE[DE++] = 213, AE[DE++] = 114, AE[DE++] = 96 + (31 & vx), AE[DE++] = Bx) : (AE[DE++] = 212, AE[DE++] = 114, AE[DE++] = vx), rx && (jx += Yx * rx), Zx.length >= Tx && (Zx.shift()[qE] = 0), Zx.push(xx), Gx(Ex))
          },
          Qx = (xx, Hx, Kx, rx) => {
            let vx = AE,
              Bx = DE,
              ox = nE,
              fx = Ex;
            AE = bE, DE = 0, Ex = 0, AE || (bE = AE = new aE(8192)), nE = AE.length - 10, bx(xx, Hx, rx), bE = AE;
            let cx = DE;
            if (AE = vx, DE = Bx, nE = ox, Ex = fx, cx > 1) {
              let xx = DE + cx - 1;
              xx > nE && Ax(xx);
              let Hx = Kx + Ex;
              AE.copyWithin(Hx + cx, Hx + 1, DE), AE.set(bE.slice(0, cx), Hx), DE = xx
            } else AE[Kx + Ex] = bE[0]
          },
          nx = xx => {
            let rx = wE(xx, AE, Ex, DE, Kx, Ax, ((xx, Ex, Kx) => {
              if (Kx) return Hx = !0;
              DE = Ex;
              let rx = AE;
              return Gx(xx), Sx(), rx !== AE ? {
                position: DE,
                targetView: QE,
                target: AE
              } : DE
            }), this);
            if (0 === rx) return tx(xx);
            DE = rx
          }
      }
      useBuffer(xx) {
        AE = xx, QE = AE.dataView || (AE.dataView = new DataView(AE.buffer, AE.byteOffset, AE.byteLength)), DE = 0
      }
      set position(xx) {
        DE = xx
      }
      get position() {
        return DE
      }
      set buffer(xx) {
        AE = xx
      }
      get buffer() {
        return AE
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function VE(xx, Ex, Hx, Kx) {
      let rx = xx.byteLength;
      if (rx + 1 < 256) {
        var {
          target: vx,
          position: Bx
        } = Hx(4 + rx);
        vx[Bx++] = 199, vx[Bx++] = rx + 1
      } else if (rx + 1 < 65536) {
        var {
          target: vx,
          position: Bx
        } = Hx(5 + rx);
        vx[Bx++] = 200, vx[Bx++] = rx + 1 >> 8, vx[Bx++] = rx + 1 & 255
      } else {
        var {
          target: vx,
          position: Bx,
          targetView: ox
        } = Hx(7 + rx);
        vx[Bx++] = 201, ox.setUint32(Bx, rx + 1), Bx += 4
      }
      vx[Bx++] = 116, vx[Bx++] = Ex, xx.buffer || (xx = new Uint8Array(xx)), vx.set(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength), Bx)
    }

    function IE(xx, Ex) {
      let Hx = xx.byteLength;
      var Kx, rx;
      if (Hx < 256) {
        var {
          target: Kx,
          position: rx
        } = Ex(Hx + 2);
        Kx[rx++] = 196, Kx[rx++] = Hx
      } else if (Hx < 65536) {
        var {
          target: Kx,
          position: rx
        } = Ex(Hx + 3);
        Kx[rx++] = 197, Kx[rx++] = Hx >> 8, Kx[rx++] = 255 & Hx
      } else {
        var {
          target: Kx,
          position: rx,
          targetView: vx
        } = Ex(Hx + 5);
        Kx[rx++] = 198, vx.setUint32(rx, Hx), rx += 4
      }
      Kx.set(xx, rx)
    }

    function lE(xx, Ex, Hx, Kx) {
      let rx = xx.length;
      switch (rx) {
        case 1:
          Ex[Hx++] = 212;
          break;
        case 2:
          Ex[Hx++] = 213;
          break;
        case 4:
          Ex[Hx++] = 214;
          break;
        case 8:
          Ex[Hx++] = 215;
          break;
        case 16:
          Ex[Hx++] = 216;
          break;
        default:
          rx < 256 ? (Ex[Hx++] = 199, Ex[Hx++] = rx) : rx < 65536 ? (Ex[Hx++] = 200, Ex[Hx++] = rx >> 8, Ex[Hx++] = 255 & rx) : (Ex[Hx++] = 201, Ex[Hx++] = rx >> 24, Ex[Hx++] = rx >> 16 & 255, Ex[Hx++] = rx >> 8 & 255, Ex[Hx++] = 255 & rx)
      }
      return Ex[Hx++] = Kx, Ex.set(xx, Hx), Hx += rx
    }

    function yE(xx, Ex, Hx) {
      if (FE.length > 0) {
        QE.setUint32(FE.position + xx, DE + Hx - FE.position - xx), FE.stringsPosition = DE - xx;
        let Kx = FE;
        FE = null, Ex(Kx[0]), Ex(Kx[1])
      }
    }

    function UE(xx) {
      if (xx.Class) {
        if (!xx.pack && !xx.write) throw new Error("Extension has no pack or write function");
        if (xx.pack && !xx.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        YE.unshift(xx.Class), jE.unshift(xx)
      }! function(xx) {
        xx.unpack ? dx[xx.type] = xx.unpack : dx[xx.type] = xx
      }(xx)
    }

    function kE(xx, Ex) {
      return xx.isCompatible = xx => {
        let Hx = !xx || (Ex.lastNamedStructuresLength || 0) === xx.length;
        return Hx || Ex._mergeStructures(xx), Hx
      }, xx
    }
    YE = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, ux], jE = [{
      pack(xx, Ex, Hx) {
        let Kx = xx.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === xx.getMilliseconds()) && Kx >= 0 && Kx < 4294967296) {
          let {
            target: xx,
            targetView: Hx,
            position: rx
          } = Ex(6);
          xx[rx++] = 214, xx[rx++] = 255, Hx.setUint32(rx, Kx)
        } else if (Kx > 0 && Kx < 4294967296) {
          let {
            target: Hx,
            targetView: rx,
            position: vx
          } = Ex(10);
          Hx[vx++] = 215, Hx[vx++] = 255, rx.setUint32(vx, 4e6 * xx.getMilliseconds() + (Kx / 1e3 / 4294967296 | 0)), rx.setUint32(vx + 4, Kx)
        } else if (isNaN(Kx)) {
          if (this.onInvalidDate) return Ex(0), Hx(this.onInvalidDate());
          let {
            target: xx,
            targetView: Kx,
            position: rx
          } = Ex(3);
          xx[rx++] = 212, xx[rx++] = 255, xx[rx++] = 255
        } else {
          let {
            target: Hx,
            targetView: rx,
            position: vx
          } = Ex(15);
          Hx[vx++] = 199, Hx[vx++] = 12, Hx[vx++] = 255, rx.setUint32(vx, 1e6 * xx.getMilliseconds()), rx.setBigInt64(vx + 4, BigInt(Math.floor(Kx)))
        }
      }
    }, {
      pack(xx, Ex, Hx) {
        if (this.setAsEmptyObject) return Ex(0), Hx({});
        let Kx = Array.from(xx),
          {
            target: rx,
            position: vx
          } = Ex(this.moreTypes ? 3 : 0);
        this.moreTypes && (rx[vx++] = 212, rx[vx++] = 115, rx[vx++] = 0), Hx(Kx)
      }
    }, {
      pack(xx, Ex, Hx) {
        let {
          target: Kx,
          position: rx
        } = Ex(this.moreTypes ? 3 : 0);
        this.moreTypes && (Kx[rx++] = 212, Kx[rx++] = 101, Kx[rx++] = 0), Hx([xx.name, xx.message, xx.cause])
      }
    }, {
      pack(xx, Ex, Hx) {
        let {
          target: Kx,
          position: rx
        } = Ex(this.moreTypes ? 3 : 0);
        this.moreTypes && (Kx[rx++] = 212, Kx[rx++] = 120, Kx[rx++] = 0), Hx([xx.source, xx.flags])
      }
    }, {
      pack(xx, Ex) {
        this.moreTypes ? VE(xx, 16, Ex) : IE(uE ? Buffer.from(xx) : new Uint8Array(xx), Ex)
      }
    }, {
      pack(xx, Ex) {
        let Hx = xx.constructor;
        Hx !== RE && this.moreTypes ? VE(xx, HE.indexOf(Hx.name), Ex) : IE(xx, Ex)
      }
    }, {
      pack(xx, Ex) {
        let {
          target: Hx,
          position: Kx
        } = Ex(1);
        Hx[Kx] = 193
      }
    }];
    let ME = new gE({
      useRecords: !1
    });
    const JE = ME.pack,
      eE = ME.pack,
      mE = gE,
      {
        NEVER: LE,
        ALWAYS: OE,
        DECIMAL_ROUND: WE,
        DECIMAL_FIT: iE
      } = PE,
      zE = 512,
      NE = 1024,
      CE = 2048;
    const sE = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!xx || "object" !== typeof xx) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Hx = new nx(Ex);
        let Kx;
        const rx = xx => {
          let Ex;
          Kx && (xx = Buffer.concat([Kx, xx]), Kx = void 0);
          try {
            Ex = Hx.unpackMultiple(xx)
          } catch (rx) {
            if (!rx.incomplete) throw rx;
            Kx = xx.slice(rx.lastPosition), Ex = rx.values
          }
          return Ex
        };
        return "function" === typeof xx[Symbol.iterator] ? function*() {
          for (const Ex of xx) yield* rx(Ex)
        }() : "function" === typeof xx[Symbol.asyncIterator] ? async function*() {
          for await (const Ex of xx) yield* rx(Ex)
        }(): void 0
      },
      xH = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (xx && "object" === typeof xx) {
          if ("function" === typeof xx[Symbol.iterator]) return function*(xx, Ex) {
            const Hx = new gE(Ex);
            for (const Kx of xx) yield Hx.pack(Kx)
          }(xx, Ex);
          if ("function" === typeof xx.then || "function" === typeof xx[Symbol.asyncIterator]) return async function*(xx, Ex) {
            const Hx = new gE(Ex);
            for await (const Kx of xx) yield Hx.pack(Kx)
          }(xx, Ex);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      EH = !1,
      HH = !0
  },
  11936: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      $changes: () => jx,
      $childType: () => Yx,
      $decoder: () => Tx,
      $deleteByIndex: () => Px,
      $encoder: () => cx,
      $filter: () => px,
      $getByIndex: () => hx,
      $numFields: () => Qx,
      $refId: () => ox,
      $track: () => fx,
      $values: () => ax,
      ArraySchema: () => HK,
      Callbacks: () => Hr,
      ChangeTree: () => DH,
      CollectionSchema: () => vK,
      Decoder: () => WK,
      Encoder: () => eK,
      FieldBuilder: () => fK,
      MapSchema: () => rK,
      Metadata: () => WE,
      OPERATION: () => rx,
      Reflection: () => CK,
      ReflectionField: () => zK,
      ReflectionType: () => NK,
      Root: () => FK,
      Schema: () => wK,
      SetSchema: () => BK,
      StateCallbackStrategy: () => Er,
      StateView: () => IK,
      StreamSchema: () => oK,
      TypeContext: () => kE,
      createPool: () => rr,
      decode: () => GE,
      decodeKeyValueOperation: () => zH,
      decodeSchemaOperation: () => iH,
      defineCustomTypes: () => tE,
      defineTypes: () => bK,
      deprecated: () => tK,
      dumpChanges: () => nK,
      encode: () => EE,
      encodeArray: () => yH,
      encodeIndexedEntry: () => IH,
      encodeKeyValueOperation: () => lH,
      encodeMapEntry: () => VH,
      encodeSchemaOperation: () => gH,
      jh: () => jK,
      fullStateOnly: () => GK,
      getDecoderStateCallbacks: () => sK,
      getEncodeDescriptor: () => xH,
      getRawChangesCallback: () => xr,
      isBuilder: () => cK,
      patchOnly: () => dK,
      registerType: () => RE,
      schema: () => QK,
      t: () => PK,
      type: () => uK,
      unreliable: () => SK,
      view: () => YK
    });
    const Kx = 255;
    var rx;

    function vx(xx) {
      Object.defineProperty(xx, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(xx) {
      xx[xx.ADD = 128] = "ADD", xx[xx.REPLACE = 0] = "REPLACE", xx[xx.DELETE = 64] = "DELETE", xx[xx.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", xx[xx.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", xx[xx.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", xx[xx.CLEAR = 10] = "CLEAR", xx[xx.REVERSE = 15] = "REVERSE", xx[xx.MOVE = 32] = "MOVE", xx[xx.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", xx[xx.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(rx || (rx = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Bx = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const xx = "colyseus.symbolRegistry",
        Ex = Bx[xx] || (Bx[xx] = Object.create(null));
      Symbol.for = function(xx) {
        return Ex[xx] || (Ex[xx] = Symbol(xx))
      }, Symbol.keyFor = function(xx) {
        for (const Hx in Ex)
          if (Ex[Hx] === xx) return Hx
      }
    }
    const ox = Symbol.for("$refId"),
      fx = "~track",
      cx = "~encoder",
      Tx = "~decoder",
      px = "~filter",
      hx = "~getByIndex",
      Px = "~deleteByIndex",
      Zx = "~resyncPrune",
      jx = Symbol.for("$changes"),
      Yx = Symbol.for("$childType"),
      Sx = Symbol.for("$proxyTarget"),
      dx = "~onEncodeEnd",
      Gx = "~reset",
      ux = "~onDecodeEnd",
      ax = Symbol.for("$values"),
      Rx = "~builder",
      tx = "~descriptors",
      Ax = "~__encodeDescriptor",
      bx = "~encoders",
      Qx = "~__numFields",
      nx = "~__refTypeFieldIndexes",
      wx = "~__viewFieldIndexes",
      Dx = "$__fieldIndexesByViewTag",
      Fx = "~__unreliableFieldIndexes",
      Xx = "~__patchOnlyFieldIndexes",
      qx = "~__fullSyncSkipIndexes",
      gx = "~__fullStateOnlyFieldIndexes",
      Vx = "~__streamFieldIndexes",
      Ix = "~__streamPriorities";
    let lx;
    try {
      lx = new TextEncoder
    } catch (vr) {}
    const yx = new ArrayBuffer(8),
      Ux = new Int32Array(yx),
      kx = new Float32Array(yx),
      Mx = new Float64Array(yx),
      Jx = new BigInt64Array(yx),
      ex = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(xx, Ex) {
        for (var Hx = 0, Kx = 0, rx = 0, vx = xx.length; rx < vx; rx++)(Hx = xx.charCodeAt(rx)) < 128 ? Kx += 1 : Hx < 2048 ? Kx += 2 : Hx < 55296 || Hx >= 57344 ? Kx += 3 : (rx++, Kx += 4);
        return Kx
      };

    function mx(xx, Ex, Hx) {
      for (var Kx = 0, rx = 0, vx = Ex.length; rx < vx; rx++)(Kx = Ex.charCodeAt(rx)) < 128 ? xx[Hx.offset++] = Kx : Kx < 2048 ? (xx[Hx.offset] = 192 | Kx >> 6, xx[Hx.offset + 1] = 128 | 63 & Kx, Hx.offset += 2) : Kx < 55296 || Kx >= 57344 ? (xx[Hx.offset] = 224 | Kx >> 12, xx[Hx.offset + 1] = 128 | Kx >> 6 & 63, xx[Hx.offset + 2] = 128 | 63 & Kx, Hx.offset += 3) : (rx++, Kx = 65536 + ((1023 & Kx) << 10 | 1023 & Ex.charCodeAt(rx)), xx[Hx.offset] = 240 | Kx >> 18, xx[Hx.offset + 1] = 128 | Kx >> 12 & 63, xx[Hx.offset + 2] = 128 | Kx >> 6 & 63, xx[Hx.offset + 3] = 128 | 63 & Kx, Hx.offset += 4)
    }

    function Lx(xx, Ex, Hx) {
      xx[Hx.offset++] = 255 & Ex
    }

    function Ox(xx, Ex, Hx) {
      xx[Hx.offset++] = 255 & Ex, xx[Hx.offset++] = Ex >> 8 & 255
    }

    function Wx(xx, Ex, Hx) {
      xx[Hx.offset++] = 255 & Ex, xx[Hx.offset++] = Ex >> 8 & 255
    }

    function ix(xx, Ex, Hx) {
      xx[Hx.offset++] = 255 & Ex, xx[Hx.offset++] = Ex >> 8 & 255, xx[Hx.offset++] = Ex >> 16 & 255, xx[Hx.offset++] = Ex >> 24 & 255
    }

    function zx(xx, Ex, Hx) {
      const Kx = Ex >> 24,
        rx = Ex >> 16,
        vx = Ex >> 8,
        Bx = Ex;
      xx[Hx.offset++] = 255 & Bx, xx[Hx.offset++] = 255 & vx, xx[Hx.offset++] = 255 & rx, xx[Hx.offset++] = 255 & Kx
    }

    function Nx(xx, Ex, Hx) {
      const Kx = Math.floor(Ex / Math.pow(2, 32));
      zx(xx, Ex >>> 0, Hx), zx(xx, Kx, Hx)
    }

    function Cx(xx, Ex, Hx) {
      const Kx = Ex / Math.pow(2, 32) | 0;
      zx(xx, Ex >>> 0, Hx), zx(xx, Kx, Hx)
    }

    function sx(xx, Ex, Hx) {
      kx[0] = Ex, ix(xx, Ux[0], Hx)
    }

    function xE(xx, Ex, Hx) {
      Mx[0] = Ex, ix(xx, Ux[0], Hx), ix(xx, Ux[1], Hx)
    }
    const EE = {
        int8: Lx,
        uint8: function(xx, Ex, Hx) {
          xx[Hx.offset++] = 255 & Ex
        },
        int16: Ox,
        uint16: Wx,
        int32: ix,
        uint32: zx,
        int64: Nx,
        uint64: Cx,
        bigint64: function(xx, Ex, Hx) {
          Jx[0] = BigInt.asIntN(64, Ex), ix(xx, Ux[0], Hx), ix(xx, Ux[1], Hx)
        },
        biguint64: function(xx, Ex, Hx) {
          Jx[0] = BigInt.asIntN(64, Ex), ix(xx, Ux[0], Hx), ix(xx, Ux[1], Hx)
        },
        float32: sx,
        float64: xE,
        boolean: function(xx, Ex, Hx) {
          xx[Hx.offset++] = Ex ? 1 : 0
        },
        string: function(xx, Ex, Hx) {
          Ex || (Ex = "");
          let Kx = ex(Ex, "utf8"),
            rx = 0;
          if (Kx < 32) xx[Hx.offset++] = 160 | Kx, rx = 1;
          else if (Kx < 256) xx[Hx.offset++] = 217, xx[Hx.offset++] = Kx, rx = 2;
          else if (Kx < 65536) xx[Hx.offset++] = 218, Wx(xx, Kx, Hx), rx = 3;
          else {
            if (!(Kx < 4294967296)) throw new Error("String too long");
            xx[Hx.offset++] = 219, zx(xx, Kx, Hx), rx = 5
          }
          return mx(xx, Ex, Hx), rx + Kx
        },
        number: function xx(Ex, Hx, Kx) {
          return isNaN(Hx) ? xx(Ex, 0, Kx) : isFinite(Hx) ? Hx !== (0 | Hx) ? Math.abs(Hx) <= 34028235e31 && (kx[0] = Hx, Math.abs(Math.abs(kx[0]) - Math.abs(Hx)) < 1e-4) ? (Ex[Kx.offset++] = 202, sx(Ex, Hx, Kx), 5) : (Ex[Kx.offset++] = 203, xE(Ex, Hx, Kx), 9) : Hx >= 0 ? Hx < 128 ? (Ex[Kx.offset++] = 255 & Hx, 1) : Hx < 256 ? (Ex[Kx.offset++] = 204, Ex[Kx.offset++] = 255 & Hx, 2) : Hx < 65536 ? (Ex[Kx.offset++] = 205, Wx(Ex, Hx, Kx), 3) : Hx < 4294967296 ? (Ex[Kx.offset++] = 206, zx(Ex, Hx, Kx), 5) : (Ex[Kx.offset++] = 207, Cx(Ex, Hx, Kx), 9) : Hx >= -32 ? (Ex[Kx.offset++] = 224 | Hx + 32, 1) : Hx >= -128 ? (Ex[Kx.offset++] = 208, Lx(Ex, Hx, Kx), 2) : Hx >= -32768 ? (Ex[Kx.offset++] = 209, Ox(Ex, Hx, Kx), 3) : Hx >= -2147483648 ? (Ex[Kx.offset++] = 210, ix(Ex, Hx, Kx), 5) : (Ex[Kx.offset++] = 211, Nx(Ex, Hx, Kx), 9) : xx(Ex, Hx > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Kx)
        },
        utf8Write: mx,
        utf8Length: ex
      },
      HE = new ArrayBuffer(8),
      KE = new Int32Array(HE),
      rE = new Float32Array(HE),
      vE = new Float64Array(HE),
      BE = new BigUint64Array(HE),
      oE = new BigInt64Array(HE);

    function fE(xx, Ex, Hx) {
      Hx > xx.length - Ex.offset && (Hx = xx.length - Ex.offset);
      for (var Kx = "", rx = 0, vx = Ex.offset, Bx = Ex.offset + Hx; vx < Bx; vx++) {
        var ox = xx[vx];
        if (0 !== (128 & ox))
          if (192 !== (224 & ox))
            if (224 !== (240 & ox)) {
              if (240 !== (248 & ox)) {
                console.error("decode.utf8Read(): Invalid byte " + ox + " at offset " + vx + ". Skip to end of string: " + (Ex.offset + Hx));
                break
              }(rx = (7 & ox) << 18 | (63 & xx[++vx]) << 12 | (63 & xx[++vx]) << 6 | 63 & xx[++vx]) >= 65536 ? (rx -= 65536, Kx += String.fromCharCode(55296 + (rx >>> 10), 56320 + (1023 & rx))) : Kx += String.fromCharCode(rx)
            } else Kx += String.fromCharCode((15 & ox) << 12 | (63 & xx[++vx]) << 6 | 63 & xx[++vx]);
        else Kx += String.fromCharCode((31 & ox) << 6 | 63 & xx[++vx]);
        else Kx += String.fromCharCode(ox)
      }
      return Ex.offset += Hx, Kx
    }

    function cE(xx, Ex) {
      return TE(xx, Ex) << 24 >> 24
    }

    function TE(xx, Ex) {
      return xx[Ex.offset++]
    }

    function pE(xx, Ex) {
      return hE(xx, Ex) << 16 >> 16
    }

    function hE(xx, Ex) {
      return xx[Ex.offset++] | xx[Ex.offset++] << 8
    }

    function PE(xx, Ex) {
      return xx[Ex.offset++] | xx[Ex.offset++] << 8 | xx[Ex.offset++] << 16 | xx[Ex.offset++] << 24
    }

    function ZE(xx, Ex) {
      return PE(xx, Ex) >>> 0
    }

    function jE(xx, Ex) {
      return KE[0] = PE(xx, Ex), rE[0]
    }

    function YE(xx, Ex) {
      return KE[0] = PE(xx, Ex), KE[1] = PE(xx, Ex), vE[0]
    }

    function SE(xx, Ex) {
      const Hx = ZE(xx, Ex);
      return PE(xx, Ex) * Math.pow(2, 32) + Hx
    }

    function dE(xx, Ex) {
      const Hx = ZE(xx, Ex);
      return ZE(xx, Ex) * Math.pow(2, 32) + Hx
    }
    const GE = {
        utf8Read: fE,
        int8: cE,
        uint8: TE,
        int16: pE,
        uint16: hE,
        int32: PE,
        uint32: ZE,
        float32: jE,
        float64: YE,
        int64: SE,
        uint64: dE,
        bigint64: function(xx, Ex) {
          return KE[0] = PE(xx, Ex), KE[1] = PE(xx, Ex), oE[0]
        },
        biguint64: function(xx, Ex) {
          return KE[0] = PE(xx, Ex), KE[1] = PE(xx, Ex), BE[0]
        },
        boolean: function(xx, Ex) {
          return TE(xx, Ex) > 0
        },
        string: function(xx, Ex) {
          const Hx = xx[Ex.offset++];
          let Kx;
          return Hx < 192 ? Kx = 31 & Hx : 217 === Hx ? Kx = TE(xx, Ex) : 218 === Hx ? Kx = hE(xx, Ex) : 219 === Hx && (Kx = ZE(xx, Ex)), fE(xx, Ex, Kx)
        },
        number: function(xx, Ex) {
          const Hx = xx[Ex.offset++];
          return Hx < 128 ? Hx : 202 === Hx ? jE(xx, Ex) : 203 === Hx ? YE(xx, Ex) : 204 === Hx ? TE(xx, Ex) : 205 === Hx ? hE(xx, Ex) : 206 === Hx ? ZE(xx, Ex) : 207 === Hx ? dE(xx, Ex) : 208 === Hx ? cE(xx, Ex) : 209 === Hx ? pE(xx, Ex) : 210 === Hx ? PE(xx, Ex) : 211 === Hx ? SE(xx, Ex) : Hx > 223 ? -1 * (255 - Hx + 1) : void 0
        },
        stringCheck: function(xx, Ex) {
          const Hx = xx[Ex.offset];
          return Hx < 192 && Hx > 160 || 217 === Hx || 218 === Hx || 219 === Hx
        }
      },
      uE = {},
      aE = new Map;

    function RE(xx, Ex) {
      Ex.constructor && (Object.prototype.hasOwnProperty.call(Ex, "constructor") && null == Ex.constructor[Symbol.metadata] && vx(Ex.constructor), aE.set(Ex.constructor, xx), uE[xx] = Ex), Ex.encode && (EE[xx] = Ex.encode), Ex.decode && (GE[xx] = Ex.decode)
    }

    function tE(xx) {
      for (const Ex in xx) RE(Ex, xx[Ex]);
      return xx => uK(xx)
    }
    const AE = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function bE() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function QE(xx) {
      return xx._stream ??= bE()
    }

    function nE(xx, Ex, Hx) {
      0 === Ex.activeViews.size && QE(xx).broadcastPending.add(Hx)
    }

    function wE(xx, Ex, Hx, Kx) {
      const vx = xx._stream;
      if (void 0 === vx) return !0;
      let Bx = !1;
      return vx.broadcastPending.delete(Kx) ? Bx = !0 : vx.sentBroadcast.delete(Kx) && vx.broadcastDeletes.add(Kx), Ex.forEachActiveView((xx => {
        const Ex = vx.pendingByView.get(xx.id);
        if (Ex?.has(Kx)) return Ex.delete(Kx), void(Bx = !0);
        const ox = vx.sentByView.get(xx.id);
        if (ox?.has(Kx)) {
          ox.delete(Kx);
          let Ex = xx.changes.get(Hx);
          void 0 === Ex && (Ex = new Map, xx.changes.set(Hx, Ex)), Ex.set(Kx, rx.DELETE)
        }
      })), Bx
    }

    function DE(xx, Ex) {
      const Hx = xx._stream?.pendingByView;
      if (void 0 === Hx) return !1;
      for (const [Kx, rx] of Hx)
        if (rx.size > 0 && void 0 !== Ex.activeViews.get(Kx)?.deref()) return !0;
      return !1
    }

    function FE(xx) {
      const Ex = xx._stream;
      return void 0 !== Ex && (Ex.broadcastPending.size > 0 || Ex.broadcastDeletes.size > 0)
    }

    function XE(xx, Ex, Hx) {
      const Kx = QE(xx);
      let rx = Kx.pendingByView.get(Ex);
      void 0 === rx && (rx = new Set, Kx.pendingByView.set(Ex, rx)), rx.add(Hx)
    }

    function qE(xx, Ex) {
      const Hx = xx._stream;
      void 0 !== Hx && (Hx.pendingByView.delete(Ex), Hx.sentByView.delete(Ex), Hx.priorityByView?.delete(Ex))
    }
    const gE = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function VE(xx) {
      if (null == xx || "object" !== typeof xx) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Ex,
        max: Hx
      } = xx;
      if ("number" !== typeof Ex || "number" !== typeof Hx || !(Hx > Ex) || !Number.isFinite(Ex) || !Number.isFinite(Hx)) throw new Error(`t.quantized(): require finite min < max (got min=${Ex}, max=${Hx}).`);
      const Kx = xx.bits ?? 16;
      if (8 !== Kx && 16 !== Kx && 32 !== Kx) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Kx}).`);
      const rx = xx.mode ?? "clamp";
      if ("clamp" !== rx && "wrap" !== rx) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(rx)}).`);
      const vx = "wrap" === rx,
        Bx = Math.pow(2, Kx);
      return {
        min: Ex,
        max: Hx,
        bits: Kx,
        wrap: vx,
        wire: gE[Kx],
        range: Hx - Ex,
        span: vx ? Bx : Ex === -Hx ? Bx - 2 : Bx - 1
      }
    }

    function IE(xx) {
      return null !== xx && "object" === typeof xx && void 0 !== xx.quantized
    }

    function lE(xx, Ex) {
      if (xx.wrap) {
        if (!Number.isFinite(Ex)) return 0;
        const Hx = xx.range;
        let Kx = (Ex - xx.min) % Hx;
        Kx < 0 && (Kx += Hx);
        const rx = xx.span;
        return Math.floor(Kx / Hx * rx + .5) % rx
      }
      if (Ex !== Ex) return 0;
      const Hx = Ex < xx.min ? xx.min : Ex > xx.max ? xx.max : Ex;
      return Math.floor((Hx - xx.min) / xx.range * xx.span + .5)
    }

    function yE(xx, Ex) {
      return xx.min + Ex / xx.span * xx.range
    }

    function UE(xx) {
      const Ex = EE[xx.wire];
      return (Hx, Kx, rx) => Ex(Hx, lE(xx, Kx), rx)
    }
    class kE {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(xx) {
        const Ex = Object.getPrototypeOf(xx);
        if (Ex !== wK) {
          let Hx = kE.inheritedTypes.get(Ex);
          Hx || (Hx = new Set, kE.inheritedTypes.set(Ex, Hx)), Hx.add(xx)
        }
      }
      static cache(xx) {
        let Ex = kE.cachedContexts.get(xx);
        return Ex || (Ex = new kE(xx), kE.cachedContexts.set(xx, Ex)), Ex
      }
      constructor(xx) {
        xx && this.discoverTypes(xx)
      }
      has(xx) {
        return this.schemas.has(xx)
      }
      get(xx) {
        return this.types[xx]
      }
      add(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(xx) && (this.types[Ex] = xx, null == xx[Symbol.metadata] && WE.initialize(xx), this.schemas.set(xx, Ex), !0)
      }
      getTypeId(xx) {
        return this.schemas.get(xx)
      }
      discoverTypes(xx) {
        if (!this.add(xx)) return;
        kE.inheritedTypes.get(xx)?.forEach((xx => {
          this.discoverTypes(xx)
        }));
        let Ex = xx;
        for (;
          (Ex = Object.getPrototypeOf(Ex)) && Ex !== wK && Ex !== Function.prototype;) this.discoverTypes(Ex);
        const Hx = xx[Symbol.metadata];
        (Hx[wx] || Hx[Vx]) && (this.hasFilters = !0);
        for (const Kx in Hx) {
          const xx = Hx[Kx].type;
          if ("string" !== typeof xx && !IE(xx))
            if ("function" === typeof xx) this.discoverTypes(xx);
            else {
              const Ex = Object.values(xx)[0];
              if ("string" === typeof Ex) continue;
              this.discoverTypes(Ex)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function ME(xx) {
      const Ex = eE(xx);
      return Ex ? {
        complexTypeKlass: uE[Ex],
        childType: xx[Ex]
      } : {
        complexTypeKlass: !1,
        childType: xx
      }
    }

    function JE(xx, Ex) {
      const Hx = mE(xx),
        Kx = eE(Hx),
        rx = Kx && eE(Hx[Kx]);
      if (rx) throw new Error(`${Ex?`${Ex}: `:""}@colyseus/schema: nested collections are not supported ("${Kx}" of "${rx}"). Collections can only hold primitive types or Schema classes, wrap the inner ${rx} in a Schema class.`);
      return Hx
    }

    function eE(xx) {
      return "object" === typeof xx && null !== xx ? Object.keys(xx).find((xx => void 0 !== uE[xx])) : void 0
    }

    function mE(xx) {
      if ("object" !== typeof xx || null === xx) return xx;
      if (Array.isArray(xx)) return {
        array: mE(xx[0])
      };
      const Ex = function(xx) {
        const Ex = Object.keys(xx),
          Hx = Ex.filter((xx => /\d+/.test(xx)));
        if (Hx.length > 0 && Hx.length === Ex.length / 2 && xx[xx[Hx[0]]] == Hx[0]) return "number";
        if (Ex.length > 0 && Ex.every((Ex => xx[Ex] === Ex))) return "string"
      }(xx);
      if (Ex) return Ex;
      if (IE(xx)) return "string" === typeof xx.quantized.wire ? xx : {
        quantized: VE(xx.quantized)
      };
      if (void 0 !== xx.type) return mE(xx.type);
      const Hx = eE(xx);
      return Hx && (xx[Hx] = mE(xx[Hx])), xx
    }
    const LE = [nx, Fx, Xx, qx, gx, Vx, bx];

    function OE(xx, Ex, Hx) {
      xx[Ex] || Object.defineProperty(xx, Ex, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), xx[Ex].push(Hx)
    }
    const WE = {
        addField(xx, Ex, Hx, Kx, rx) {
          if (Ex >= 63) throw new Error(`Can't define field '${Hx}'.\nSchema instances may only have up to 63 fields.`);
          xx[Ex] = Object.assign(xx[Ex] || {}, {
            type: Kx,
            index: Ex,
            name: Hx
          }), Object.defineProperty(xx, tx, {
            value: xx[tx] || {},
            enumerable: !1,
            configurable: !0
          }), xx[tx][Hx] = rx || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(xx, Qx, {
            value: Ex,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(xx, Hx, {
            value: Ex,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof xx[Ex].type || IE(xx[Ex].type) || (void 0 === xx[nx] && Object.defineProperty(xx, nx, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), xx[nx].push(Ex));
          const vx = xx[Ex].type;
          if (vx && "object" === typeof vx && void 0 !== vx.stream) {
            if (void 0 !== vx.array) throw new Error(AE);
            xx[Ex].stream = !0, xx[Vx] || Object.defineProperty(xx, Vx, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), xx[Vx].includes(Ex) || xx[Vx].push(Ex);
            const rx = Kx?.priority;
            "function" === typeof rx && WE.setStreamPriority(xx, Hx, rx)
          }
        },
        setTag(xx, Ex, Hx) {
          const Kx = xx[Ex];
          if (xx[Kx].tag = Hx, xx[wx] || (Object.defineProperty(xx, wx, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(xx, Dx, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), xx[wx].push(Kx), Hx < 0) xx[Dx][Hx] || (xx[Dx][Hx] = []), xx[Dx][Hx].push(Kx);
          else
            for (let rx = Hx; rx > 0; rx &= rx - 1) {
              const Ex = rx & -rx;
              xx[Dx][Ex] || (xx[Dx][Ex] = []), xx[Dx][Ex].push(Kx)
            }
        },
        setUnreliable(xx, Ex) {
          const Hx = xx[Ex];
          if ("string" !== typeof xx[Hx].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Ex}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          xx[Hx].unreliable = !0, xx[Fx] || Object.defineProperty(xx, Fx, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[Fx].push(Hx)
        },
        setPatchOnly(xx, Ex) {
          const Hx = xx[Ex];
          if (xx[Hx].fullStateOnly) throw new Error(`field "${Ex}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          xx[Hx].patchOnly = !0, OE(xx, Xx, Hx), OE(xx, qx, Hx)
        },
        setDeprecated(xx, Ex) {
          const Hx = xx[Ex];
          xx[Hx].deprecated = !0, OE(xx, qx, Hx), Object.defineProperty(xx, Hx, {
            value: xx[Hx],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(xx, Ex) {
          const Hx = xx[Ex];
          if (xx[Hx].patchOnly) throw new Error(`field "${Ex}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          xx[Hx].fullStateOnly = !0, OE(xx, gx, Hx)
        },
        setStream(xx, Ex) {
          const Hx = xx[Ex];
          xx[Hx].stream = !0, xx[Vx] || Object.defineProperty(xx, Vx, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[Vx].push(Hx)
        },
        setStreamPriority(xx, Ex, Hx) {
          const Kx = xx[Ex];
          xx[Ix] || Object.defineProperty(xx, Ix, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[Ix][Kx] = Hx
        },
        getStreamPriority: (xx, Ex) => xx?.[Ix]?.[Ex],
        defineField(xx, Ex, Hx, Kx, rx) {
          const vx = JE(rx, `${xx.name}.${Kx}`),
            {
              complexTypeKlass: Bx,
              childType: ox
            } = ME(vx);
          WE.addField(Ex, Hx, Kx, vx, RK(Kx, Hx, ox, Bx)), Ex[tx][Kx] && Object.defineProperty(xx.prototype, Kx, Ex[tx][Kx]), ("string" === typeof vx || IE(vx)) && (Ex[bx] || Object.defineProperty(Ex, bx, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Ex[bx][Hx] = "string" === typeof vx ? EE[vx] : UE(vx.quantized))
        },
        setFields(xx, Ex) {
          const Hx = xx.prototype.constructor;
          kE.register(Hx);
          const Kx = Object.getPrototypeOf(Hx),
            rx = Kx && Kx[Symbol.metadata],
            vx = WE.initialize(Hx);
          Hx[fx] || (Hx[fx] = wK[fx]), Hx[cx] || (Hx[cx] = wK[cx]), Hx[Tx] || (Hx[Tx] = wK[Tx]), Hx.prototype.toJSON || (Hx.prototype.toJSON = wK.prototype.toJSON);
          let Bx = vx[Qx] ?? (rx && rx[Qx]) ?? -1;
          Bx++, vx[bx] || Object.defineProperty(vx, bx, {
            value: rx?.[bx] ? [...rx[bx]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const ox in Ex) {
            if (void 0 !== vx[ox]) throw new Error(`@colyseus/schema: Duplicate '${ox}' definition on '${Hx.name||"(anonymous)"}'.`);
            WE.defineField(Hx, vx, Bx, ox, Ex[ox]), Bx++
          }
          return xx
        },
        isDeprecated: (xx, Ex) => !0 === xx[Ex].deprecated,
        initialize(xx) {
          const Ex = Object.getPrototypeOf(xx),
            Hx = Ex[Symbol.metadata];
          let Kx = xx[Symbol.metadata] ?? Object.create(null);
          if (Ex !== wK && Kx === Hx && (Kx = Object.create(null), Hx)) {
            Object.setPrototypeOf(Kx, Hx), Object.defineProperty(Kx, Qx, {
              value: Hx[Qx],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Hx[wx] && (Object.defineProperty(Kx, wx, {
              value: [...Hx[wx]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Kx, Dx, {
              value: {
                ...Hx[Dx]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const xx of LE) {
              const Ex = Hx[xx];
              void 0 !== Ex && Object.defineProperty(Kx, xx, {
                value: [...Ex],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Kx, tx, {
              value: {
                ...Hx[tx]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(xx, Symbol.metadata, {
            value: Kx,
            writable: !1,
            configurable: !0
          }), Kx
        },
        isValidInstance: xx => xx.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(xx.constructor[Symbol.metadata], Qx),
        getFields(xx) {
          const Ex = xx[Symbol.metadata],
            Hx = {};
          for (let Kx = 0; Kx <= Ex[Qx]; Kx++) Hx[Ex[Kx].name] = Ex[Kx].type;
          return Hx
        },
        hasViewTagAtIndex: (xx, Ex) => xx?.[wx]?.includes(Ex),
        hasUnreliableAtIndex: (xx, Ex) => xx?.[Fx]?.includes(Ex),
        hasPatchOnlyAtIndex: (xx, Ex) => xx?.[Xx]?.includes(Ex),
        hasFullStateOnlyAtIndex: (xx, Ex) => xx?.[gx]?.includes(Ex),
        hasStreamAtIndex: (xx, Ex) => xx?.[Vx]?.includes(Ex)
      },
      iE = (xx, Ex, Hx) => xx(Ex, Hx);
    class zE {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(xx) {
        this.ops = new Uint8Array(Math.max(xx + 1, 1))
      }
      record(xx, Ex) {
        const Hx = this.ops[xx];
        0 === Hx ? this.ops[xx] = Ex : (Hx === rx.DELETE || Hx === rx.ADD && Ex === rx.DELETE_AND_ADD) && (this.ops[xx] = rx.DELETE_AND_ADD), xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      recordDelete(xx, Ex) {
        this.ops[xx] = Ex, xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      recordRaw(xx, Ex) {
        this.record(xx, Ex)
      }
      operationAt(xx) {
        const Ex = this.ops[xx];
        return 0 === Ex ? void 0 : Ex
      }
      setOperationAt(xx, Ex) {
        this.ops[xx] = Ex
      }
      forEach(xx) {
        this.forEachWithCtx(xx, iE)
      }
      forEachWithCtx(xx, Ex) {
        let Hx = this.dirtyLow,
          Kx = this.dirtyHigh;
        const rx = this.ops;
        for (; 0 !== Hx;) {
          const Kx = Hx & -Hx,
            vx = 31 - Math.clz32(Kx);
          Hx ^= Kx, Ex(xx, vx, rx[vx])
        }
        for (; 0 !== Kx;) {
          const Hx = Kx & -Kx,
            vx = 31 - Math.clz32(Hx) + 32;
          Kx ^= Hx, Ex(xx, vx, rx[vx])
        }
      }
      size() {
        return CE(this.dirtyLow) + CE(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class NE {
      QV = new Map;
      pureOps = [];
      record(xx, Ex) {
        const Hx = this.QV.get(xx);
        void 0 === Hx ? this.QV.set(xx, Ex) : (Hx === rx.DELETE || Hx === rx.ADD && Ex === rx.DELETE_AND_ADD) && this.QV.set(xx, rx.DELETE_AND_ADD)
      }
      recordDelete(xx, Ex) {
        this.QV.set(xx, Ex)
      }
      recordRaw(xx, Ex) {
        this.QV.set(xx, Ex)
      }
      recordPure(xx) {
        this.pureOps.push([this.QV.size, xx])
      }
      operationAt(xx) {
        return this.QV.get(xx)
      }
      setOperationAt(xx, Ex) {
        this.QV.has(xx) && this.QV.set(xx, Ex)
      }
      forEach(xx) {
        this.forEachWithCtx(xx, iE)
      }
      forEachWithCtx(xx, Ex) {
        const Hx = this.pureOps;
        if (Hx.length > 0) {
          let Kx = 0,
            rx = 0;
          for (const [vx, Bx] of this.QV) {
            for (; Kx < Hx.length && Hx[Kx][0] <= rx;) {
              const rx = Hx[Kx++][1];
              Ex(xx, -rx, rx)
            }
            Ex(xx, vx, Bx), rx++
          }
          for (; Kx < Hx.length;) {
            const rx = Hx[Kx++][1];
            Ex(xx, -rx, rx)
          }
        } else
          for (const [Kx, rx] of this.QV) Ex(xx, Kx, rx)
      }
      size() {
        return this.QV.size + this.pureOps.length
      }
      has() {
        return this.QV.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.QV.clear(), this.pureOps.length = 0
      }
      shift(xx) {
        const Ex = new Map;
        for (const [Hx, Kx] of this.QV) Ex.set(Hx + xx, Kx);
        this.QV = Ex
      }
    }

    function CE(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }

    function sE(xx) {
      if (void 0 === xx) return 0;
      let Ex = 0;
      for (let Hx = 0, Kx = xx.length; Hx < Kx; Hx++) {
        const Kx = xx[Hx];
        Kx < 32 && (Ex |= 1 << Kx)
      }
      return Ex
    }

    function xH(xx) {
      const Ex = xx.constructor;
      if (Object.prototype.hasOwnProperty.call(Ex, Ax)) return Ex[Ax];
      const Hx = Ex[Symbol.metadata],
        Kx = WE.isValidInstance(xx),
        rx = (Hx?.[wx]?.length ?? 0) > 0,
        vx = function(xx) {
          const Ex = [],
            Hx = [],
            Kx = [],
            rx = [],
            vx = xx?.[Qx];
          if (void 0 === vx) return {
            names: Ex,
            types: Hx,
            tags: Kx,
            encoders: rx
          };
          const Bx = xx[bx];
          for (let ox = 0; ox <= vx; ox++) {
            const vx = xx[ox];
            void 0 !== vx ? (Ex[ox] = vx.name, Hx[ox] = vx.type, Kx[ox] = vx.tag, rx[ox] = Bx?.[ox]) : (Ex[ox] = void 0, Hx[ox] = void 0, Kx[ox] = void 0, rx[ox] = void 0)
          }
          return {
            names: Ex,
            types: Hx,
            tags: Kx,
            encoders: rx
          }
        }(Hx),
        Bx = Kx && !rx ? void 0 : Ex[px],
        ox = {
          encoder: Ex[cx],
          filter: Bx,
          metadata: Hx,
          isSchema: Kx,
          filterBitmask: Kx ? sE(Hx?.[wx]) : 0,
          hasAnyFullStateOnly: (Hx?.[gx]?.length ?? 0) > 0,
          hasAnyUnreliable: (Hx?.[Fx]?.length ?? 0) > 0,
          hasAnyStream: (Hx?.[Vx]?.length ?? 0) > 0,
          hasAnyView: rx,
          fullStateOnlyBitmask: sE(Hx?.[gx]),
          unreliableBitmask: sE(Hx?.[Fx]),
          streamBitmask: sE(Hx?.[Vx]),
          names: vx.names,
          types: vx.types,
          tags: vx.tags,
          encoders: vx.encoders
        };
      return Object.defineProperty(Ex, Ax, {
        value: ox,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), ox
    }

    function EH(xx, Ex) {
      if (void 0 !== xx.parentRef && Ex(xx.parentRef, xx._parentIndex)) return !0;
      for (let Hx = xx.extraParents; void 0 !== Hx; Hx = Hx.next)
        if (Ex(Hx.ref, Hx.index)) return !0;
      return !1
    }
    const HH = (xx, Ex) => {
        xx.isFieldUnreliable(Ex) ? xx.ensureUnreliableRecorder().record(Ex, rx.ADD) : xx.record(Ex, rx.ADD)
      },
      KH = (xx, Ex) => xx(Ex);

    function rH(xx, Ex, Hx) {
      const Kx = xx.refTarget;
      if (void 0 !== Kx[Yx]) {
        if (xx.isPatchOnly) return;
        if (Array.isArray(Kx.items)) {
          const xx = Kx.items;
          for (let Kx = 0, rx = xx.length; Kx < rx; Kx++) void 0 !== xx[Kx] && Hx(Ex, Kx)
        } else if (void 0 !== Kx.journal)
          for (const [xx, rx] of Kx.journal.keyByIndex) Kx.$items.has(rx) && Hx(Ex, xx);
        else if (void 0 !== Kx.$items)
          for (const xx of Kx.$items.keys()) Hx(Ex, xx)
      } else {
        const rx = xx.metadata;
        if (!rx) return;
        const vx = rx[Qx] ?? -1,
          Bx = rx[qx],
          ox = xx.encDescriptor.names;
        for (let xx = 0; xx <= vx; xx++) {
          const rx = ox[xx];
          if (void 0 === rx) continue;
          if (Bx && Bx.includes(xx)) continue;
          const vx = Kx[rx];
          void 0 !== vx && null !== vx && Hx(Ex, xx)
        }
      }
    }

    function vH(xx, Ex, Hx, Kx) {
      ! function(xx, Ex, Hx) {
        if (!Ex) return;
        const Kx = Ex[jx],
          rx = !Kx._isSchema;
        let vx;
        rx ? (Ex = Kx.parent, Hx = Kx.parentIndex, vx = Ex?.[jx].metadata) : vx = Kx.metadata;
        const Bx = (vx?.[Xx]?.includes(Hx) ? AH : 0) | (vx?.[gx]?.includes(Hx) ? bH : 0),
          ox = Kx.flags & wH | Bx,
          fx = xx.flags;
        xx.flags = fx | ox;
        ox & ~fx & bH && (xx.reset(), xx.unreliableRecorder?.reset());
        const cx = xx.root?.types;
        if (!cx?.hasFilters) return;
        const Tx = vx?.[wx]?.includes(Hx) ?? !1,
          px = vx?.[Vx]?.includes(Hx) ?? !1,
          hx = Kx.isFiltered || Tx || px;
        if (xx.isFiltered = hx, px && !rx) {
          xx.isStreamCollection = !0;
          const Ex = QE(xx.ref);
          if (void 0 === Ex.priority) {
            const xx = WE.getStreamPriority(vx, Hx);
            void 0 !== xx && (Ex.priority = xx)
          }
          xx.root?.registerStream(xx.ref)
        }
        if (hx) {
          const Ex = oH(xx);
          xx.isVisibilitySharedWithParent = Kx.isFiltered && Ex && !px && (!Tx || rx && vx[Hx].tag !== ZK)
        }
      }(xx, Ex, Hx), xx.isFullStateOnly || (xx.has() && xx.root?.enqueueChangeTree(xx), xx.unreliableRecorder?.has() && xx.root?.enqueueUnreliable(xx), xx.has() || xx.unreliableRecorder?.has() || xx.root?.enqueueChangeTree(xx))
    }

    function BH(xx) {
      const Ex = xx.pendingFilterRefresh;
      for (let Hx = 0; Hx < Ex.length; Hx++) {
        const xx = Ex[Hx];
        0 !== (xx.flags & nH) && fH(xx)
      }
      Ex.length = 0
    }

    function oH(xx) {
      return xx._isSchema || "string" !== typeof xx.refTarget[Yx]
    }

    function fH(xx) {
      xx.flags &= ~nH;
      const Ex = xx.root;
      if (void 0 === Ex || void 0 === xx.parentRef) return;
      const Hx = oH(xx);
      let Kx = PH(xx, xx.parentRef, xx._parentIndex, Hx);
      for (let vx = xx.extraParents; void 0 !== vx && Kx !== hH; vx = vx.next) Kx |= PH(xx, vx.ref, vx.index, Hx);
      if (0 === Kx) return;
      xx.isVisibilitySharedWithParent = 0 !== (Kx & pH);
      const rx = 0 === (Kx & TH);
      rx !== xx.isFiltered && (xx.isFiltered = rx, rx || xx.isFullStateOnly || (xx.forEachLiveWithCtx(xx, HH), xx.has() && Ex.enqueueChangeTree(xx), xx.unreliableRecorder?.has() && Ex.enqueueUnreliable(xx)), xx.forEachChildWithCtx(xx, ZH))
    }
    const cH = 1,
      TH = 2,
      pH = 4,
      hH = cH | TH | pH;

    function PH(xx, Ex, Hx, Kx) {
      const rx = Ex[jx];
      if (rx.root !== xx.root || ! function(xx, Ex, Hx) {
          const Kx = Ex.refTarget;
          if (Ex.isArray) {
            const Ex = Kx.items,
              rx = Ex[Hx];
            if (void 0 !== rx && rx[jx] === xx) return !0;
            for (let Hx = 0, Kx = Ex.length; Hx < Kx; Hx++) {
              const Kx = Ex[Hx];
              if (void 0 !== Kx && Kx[jx] === xx) return !0
            }
            return !1
          }
          const rx = Ex.getValue(Hx);
          return void 0 !== rx && rx[jx] === xx
        }(xx, rx, Hx)) return 0;
      rx.flags & nH && fH(rx);
      let vx = cH;
      if (rx._isSchema) {
        void 0 !== rx.encDescriptor.tags[Hx] || rx.isFieldStream(Hx) || (rx.isFiltered ? Kx && (vx |= pH) : vx |= TH)
      } else if (rx.isFiltered) {
        if (Kx && !rx.isStreamCollection) {
          const xx = rx.parent?.[jx];
          (xx?._isSchema ? xx.encDescriptor.tags[rx.parentIndex] : void 0) !== ZK && (vx |= pH)
        }
      } else vx |= TH;
      return vx
    }
    const ZH = (xx, Ex, Hx) => {
      fH(Ex)
    };

    function jH(xx, Ex, Hx, Kx) {
      if (xx.addParent(Ex, Kx), !Hx) return;
      const rx = Hx.add(xx);
      Hx !== xx.root && (xx.root = Hx, vH(xx, Ex, Kx));
      const vx = Ex?.[jx];
      if (void 0 !== vx && void 0 !== vx.subscribedViews && void 0 !== Ex[Yx] && function(xx, Ex, Hx, Kx) {
          const rx = xx.subscribedViews;
          if (void 0 === rx) return;
          const vx = xx.isStreamCollection,
            Bx = vx ? xx.ref : void 0,
            ox = vx ? void 0 : Hx[jx];
          for (let fx = 0, cx = rx.length; fx < cx; fx++) {
            let xx = rx[fx];
            for (; 0 !== xx;) {
              const Hx = xx & -xx;
              xx ^= Hx;
              const cx = 32 * fx + (31 - Math.clz32(Hx)),
                Tx = Kx.activeViews.get(cx),
                px = Tx?.deref();
              void 0 !== px ? vx ? XE(Bx, cx, Ex) : void 0 !== ox && px.markVisible(ox) : rx[fx] &= ~Hx
            }
          }
        }(vx, Kx, xx.ref, Hx), rx) {
        let Ex = GH[uH];
        void 0 === Ex && (Ex = {
          parentRef: void 0,
          root: void 0
        }, GH[uH] = Ex), Ex.parentRef = xx.ref, Ex.root = Hx, uH++, SH(xx, Ex, aH), uH--
      }
    }

    function YH(xx, Ex, Hx) {
      xx(Ex, Hx)
    }

    function SH(xx, Ex, Hx) {
      const Kx = xx.refTarget;
      if (Kx[Yx]) {
        if ("string" !== typeof Kx[Yx]) {
          const xx = Kx.items;
          if (void 0 !== xx)
            for (let Kx = 0, rx = xx.length; Kx < rx; Kx++) {
              const rx = xx[Kx];
              rx && Hx(Ex, rx[jx], Kx)
            } else {
              const xx = Kx.$items,
                rx = Kx._collectionIndexes;
              for (const Kx of xx.keys()) {
                const vx = xx.get(Kx);
                vx && Hx(Ex, vx[jx], rx?.[Kx] ?? Kx)
              }
            }
        }
      } else {
        const rx = xx.metadata,
          vx = rx?.[nx];
        if (!vx) return;
        const Bx = xx.encDescriptor.names;
        for (let xx = 0, ox = vx.length; xx < ox; xx++) {
          const rx = vx[xx],
            ox = Kx[Bx[rx]];
          ox && Hx(Ex, ox[jx], rx)
        }
      }
    }

    function dH(xx, Ex, Hx) {
      Ex.root !== xx ? Ex.setRoot(xx) : xx.add(Ex)
    }
    const GH = [];
    let uH = 0;

    function aH(xx, Ex, Hx) {
      if (Ex.root === xx.root) return xx.root.add(Ex), void xx.root.moveNextToParent(Ex);
      Ex.setParent(xx.parentRef, xx.root, Hx)
    }

    function RH(xx, Ex, Hx) {
      const Kx = (3 & Hx) << 3;
      return Hx < 4 ? xx >>> Kx & 255 : Ex >>> Kx & 255
    }
    const tH = (xx, Ex, Hx) => xx(Ex, Hx);
    const AH = 16,
      bH = 32,
      QH = 128,
      nH = 256,
      wH = AH | bH;
    class DH {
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
      set isFiltered(xx) {
        this.flags = xx ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(xx) {
        this.flags = xx ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(xx) {
        this.flags = xx ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(xx) {
        this.flags = xx ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & AH)
      }
      set isPatchOnly(xx) {
        this.flags = xx ? this.flags | AH : this.flags & ~AH
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & bH)
      }
      set isFullStateOnly(xx) {
        this.flags = xx ? this.flags | bH : this.flags & ~bH
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(xx) {
        this.flags = xx ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & QH)
      }
      set needsRestage(xx) {
        this.flags = xx ? this.flags | QH : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new zE(this.metadata?.[Qx] ?? 0) : new NE), this.unreliableRecorder
      }
      isFieldUnreliable(xx) {
        const Ex = this.encDescriptor;
        return !!Ex.hasAnyUnreliable && (xx < 32 ? 0 !== (Ex.unreliableBitmask & 1 << xx) : WE.hasUnreliableAtIndex(this.metadata, xx))
      }
      isFieldFullStateOnly(xx) {
        if (this.isFullStateOnly) return !0;
        const Ex = this.encDescriptor;
        return !!Ex.hasAnyFullStateOnly && (xx < 32 ? 0 !== (Ex.fullStateOnlyBitmask & 1 << xx) : WE.hasFullStateOnlyAtIndex(this.metadata, xx))
      }
      isFieldStream(xx) {
        const Ex = this.encDescriptor;
        return !!Ex.hasAnyStream && (xx < 32 ? 0 !== (Ex.streamBitmask & 1 << xx) : WE.hasStreamAtIndex(this.metadata, xx))
      }
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        this.ref = xx, this.refTarget = Ex;
        const Hx = xH(xx);
        this.encDescriptor = Hx, this.metadata = Hx.metadata;
        const Kx = Hx.isSchema;
        if (this._isSchema = Kx, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Kx) {
          const xx = this.metadata?.[Qx] ?? 0;
          xx > 7 && (this.ops = new Uint8Array(xx + 1))
        } else this.collDirty = new Map
      }
      _opAt(xx) {
        const Ex = this.ops;
        if (void 0 !== Ex) return Ex[xx];
        const Hx = (3 & xx) << 3;
        return xx < 4 ? this.opsLow >>> Hx & 255 : this.opsHigh >>> Hx & 255
      }
      _opPut(xx, Ex) {
        const Hx = this.ops;
        if (void 0 !== Hx) return void(Hx[xx] = Ex);
        const Kx = (3 & xx) << 3,
          rx = ~(255 << Kx);
        xx < 4 ? this.opsLow = this.opsLow & rx | Ex << Kx : this.opsHigh = this.opsHigh & rx | Ex << Kx
      }
      _markDirty(xx) {
        xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      record(xx, Ex) {
        if (this._isSchema) {
          const Hx = this._opAt(xx);
          0 === Hx ? this._opPut(xx, Ex) : (Hx === rx.DELETE || Hx === rx.ADD && Ex === rx.DELETE_AND_ADD) && this._opPut(xx, rx.DELETE_AND_ADD), this._markDirty(xx)
        } else {
          const Hx = this.collDirty,
            Kx = Hx.get(xx);
          let vx;
          vx = void 0 === Kx ? Ex : Kx === rx.DELETE || Kx === rx.ADD && Ex === rx.DELETE_AND_ADD ? rx.DELETE_AND_ADD : Kx, Hx.set(xx, vx)
        }
      }
      recordDelete(xx, Ex) {
        this._isSchema ? (this._opPut(xx, Ex), this._markDirty(xx)) : this.collDirty.set(xx, Ex)
      }
      recordRaw(xx, Ex) {
        this._isSchema ? (this._opPut(xx, Ex), this._markDirty(xx)) : this.collDirty.set(xx, Ex)
      }
      recordPure(xx) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, xx])
      }
      operationAt(xx) {
        if (this._isSchema) {
          const Ex = this._opAt(xx);
          return 0 === Ex ? void 0 : Ex
        }
        return this.collDirty.get(xx)
      }
      setOperationAt(xx, Ex) {
        if (this._isSchema) this._opPut(xx, Ex);
        else {
          const Hx = this.collDirty;
          Hx.has(xx) && Hx.set(xx, Ex)
        }
      }
      forEach(xx) {
        this.forEachWithCtx(xx, tH)
      }
      forEachWithCtx(xx, Ex) {
        if (this._isSchema) {
          let Hx = this.dirtyLow,
            Kx = this.dirtyHigh;
          const rx = this.ops;
          if (void 0 !== rx) {
            for (; 0 !== Hx;) {
              const Kx = Hx & -Hx,
                vx = 31 - Math.clz32(Kx);
              Hx ^= Kx, Ex(xx, vx, rx[vx])
            }
            for (; 0 !== Kx;) {
              const Hx = Kx & -Kx,
                vx = 31 - Math.clz32(Hx) + 32;
              Kx ^= Hx, Ex(xx, vx, rx[vx])
            }
          } else {
            const Kx = this.opsLow,
              rx = this.opsHigh;
            for (; 0 !== Hx;) {
              const vx = Hx & -Hx,
                Bx = 31 - Math.clz32(vx);
              Hx ^= vx, Ex(xx, Bx, RH(Kx, rx, Bx))
            }
          }
          return
        }
        const Hx = this.collDirty,
          Kx = this.collPureOps;
        if (void 0 !== Kx && Kx.length > 0) {
          let rx = 0,
            vx = 0;
          for (const [Bx, ox] of Hx) {
            for (; rx < Kx.length && Kx[rx][0] <= vx;) {
              const Hx = Kx[rx++][1];
              Ex(xx, -Hx, Hx)
            }
            Ex(xx, Bx, ox), vx++
          }
          for (; rx < Kx.length;) {
            const Hx = Kx[rx++][1];
            Ex(xx, -Hx, Hx)
          }
        } else
          for (const [rx, vx] of Hx) Ex(xx, rx, vx)
      }
      size() {
        return this._isSchema ? CE(this.dirtyLow) + CE(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(xx, Ex) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Hx = this.collDirty,
          Kx = new Map,
          vx = !this.paused && !this.isFullStateOnly;
        if (xx > 0)
          for (const [rx, Bx] of Hx) rx < xx && Kx.set(rx, Bx);
        if (vx)
          for (let Bx = 0; Bx < Ex; Bx++) Kx.set(xx + Bx, rx.ADD);
        for (const [rx, Bx] of Hx) rx >= xx && Kx.set(rx + Ex, Bx);
        this.collDirty = Kx, vx && this.root?.enqueueChangeTree(this)
      }
      removeAt(xx, Ex) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Hx = this.collDirty,
          Kx = xx + Ex;
        let rx = !1;
        for (const Bx of Hx.keys())
          if (Bx >= Kx) {
            rx = !0;
            break
          } if (!rx) {
          for (let Ex = xx; Ex < Kx; Ex++) Hx.delete(Ex);
          return
        }
        const vx = new Map;
        for (const [Bx, ox] of Hx) Bx < xx ? vx.set(Bx, ox) : Bx >= Kx && vx.set(Bx - Ex, ox);
        this.collDirty = vx
      }
      unshift(xx) {
        this.insertAt(0, xx)
      }
      setRoot(xx) {
        ! function(xx, Ex) {
          xx.root = Ex;
          const Hx = Ex.add(xx);
          vH(xx, xx.parent, xx.parentIndex), Hx && SH(xx, Ex, dH)
        }(this, xx)
      }
      setParent(xx, Ex, Hx) {
        jH(this, xx, Ex, Hx)
      }
      forEachChild(xx) {
        SH(this, xx, YH)
      }
      forEachChildWithCtx(xx, Ex) {
        SH(this, xx, Ex)
      }
      forEachLive(xx) {
        rH(this, xx, KH)
      }
      forEachLiveWithCtx(xx, Ex) {
        rH(this, xx, Ex)
      }
      operation(xx) {
        this.paused || this.isFullStateOnly || (this.recordPure(xx), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(xx, Ex, Hx) {
        if (!this.paused && !this.isFieldFullStateOnly(xx)) {
          if (this.isFieldUnreliable(xx) && !this.isNew) {
            const Kx = this.ensureUnreliableRecorder();
            return Hx ? Kx.recordRaw(xx, Ex) : Kx.record(xx, Ex), void this.root?.enqueueUnreliable(this)
          }
          Hx ? this.recordRaw(xx, Ex) : this.record(xx, Ex), this.root?.enqueueChangeTree(this)
        }
      }
      change(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.ADD;
        this._routeAndRecord(xx, Ex, !1)
      }
      indexedOperation(xx, Ex) {
        this._routeAndRecord(xx, Ex, !0)
      }
      getChange(xx) {
        return this.operationAt(xx)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(xx) {
        const Ex = this.paused;
        this.paused = !0;
        try {
          return xx()
        } finally {
          this.paused = Ex
        }
      }
      markDirty(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.ADD;
        const Hx = this.paused;
        this.paused = !1;
        try {
          this.change(xx, Ex)
        } finally {
          this.paused = Hx
        }
      }
      getValue(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[hx](xx, Ex)
      }
      delete(xx, Ex) {
        if (void 0 === xx) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${xx}'`)
          } catch (vr) {
            console.warn(vr)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(xx)) return this.getValue(xx);
        const Hx = this.isFieldUnreliable(xx) && !this.isNew;
        Hx ? this.ensureUnreliableRecorder().recordDelete(xx, Ex ?? rx.DELETE) : this.recordDelete(xx, Ex ?? rx.DELETE);
        const Kx = this.getValue(xx);
        return Kx && Kx[jx] && this.root?.remove(Kx[jx]), Hx ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Kx
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[dx]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[dx]?.()
      }
      discard() {
        this._isSchema || this.refTarget[dx]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const xx = xx => {
          if (xx < 0) return;
          const Ex = this.getValue(xx);
          Ex && Ex[jx] && Ex[jx].discardAll()
        };
        this.forEach(xx), this.unreliableRecorder?.forEach(xx), this.discard()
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
      addParent(xx, Ex) {
        ! function(xx, Ex, Hx) {
          if (xx.parentRef) {
            if (xx.parentRef[jx] === Ex[jx]) return void(xx._parentIndex = Hx);
            if (EH(xx, ((xx, Hx) => xx[jx] === Ex[jx]))) return void(xx._parentIndex = Hx)
          }
          void 0 === xx.parentRef ? (xx.parentRef = Ex, xx._parentIndex = Hx) : (xx.extraParents = {
            ref: xx.parentRef,
            index: xx._parentIndex,
            next: xx.extraParents
          }, xx.parentRef = Ex, xx._parentIndex = Hx)
        }(this, xx, Ex)
      }
      setParentIndex(xx, Ex) {
        ! function(xx, Ex, Hx) {
          if (void 0 !== xx.extraParents)
            if (xx.parentRef[jx] !== Ex[jx]) {
              for (let Kx = xx.extraParents; void 0 !== Kx; Kx = Kx.next)
                if (Kx.ref[jx] === Ex[jx]) return void(Kx.index = Hx)
            } else xx._parentIndex = Hx;
          else xx._parentIndex = Hx
        }(this, xx, Ex)
      }
      removeParent() {
        return function(xx, Ex) {
          if (xx.parentRef && xx.parentRef[jx] === Ex[jx]) return xx.extraParents ? (xx.parentRef = xx.extraParents.ref, xx._parentIndex = xx.extraParents.index, xx.extraParents = xx.extraParents.next) : (xx.parentRef = void 0, xx._parentIndex = void 0), !0;
          let Hx = xx.extraParents,
            Kx = null;
          for (; Hx;) {
            if (Hx.ref[jx] === Ex[jx]) return Kx ? Kx.next = Hx.next : xx.extraParents = Hx.next, !0;
            Kx = Hx, Hx = Hx.next
          }
          return void 0 === xx.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(xx) {
        return function(xx, Ex) {
          if (void 0 !== xx.parentRef && Ex(xx.parentRef, xx._parentIndex)) return {
            ref: xx.parentRef,
            index: xx._parentIndex
          };
          for (let Hx = xx.extraParents; void 0 !== Hx; Hx = Hx.next)
            if (Ex(Hx.ref, Hx.index)) return {
              ref: Hx.ref,
              index: Hx.index
            }
        }(this, xx)
      }
      hasParent(xx) {
        return EH(this, xx)
      }
      indexInParent(xx) {
        return function(xx, Ex) {
          if (xx.parentRef && xx.parentRef[jx] === Ex[jx]) return xx._parentIndex;
          for (let Hx = xx.extraParents; void 0 !== Hx; Hx = Hx.next)
            if (Hx.ref[jx] === Ex[jx]) return Hx.index
        }(this, xx)
      }
      getAllParents() {
        return function(xx) {
          const Ex = [];
          xx.parentRef && Ex.push({
            ref: xx.parentRef,
            index: xx._parentIndex
          });
          let Hx = xx.extraParents;
          for (; Hx;) Ex.push({
            ref: Hx.ref,
            index: Hx.index
          }), Hx = Hx.next;
          return Ex
        }(this)
      }
    }
    class FH {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(xx) {
        this.ref = xx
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
      untracked(xx) {
        return xx()
      }
      markDirty() {}
      forEachChild(xx) {
        const Ex = this.ref;
        if (Ex[Yx]) {
          if ("string" !== typeof Ex[Yx])
            for (const [Hx, Kx] of Ex.entries()) Kx && xx(Kx[jx], Ex._collectionIndexes?.[Hx] ?? Hx);
          return
        }
        const Hx = Ex.constructor,
          Kx = Hx?.[Symbol.metadata];
        if (!Kx) return;
        const rx = Kx[nx] ?? [];
        for (let vx = 0; vx < rx.length; vx++) {
          const Hx = rx[vx],
            Bx = Ex[Kx[Hx].name];
          Bx && xx(Bx[jx], Hx)
        }
      }
      forEachChildWithCtx(xx, Ex) {
        this.forEachChild(((Hx, Kx) => Ex(xx, Hx, Kx)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function XH(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
      var Hx;
      Object.defineProperty(xx, jx, {
        value: (Hx = Ex, new FH(Hx)),
        enumerable: !1,
        writable: !0
      })
    }

    function qH(xx, Ex, Hx, Kx, vx, Bx, fx) {
      void 0 !== fx ? fx(Ex, Kx, Bx) : "string" === typeof Hx ? EE[Hx]?.(Ex, Kx, Bx) : null != Hx[Symbol.metadata] ? (EE.number(Ex, Kx[ox], Bx), (vx & rx.ADD) === rx.ADD && xx.tryEncodeTypeId(Ex, Hx, Kx.constructor, Bx)) : EE.number(Ex, Kx[ox], Bx)
    }
    const gH = function(xx, Ex, Hx, Kx, vx, Bx, ox, fx) {
        if (Ex[Bx.offset++] = 255 & (Kx | vx), vx === rx.DELETE) return;
        const cx = Hx.encDescriptor,
          Tx = Hx.ref,
          px = Tx[ax][Kx] ?? Tx[cx.names[Kx]];
        qH(xx, Ex, cx.types[Kx], px, vx, Bx, cx.encoders[Kx])
      },
      VH = function(xx, Ex, Hx, Kx, vx, Bx) {
        if (Ex[Bx.offset++] = 255 & vx, EE.number(Ex, Kx, Bx), vx === rx.DELETE) return;
        const ox = Hx.ref;
        if ((vx & rx.ADD) === rx.ADD) {
          const xx = ox.$indexes.get(Kx);
          EE.string(Ex, xx, Bx)
        }
        qH(xx, Ex, ox[Yx], ox[hx](Kx), vx, Bx)
      },
      IH = function(xx, Ex, Hx, Kx, vx, Bx) {
        if (Ex[Bx.offset++] = 255 & vx, EE.number(Ex, Kx, Bx), vx === rx.DELETE) return;
        const ox = Hx.ref;
        qH(xx, Ex, ox[Yx], ox[hx](Kx), vx, Bx)
      },
      lH = function(xx, Ex, Hx, Kx, vx, Bx) {
        const ox = Hx.ref;
        (vx & rx.ADD) === rx.ADD && "function" === typeof ox.set ? VH(xx, Ex, Hx, Kx, vx, Bx) : IH(xx, Ex, Hx, Kx, vx, Bx)
      },
      yH = function(xx, Ex, Hx, Kx, vx, Bx, fx, cx) {
        const Tx = Hx.refTarget,
          px = Tx[Yx],
          Px = "string" !== typeof px;
        let Zx;
        if (cx && Hx.isFiltered && Px) {
          const xx = Tx.tmpItems[Kx];
          if (!xx) return;
          if (Zx = xx[ox], vx === rx.DELETE) vx = rx.DELETE_BY_REFID;
          else if ((vx & rx.ADD) === rx.ADD) vx = rx.ADD_BY_REFID;
          else if ((vx & rx.MOVE) === rx.MOVE) return
        } else if (vx === rx.DELETE && Px) {
          const xx = Tx.tmpItems[Kx];
          if (!xx) return;
          Zx = xx[ox], vx = rx.DELETE_BY_REFID
        } else Zx = Kx;
        if (Ex[Bx.offset++] = 255 & vx, EE.number(Ex, Zx, Bx), vx === rx.DELETE || vx === rx.DELETE_BY_REFID) return;
        qH(xx, Ex, px, Tx[hx](Kx, fx), vx, Bx)
      };

    function UH(xx, Ex, Hx, Kx, vx, Bx, fx) {
      const cx = xx.resyncVisited;
      let Tx = cx.get(xx.currentRefId);
      if (void 0 === Tx && cx.set(xx.currentRefId, Tx = new Set), Tx.add(Kx), void 0 !== vx && Hx === rx.ADD && vx !== Bx) {
        const Hx = vx[ox];
        void 0 !== Hx && (xx.root.removeRef(Hx), fx?.push({
          ref: Ex,
          refId: xx.currentRefId,
          op: rx.DELETE,
          dynamicIndex: Kx,
          value: void 0,
          previousValue: vx
        }))
      }
    }

    function kH(xx, Ex, Hx, Kx) {
      const rx = Ex[ox];
      if (void 0 === rx || Hx.has(rx)) return;
      Hx.add(rx);
      const vx = Ex.constructor[Symbol.metadata],
        Bx = vx?.[nx];
      if (void 0 === Bx) return;
      const fx = vx[Xx];
      for (let ox = 0; ox < Bx.length; ox++) {
        const rx = Bx[ox];
        if (void 0 !== fx && fx.includes(rx)) continue;
        const cx = vx[rx],
          Tx = Ex[cx.name];
        Tx && (wK.is(cx.type) ? kH(xx, Tx, Hx, Kx) : MH(xx, Tx, Hx, Kx))
      }
    }

    function MH(xx, Ex, Hx, Kx) {
      const vx = Ex[Sx] ?? Ex,
        Bx = vx[ox];
      if (void 0 === Bx || Hx.has(Bx)) return;
      Hx.add(Bx);
      const fx = xx.resyncVisited.get(Bx);
      if (void 0 === fx) return;
      const cx = xx.root;
      vx[Zx](fx, ((xx, Hx) => {
        Kx?.push({
          ref: Ex,
          refId: Bx,
          op: rx.DELETE,
          dynamicIndex: Hx,
          value: void 0,
          previousValue: xx
        });
        const vx = xx?.[ox];
        void 0 !== vx && cx.removeRef(vx)
      }), (Ex => {
        wK.isSchema(Ex) && kH(xx, Ex, Hx, Kx)
      }))
    }
    const JH = 1,
      eH = 2,
      mH = 3,
      LH = 4,
      OH = 5;

    function WH(xx, Ex, Hx, Kx, vx, Bx, fx, cx, Tx) {
      const px = xx.root;
      let hx;
      if ((Ex & rx.DELETE) === rx.DELETE) {
        const xx = vx?.[ox];
        void 0 !== xx && px.removeRef(xx), Ex !== rx.DELETE_AND_ADD && Hx[Px](Kx), hx = void 0
      }
      if (Ex === rx.DELETE);
      else if ("string" === typeof Bx) hx = GE[Bx](fx, cx);
      else if (IE(Bx)) hx = function(xx, Ex, Hx) {
        return yE(xx, (0, GE[xx.wire])(Ex, Hx))
      }(Bx.quantized, fx, cx);
      else if (wK.is(Bx)) {
        const Hx = GE.number(fx, cx);
        if (hx = px.refs.get(Hx), (Ex & rx.ADD) === rx.ADD) {
          const Kx = xx.getInstanceType(fx, cx, Bx);
          hx || (hx = xx.createInstanceOfType(Kx)), px.addRef(Hx, hx, hx !== vx || Ex === rx.DELETE_AND_ADD && hx === vx)
        }
      } else {
        const Hx = (Zx = Object.keys(Bx)[0], uE[Zx]),
          Kx = GE.number(fx, cx);
        null !== xx.resyncVisited && function(xx, Ex) {
          const Hx = xx.resyncVisited;
          Hx.has(Ex) || Hx.set(Ex, new Set)
        }(xx, Kx);
        const Px = px.refs.has(Kx) ? vx || px.refs.get(Kx) : Hx.constructor.initializeForDecoder();
        if (hx = Px.clone(!0), hx[Yx] = Object.values(Bx)[0], vx) {
          let xx = vx[ox];
          if (void 0 !== xx && Kx !== xx) {
            (Ex & rx.DELETE) !== rx.DELETE && px.removeRef(xx);
            const Hx = vx.entries();
            let Kx;
            for (;
              (Kx = Hx.next()) && !Kx.done;) {
              const [Ex, Hx] = Kx.value;
              "object" === typeof Hx && (xx = Hx[ox]), Tx?.push({
                ref: vx,
                refId: xx,
                op: rx.DELETE,
                field: Ex,
                value: void 0,
                previousValue: Hx
              })
            }
          }
        }
        px.addRef(Kx, hx, Px !== vx || Ex === rx.DELETE_AND_ADD && Px === vx)
      }
      var Zx;
      return hx
    }
    const iH = function(xx, Ex, Hx, Kx, rx) {
        const vx = Ex[Hx.offset++],
          Bx = Kx.constructor[Symbol.metadata],
          ox = vx >> 6 << 6,
          fx = vx % (ox || 255),
          cx = Bx[fx];
        if (void 0 === cx) return console.warn("@colyseus/schema: field not defined at", {
          index: fx,
          ref: Kx.constructor.name,
          metadata: Bx
        }), -1;
        const Tx = !0 === cx.deprecated,
          px = Tx ? void 0 : Kx[hx](fx),
          Px = WH(xx, ox, Kx, fx, px, cx.type, Ex, Hx, rx);
        Tx || (null !== Px && void 0 !== Px && (Kx[cx.name] = Px), px !== Px && rx?.push({
          ref: Kx,
          refId: xx.currentRefId,
          op: ox,
          field: cx.name,
          value: Px,
          previousValue: px
        }))
      },
      zH = function(xx, Ex, Hx, Kx, vx) {
        const Bx = Kx[Sx] ?? Kx,
          ox = Ex[Hx.offset++];
        if (ox === rx.CLEAR) return xx.removeChildRefs(Bx, vx), void Bx.clear();
        const fx = GE.number(Ex, Hx),
          cx = Bx[Yx],
          Tx = Bx.constructor.COLLECTION_KIND;
        let px;
        (ox & rx.ADD) === rx.ADD ? Tx === JH ? (px = GE.string(Ex, Hx), Bx.setIndex(fx, px)) : px = fx : px = Bx.getIndex(fx);
        const Px = Bx[hx](fx),
          Zx = WH(xx, ox, Kx, fx, Px, cx, Ex, Hx, vx);
        if (null !== xx.resyncVisited && UH(xx, Kx, ox, px, Px, Zx, vx), null !== Zx && void 0 !== Zx) switch (Tx) {
          case JH:
            Bx.$items.set(px, Zx);
            break;
          case eH:
            Bx.$setAt(fx, Zx, null !== xx.resyncVisited && ox === rx.ADD ? rx.REPLACE : ox);
            break;
          case mH:
          case LH:
          case OH:
            Bx.$items.has(fx) || (Bx.$items.set(fx, Zx), "number" === typeof Bx.$refId && fx >= Bx.$refId && (Bx.$refId = fx + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Bx.constructor?.name} \u2014 item at index ${fx} was not stored.`)
        }
        Px !== Zx && vx?.push({
          ref: Kx,
          refId: xx.currentRefId,
          op: ox,
          dynamicIndex: px,
          value: Zx,
          previousValue: Px
        })
      },
      NH = function(xx, Ex, Hx, Kx, vx) {
        const Bx = Kx[Sx] ?? Kx;
        let ox, fx = Ex[Hx.offset++];
        if (fx === rx.CLEAR) return xx.removeChildRefs(Bx, vx), void Bx.clear();
        if (fx === rx.REVERSE) return void Bx.items.reverse();
        if (fx === rx.DELETE_BY_REFID) {
          const fx = GE.number(Ex, Hx),
            cx = xx.root.refs.get(fx);
          if (void 0 === cx) return;
          if (xx.root.removeRef(fx), ox = Bx.findIndex((xx => xx === cx)), -1 === ox) return;
          return Bx[Px](ox), void vx?.push({
            ref: Kx,
            refId: xx.currentRefId,
            op: rx.DELETE,
            dynamicIndex: ox,
            value: void 0,
            previousValue: cx
          })
        }
        if (fx === rx.ADD_BY_REFID) {
          const Kx = GE.number(Ex, Hx),
            rx = xx.root.refs.get(Kx);
          rx && (ox = Bx.findIndex((xx => xx === rx))), -1 !== ox && void 0 !== ox || (ox = Bx.length)
        } else ox = GE.number(Ex, Hx);
        const cx = Bx[Yx];
        let Tx = ox;
        const px = Bx.items[ox],
          hx = WH(xx, fx, Kx, ox, px, cx, Ex, Hx, vx);
        null !== xx.resyncVisited && UH(xx, Kx, fx, ox, px, hx, vx), null !== hx && void 0 !== hx && hx !== px && Bx.$setAt(ox, hx, null !== xx.resyncVisited && fx === rx.ADD ? rx.REPLACE : fx), px !== hx && vx?.push({
          ref: Kx,
          refId: xx.currentRefId,
          op: fx,
          dynamicIndex: Tx,
          value: hx,
          previousValue: px
        })
      };
    class CH extends Error {}

    function sH(xx, Ex, Hx, Kx) {
      if (!(xx instanceof Ex)) throw new CH(`a '${Ex.name}' was expected, but '${xx&&xx.constructor.name}' was provided in ${Hx.constructor.name}#${Kx}`)
    }
    const xK = (xx, Ex) => {
        const Hx = xx.toString(),
          Kx = Ex.toString();
        return Hx < Kx ? -1 : Hx > Kx ? 1 : 0
      },
      EK = {
        get: (xx, Ex) => "symbol" === typeof Ex || isNaN(Ex) ? Reflect.get(xx, Ex) : xx.items[Ex],
        set: (xx, Ex, Hx) => {
          if ("symbol" !== typeof Ex && !isNaN(Ex)) {
            if (void 0 === Hx || null === Hx) xx.$deleteAt(Ex);
            else {
              let Kx;
              if (Hx[jx]) {
                sH(Hx, xx[Yx], xx, Ex);
                const vx = xx.items[Ex];
                xx.isMovingItems ? (Kx = xx.$wireIndex(Number(Ex)), void 0 !== vx ? Hx[jx].isNew ? xx[jx].indexedOperation(Kx, rx.MOVE_AND_ADD) : (xx[jx].getChange(Kx) & rx.DELETE) === rx.DELETE ? xx[jx].indexedOperation(Kx, rx.DELETE_AND_MOVE) : xx[jx].indexedOperation(Kx, rx.MOVE) : Hx[jx].isNew && xx[jx].indexedOperation(Kx, rx.ADD), Hx[jx].setParent(xx, xx[jx].root, Kx)) : Kx = xx.$changeAt(Number(Ex), Hx), void 0 !== vx && vx[jx].root?.remove(vx[jx])
              } else Kx = xx.$changeAt(Number(Ex), Hx);
              xx.items[Ex] = Hx, void 0 !== Kx && (xx.tmpItems[Kx] = Hx)
            }
            return !0
          }
          return Reflect.set(xx, Ex, Hx)
        },
        deleteProperty: (xx, Ex) => ("number" === typeof Ex ? xx.$deleteAt(Ex) : delete xx[Ex], !0),
        has: (xx, Ex) => "symbol" === typeof Ex || isNaN(Number(Ex)) ? Reflect.has(xx, Ex) : Reflect.has(xx.items, Ex)
      };
    class HK {
      [jx];
      [ox];
      [Sx];
      [Yx];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[cx] = yH;
      static[Tx] = NH;
      static COLLECTION_KIND = eH;
      static[px](xx, Ex, Hx) {
        if (!Hx) return !0;
        const Kx = xx[Sx] ?? xx;
        return "string" === typeof Kx[Yx] || Hx.isChangeTreeVisible(Kx.tmpItems[Ex]?.[jx])
      }
      static is(xx) {
        return Array.isArray(xx) || void 0 !== xx.array
      }
      static from(xx) {
        return new HK(...Array.from(xx))
      }
      constructor() {
        this[Yx] = void 0, this[Sx] = this;
        const xx = new Proxy(this, EK);
        return Object.defineProperty(this, jx, {
          value: new DH(xx, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), xx
      }
      static initializeForDecoder() {
        const xx = Object.create(HK.prototype);
        xx.items = [], xx.isMovingItems = !1, xx._needsCompaction = !1, xx[Yx] = void 0, xx[Sx] = xx;
        const Ex = new Proxy(xx, EK);
        return XH(xx, Ex), Ex
      }
      set length(xx) {
        0 === xx ? this.clear() : xx < this.items.length ? this.splice(xx, this.length - xx) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[jx].pause()
      }
      resumeTracking() {
        this[jx].resume()
      }
      untracked(xx) {
        return this[jx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[jx].paused
      }
      push() {
        const xx = this[Sx],
          Ex = xx.items,
          Hx = xx.tmpItems,
          Kx = xx[jx],
          vx = xx[Yx];
        let Bx = Hx.length;
        for (let ox = 0, fx = arguments.length; ox < fx; ox++, Bx++) {
          const fx = ox < 0 || arguments.length <= ox ? void 0 : arguments[ox];
          if (void 0 === fx || null === fx) return;
          "object" === typeof fx && vx && sH(fx, vx, xx, ox), Kx.indexedOperation(Bx, rx.ADD), Ex.push(fx), Hx.push(fx), fx[jx]?.setParent(this, Kx.root, Bx)
        }
        return Bx
      }
      pop() {
        const xx = this[Sx],
          Ex = xx.tmpItems,
          Hx = xx.deletedIndexes;
        let Kx = -1;
        for (let vx = Ex.length - 1; vx >= 0; vx--)
          if (!0 !== Hx[vx]) {
            Kx = vx;
            break
          } if (Kx < 0) return;
        const rx = xx.$isUnsentAdd(Kx);
        return xx[jx].delete(Kx), rx ? xx.$cancelAdd(Kx) : Hx[Kx] = !0, xx.items.pop()
      }
      at(xx) {
        return xx < 0 && (xx += this.length), this.items[xx]
      }
      $wireIndex(xx) {
        const Ex = this.deletedIndexes;
        if (0 === Ex.length) return xx;
        const Hx = this.tmpItems;
        let Kx = 0;
        for (let rx = 0; rx < Hx.length; rx++)
          if (!0 !== Ex[rx]) {
            if (Kx === xx) return rx;
            Kx++
          } return Hx.length + (xx - Kx)
      }
      $isUnsentAdd(xx) {
        const Ex = this[jx];
        return 0 === (576 & Ex.flags) && !Ex.paused && "string" !== typeof this[Yx] && Ex.operationAt(xx) === rx.ADD
      }
      $cancelAdd(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Hx = this[jx],
          Kx = this.tmpItems[xx];
        this.tmpItems.splice(xx, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(xx, 1), Hx.removeAt(xx, 1);
        const rx = Kx?.[jx];
        void 0 !== rx && void 0 === rx.root && rx.removeParent(this), Ex && this.$reindexChildren(xx)
      }
      $reindexChildren(xx, Ex) {
        if (!this[jx].hasFilteredFields) return;
        if ("string" === typeof this[Yx]) return;
        const Hx = this.tmpItems,
          Kx = Hx.length;
        if (void 0 !== Ex)
          for (; xx < Kx && Hx[xx] === Ex[xx];) xx++;
        for (let rx = xx; rx < Kx; rx++) Hx[rx]?.[jx]?.setParentIndex(this, rx)
      }
      $changeAt(xx, Ex) {
        if (void 0 === Ex || null === Ex) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[xx] === Ex) return;
        const Hx = void 0 !== this.items[xx] ? "object" === typeof Ex ? rx.DELETE_AND_ADD : rx.REPLACE : rx.ADD,
          Kx = this.$wireIndex(xx),
          vx = this[jx];
        return vx.change(Kx, Hx), Ex[jx]?.setParent(this, vx.root, Kx), Kx
      }
      $deleteAt(xx, Ex) {
        this[jx].delete(this.$wireIndex(xx), Ex)
      }
      $setAt(xx, Ex, Hx) {
        Hx === rx.ADD && void 0 !== this.items[xx] ? this.items.splice(xx, 0, Ex) : Hx === rx.DELETE_AND_MOVE ? (this.items.splice(xx, 1), this.items[xx] = Ex) : (xx > this.items.length && (this._needsCompaction = !0), this.items[xx] = Ex)
      }
      clear() {
        const xx = this[Sx];
        if (0 === xx.items.length) return;
        const Ex = xx[jx];
        Ex.forEachChild(((xx, Hx) => {
          Ex.root?.remove(xx)
        })), Ex.discard(), Ex.operation(rx.CLEAR), xx.items.length = 0, xx.tmpItems.length = 0
      } [Gx]() {
        const xx = this[Sx] ?? this,
          Ex = xx[jx];
        if (Ex.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Hx = xx.items;
        for (let Kx = 0; Kx < Hx.length; Kx++) Hx[Kx]?.[Gx]?.();
        xx.items.length = 0, xx.tmpItems.length = 0, xx.deletedIndexes.length = 0, Ex.recycle(), xx[ox] = void 0
      }
      concat() {
        return new HK(...this.items.concat(...arguments))
      }
      join(xx) {
        return this.items.join(xx)
      }
      reverse() {
        const xx = this[Sx],
          Ex = xx[jx];
        if (Ex.has() || xx.deletedIndexes.length > 0) {
          const Ex = xx.items.slice().reverse();
          return this.clear(), this.push(...Ex), this
        }
        return Ex.operation(rx.REVERSE), xx.items.reverse(), xx.tmpItems.reverse(), xx.$reindexChildren(0), this
      }
      shift() {
        const xx = this[Sx],
          Ex = xx.items;
        if (0 === Ex.length) return;
        const Hx = xx[jx],
          Kx = xx.deletedIndexes;
        let vx = 0;
        for (; !0 === Kx[vx];) vx++;
        const Bx = xx.$isUnsentAdd(vx);
        return Hx.delete(vx, rx.DELETE), Bx ? xx.$cancelAdd(vx) : Kx[vx] = !0, Ex.shift()
      }
      slice(xx, Ex) {
        const Hx = new HK;
        return Hx.push(...this.items.slice(xx, Ex)), Hx
      }
      sort() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xK;
        const Ex = this[Sx];
        Ex.isMovingItems = !0;
        const Hx = Ex[jx];
        return Ex.items.sort(xx).forEach(((xx, Ex) => Hx.change(Ex, rx.REPLACE))), Ex.tmpItems.sort(xx), Ex.$reindexChildren(0), Ex.isMovingItems = !1, this
      }
      splice(xx, Ex) {
        const Hx = this[Sx],
          Kx = Hx[jx],
          vx = Hx.items,
          Bx = Hx.tmpItems,
          ox = Hx.deletedIndexes,
          fx = vx.length,
          cx = Bx.length;
        for (var Tx = arguments.length, px = new Array(Tx > 2 ? Tx - 2 : 0), hx = 2; hx < Tx; hx++) px[hx - 2] = arguments[hx];
        const Px = px.length,
          Zx = [];
        for (let rx = 0; rx < cx; rx++) !0 !== ox[rx] && Zx.push(rx);
        let Yx;
        if (fx > xx) {
          void 0 === Ex && (Ex = fx - xx);
          for (let vx = xx; vx < xx + Ex; vx++) {
            const xx = Zx[vx],
              Ex = Hx.$isUnsentAdd(xx);
            Kx.delete(xx, rx.DELETE), Ex ? (Yx ??= []).push(xx) : ox[xx] = !0
          }
        } else Ex = 0;
        if (Px > 0) {
          const vx = Zx[xx] ?? fx,
            cx = Math.min(Px, Ex);
          for (let xx = 0; xx < cx; xx++) {
            const Ex = vx + xx;
            let Hx;
            const fx = void 0 !== Yx ? Yx.indexOf(Ex) : -1; - 1 !== fx ? (Yx.splice(fx, 1), Hx = rx.ADD) : Hx = ox[Ex] ? rx.DELETE_AND_ADD : rx.ADD, Kx.indexedOperation(Ex, Hx), Bx[Ex] = px[xx], ox[Ex] = !1, px[xx][jx]?.setParent(this, Kx.root, Ex)
          }
          const Tx = Px - cx;
          if (Tx > 0) {
            const xx = vx + cx;
            Kx.insertAt(xx, Tx);
            for (let Ex = 0; Ex < Tx; Ex++) px[cx + Ex][jx]?.setParent(this, Kx.root, xx + Ex);
            ox.length > 0 && ox.splice(xx, 0, ...new Array(Tx).fill(!1)), Bx.splice(xx, 0, ...px.slice(cx)), Hx.$reindexChildren(xx + Tx)
          }
        }
        if (void 0 !== Yx && Yx.length > 0) {
          for (let xx = Yx.length - 1; xx >= 0; xx--) Hx.$cancelAdd(Yx[xx], !1);
          Hx.$reindexChildren(Yx[0])
        }
        return Kx.root?.enqueueChangeTree(Kx), vx.splice(xx, Ex, ...px)
      }
      unshift() {
        const xx = this[Sx],
          Ex = xx[jx];
        Ex.unshift(arguments.length);
        for (let Kx = 0; Kx < arguments.length; Kx++)(Kx < 0 || arguments.length <= Kx ? void 0 : arguments[Kx])?.[jx]?.setParent(this, Ex.root, Kx);
        const Hx = xx.deletedIndexes;
        return Hx.length > 0 && Hx.unshift(...new Array(arguments.length).fill(!1)), xx.tmpItems.unshift(...arguments), xx.$reindexChildren(arguments.length), xx.items.unshift(...arguments)
      }
      indexOf(xx, Ex) {
        return this.items.indexOf(xx, Ex)
      }
      lastIndexOf(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(xx, Ex)
      }
      every(xx, Ex) {
        return this.items.every(xx, Ex)
      }
      some(xx, Ex) {
        return this.items.some(xx, Ex)
      }
      forEach(xx, Ex) {
        return this.items.forEach(xx, Ex)
      }
      map(xx, Ex) {
        return this.items.map(xx, Ex)
      }
      filter(xx, Ex) {
        return this.items.filter(xx, Ex)
      }
      reduce(xx, Ex) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(xx, Ex) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(xx, Ex) {
        return this.items.find(xx, Ex)
      }
      findIndex(xx, Ex) {
        return this.items.findIndex(xx, Ex)
      }
      fill(xx, Ex, Hx) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(xx, Ex, Hx) {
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
        return HK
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
      includes(xx, Ex) {
        return this.items.includes(xx, Ex)
      }
      flatMap(xx, Ex) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(xx) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(xx, Ex) {
        const Hx = this.items.slice();
        return xx < 0 && (xx += this.length), Hx[xx] = Ex, new HK(...Hx)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(xx) {
        return this.items.slice().sort(xx)
      }
      toSpliced(xx, Ex) {
        for (var Hx = arguments.length, Kx = new Array(Hx > 2 ? Hx - 2 : 0), rx = 2; rx < Hx; rx++) Kx[rx - 2] = arguments[rx];
        const vx = this.items.slice();
        return vx.splice.apply(vx, arguments), vx
      }
      shuffle() {
        return this.move((xx => {
          let Ex = this.items.length;
          for (; 0 != Ex;) {
            let xx = Math.floor(Math.random() * Ex);
            Ex--, [this[Ex], this[xx]] = [this[xx], this[Ex]]
          }
        }))
      }
      move(xx) {
        return this.isMovingItems = !0, xx(this), this.isMovingItems = !1, this
      } [hx](xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = this[Sx] ?? this;
        return Ex || Hx.deletedIndexes[xx] ? Hx.items[xx] : Hx.tmpItems[xx] || Hx.items[xx]
      } [Px](xx) {
        const Ex = this[Sx] ?? this;
        Ex.items[xx] = void 0, Ex._needsCompaction = !0
      } [dx]() {
        const xx = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, xx), this.deletedIndexes.length = 0)
      } [ux]() {
        const xx = this[Sx] ?? this;
        xx._needsCompaction && (xx._needsCompaction = !1, xx.items = xx.items.filter((xx => void 0 !== xx)))
      } [Zx](xx, Ex, Hx) {
        const Kx = this[Sx] ?? this,
          rx = Kx.items;
        let vx = !1;
        for (let Bx = 0; Bx < rx.length; Bx++) {
          const ox = rx[Bx];
          xx.has(Bx) ? Hx(ox) : (vx = !0, Ex(ox, Bx), Kx[Px](Bx))
        }
        vx && Kx[ux]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((xx => "function" === typeof xx.toJSON ? xx.toJSON() : xx))
      }
      clone(xx) {
        let Ex;
        return xx ? (Ex = new HK, Ex.push(...this.items)) : Ex = new HK(...this.map((xx => xx[jx] ? xx.clone() : xx))), Ex
      }
    }
    RE("array", {
      constructor: HK
    });
    class KK {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(xx) {
        const Ex = this.indexByKey[xx];
        return void 0 === Ex ? void 0 : Ex
      }
      assign(xx) {
        const Ex = this.nextIndex++;
        return this.indexByKey[xx] = Ex, this.keyByIndex.set(Ex, xx), Ex
      }
      snapshot(xx, Ex) {
        (this.snapshots ??= new Map).set(xx, Ex)
      }
      forgetSnapshot(xx) {
        this.snapshots?.delete(xx)
      }
      snapshotAt(xx) {
        return this.snapshots?.get(xx)
      }
      setIndex(xx, Ex) {
        this.keyByIndex.set(xx, Ex), this.indexByKey[Ex] = xx
      }
      keyOf(xx) {
        return this.keyByIndex.get(xx)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [xx] of this.snapshots) {
            const Ex = this.keyByIndex.get(xx);
            void 0 !== Ex && (delete this.indexByKey[Ex], this.keyByIndex.delete(xx))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class rK {
      [jx];
      [ox];
      childType;
      [Yx];
      $items = new Map;
      journal = new KK;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= bE()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= bE()).priority = xx
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[cx] = VH;
      static[Tx] = zH;
      static COLLECTION_KIND = JH;
      static[px](xx, Ex, Hx) {
        if (!Hx || "string" === typeof xx[Yx]) return !0;
        const Kx = xx[hx](Ex) ?? xx.journal.snapshotAt(Ex);
        return Hx.isChangeTreeVisible(Kx[jx])
      }
      static is(xx) {
        return void 0 !== xx.map
      }
      constructor(xx) {
        if (Object.defineProperty(this, jx, {
            value: new DH(this),
            enumerable: !1,
            writable: !0
          }), this[Yx] = void 0, xx)
          if (xx instanceof Map || xx instanceof rK) xx.forEach(((xx, Ex) => this.set(Ex, xx)));
          else
            for (const Ex in xx) this.set(Ex, xx[Ex])
      }
      static initializeForDecoder() {
        const xx = Object.create(rK.prototype);
        return xx.$items = new Map, xx.journal = new KK, xx[Yx] = void 0, XH(xx), xx
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return rK
      }
      set(xx, Ex) {
        if (void 0 === Ex || null === Ex) throw new Error(`MapSchema#set('${xx}', ${Ex}): trying to set ${Ex} value on '${xx}'.`);
        "object" === typeof Ex && this[Yx] && sH(Ex, this[Yx], this, xx), xx = xx.toString();
        const Hx = this[jx],
          Kx = void 0 !== Ex[jx],
          vx = this.journal;
        let Bx, ox = vx.indexOf(xx);
        if (void 0 !== ox) {
          Bx = rx.REPLACE;
          const Hx = this.$items.get(xx);
          if (Hx === Ex) return;
          Kx && (Bx = rx.DELETE_AND_ADD, void 0 !== Hx && Hx[jx].root?.remove(Hx[jx])), void 0 !== vx.snapshotAt(ox) && vx.forgetSnapshot(ox)
        } else ox = vx.assign(xx), Bx = rx.ADD;
        return this.$items.set(xx, Ex), Bx === rx.ADD && Hx.isStreamCollection ? void 0 !== Hx.root && nE(this, Hx.root, ox) : Hx.change(ox, Bx), Kx && Ex[jx].setParent(this, Hx.root, ox), this
      }
      get(xx) {
        return this.$items.get(xx)
      }
      getOrInsert(xx, Ex) {
        return this.$items.has(xx) ? this.$items.get(xx) : (this.set(xx, Ex), Ex)
      }
      getOrInsertComputed(xx, Ex) {
        if (this.$items.has(xx)) return this.$items.get(xx);
        const Hx = Ex(xx);
        return this.set(xx, Hx), Hx
      }
      delete(xx) {
        if (!this.$items.has(xx)) return !1;
        const Ex = this.journal.indexOf(xx),
          Hx = this.$items.get(xx),
          Kx = this[jx];
        if (Kx.isStreamCollection) {
          const rx = Kx.root;
          let vx = !1;
          return void 0 !== rx && (vx = wE(this, rx, this[ox], Ex)), void 0 !== Hx?.[jx] && rx?.remove(Hx[jx]), this.$items.delete(xx), vx || this.journal.snapshot(Ex, Hx), !0
        }
        return this.journal.snapshot(Ex, Hx), Kx.delete(Ex), this.$items.delete(xx)
      }
      clear() {
        const xx = this[jx];
        xx.discard(), xx.forEachChild(((Ex, Hx) => {
          xx.root?.remove(Ex)
        })), this.journal.reset(), this.$items.clear(), xx.operation(rx.CLEAR)
      } [Gx]() {
        const xx = this[jx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[Gx]?.())), this.$items.clear(), this.journal.reset(), xx.recycle(), this[ox] = void 0
      }
      has(xx) {
        return this.$items.has(xx)
      }
      forEach(xx) {
        this.$items.forEach(xx)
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
        this[jx].pause()
      }
      resumeTracking() {
        this[jx].resume()
      }
      untracked(xx) {
        return this[jx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[jx].paused
      }
      setIndex(xx, Ex) {
        this.journal.setIndex(xx, Ex)
      }
      getIndex(xx) {
        return this.journal.keyOf(xx)
      } [hx](xx) {
        const Ex = this.journal.keyOf(xx);
        return void 0 !== Ex ? this.$items.get(Ex) : void 0
      } [Px](xx) {
        const Ex = this.journal.keyOf(xx);
        void 0 !== Ex && (this.$items.delete(Ex), this.journal.keyByIndex.delete(xx))
      } [Zx](xx, Ex, Hx) {
        let Kx = null;
        if (this.$items.forEach(((rx, vx) => {
            xx.has(vx) ? Hx(rx) : ((Kx ??= new Set).add(vx), Ex(rx, vx))
          })), null !== Kx) {
          Kx.forEach((xx => {
            this.$items.delete(xx), delete this.journal.indexByKey[xx]
          }));
          const xx = [];
          this.journal.keyByIndex.forEach(((Ex, Hx) => {
            Kx.has(Ex) && xx.push(Hx)
          }));
          for (let Ex = 0; Ex < xx.length; Ex++) this.journal.keyByIndex.delete(xx[Ex])
        }
      } [dx]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(xx) {
        qE(this, xx)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (xx => {
          let [Ex, Hx] = xx;
          return [Ex, "function" === typeof Hx.toJSON ? Hx.toJSON() : Hx]
        })))
      }
      clone(xx) {
        let Ex;
        return xx ? Ex = Object.assign(new rK, this) : (Ex = new rK, this.forEach(((xx, Hx) => {
          xx[jx] ? Ex.set(Hx, xx.clone()) : Ex.set(Hx, xx)
        }))), Ex
      }
    }
    RE("map", {
      constructor: rK
    });
    class vK {
      [jx];
      [ox];
      [Yx];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= bE()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= bE()).priority = xx
      }
      static[cx] = IH;
      static[Tx] = zH;
      static COLLECTION_KIND = LH;
      static[px](xx, Ex, Hx) {
        return !Hx || "string" === typeof xx[Yx] || Hx.isChangeTreeVisible((xx[hx](Ex) ?? xx.deletedItems[Ex])[jx])
      }
      static is(xx) {
        return void 0 !== xx.collection
      }
      constructor(xx) {
        Object.defineProperty(this, jx, {
          value: new DH(this),
          enumerable: !1,
          writable: !0
        }), this[Yx] = void 0, xx && xx.forEach((xx => this.add(xx)))
      }
      static initializeForDecoder() {
        const xx = Object.create(vK.prototype);
        return xx.$items = new Map, xx.deletedItems = {}, xx.$refId = 0, xx[Yx] = void 0, XH(xx), xx
      }
      add(xx) {
        const Ex = this.$refId++,
          Hx = this[jx];
        return this.$items.set(Ex, xx), Hx.isStreamCollection ? void 0 !== Hx.root && nE(this, Hx.root, Ex) : Hx.change(Ex), void 0 !== xx[jx] && xx[jx].setParent(this, Hx.root, Ex), Ex
      }
      at(xx) {
        const Ex = Array.from(this.$items.keys())[xx];
        return this.$items.get(Ex)
      }
      entries() {
        return this.$items.entries()
      }
      delete(xx) {
        const Ex = this.$items.entries();
        let Hx, Kx;
        for (;
          (Kx = Ex.next()) && !Kx.done;)
          if (xx === Kx.value[1]) {
            Hx = Kx.value[0];
            break
          } if (void 0 === Hx) return !1;
        const rx = this[jx];
        if (rx.isStreamCollection) {
          const xx = rx.root,
            Ex = this.$items.get(Hx);
          return void 0 !== xx && wE(this, xx, this[ox], Hx), void 0 !== Ex?.[jx] && xx?.remove(Ex[jx]), this.deletedItems[Hx] = Ex, this.$items.delete(Hx)
        }
        return this.deletedItems[Hx] = rx.delete(Hx), this.$items.delete(Hx)
      }
      clear() {
        const xx = this[jx];
        xx.discard(), xx.forEachChild(((Ex, Hx) => {
          xx.root?.remove(Ex)
        })), this.$items.clear(), xx.operation(rx.CLEAR)
      } [Gx]() {
        const xx = this[jx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[Gx]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, xx.recycle(), this[ox] = void 0
      }
      has(xx) {
        return Array.from(this.$items.values()).some((Ex => Ex === xx))
      }
      forEach(xx) {
        this.$items.forEach(((Ex, Hx, Kx) => xx(Ex, Hx, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[jx].pause()
      }
      resumeTracking() {
        this[jx].resume()
      }
      untracked(xx) {
        return this[jx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[jx].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(xx, Ex) {}
      getIndex(xx) {
        return xx
      } [hx](xx) {
        return this.$items.get(xx)
      } [Px](xx) {
        this.$items.delete(xx)
      } [Zx](xx, Ex, Hx) {
        let Kx = null;
        if (this.$items.forEach(((rx, vx) => {
            xx.has(vx) ? Hx(rx) : ((Kx ??= []).push(vx), Ex(rx, vx))
          })), null !== Kx)
          for (let rx = 0; rx < Kx.length; rx++) this[Px](Kx[rx])
      } [dx]() {
        for (const xx in this.deletedItems) delete this.deletedItems[xx]
      }
      _dropView(xx) {
        qE(this, xx)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach(((Ex, Hx) => {
          xx.push("function" === typeof Ex.toJSON ? Ex.toJSON() : Ex)
        })), xx
      }
      clone(xx) {
        let Ex;
        return xx ? Ex = Object.assign(new vK, this) : (Ex = new vK, this.forEach((xx => {
          xx[jx] ? Ex.add(xx.clone()) : Ex.add(xx)
        }))), Ex
      }
    }
    RE("collection", {
      constructor: vK
    });
    class BK {
      [jx];
      [ox];
      [Yx];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= bE()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= bE()).priority = xx
      }
      static[cx] = IH;
      static[Tx] = zH;
      static COLLECTION_KIND = mH;
      static[px](xx, Ex, Hx) {
        return !Hx || "string" === typeof xx[Yx] || Hx.isVisible((xx[hx](Ex) ?? xx.deletedItems[Ex])[jx])
      }
      static is(xx) {
        return void 0 !== xx.set
      }
      constructor(xx) {
        Object.defineProperty(this, jx, {
          value: new DH(this),
          enumerable: !1,
          writable: !0
        }), this[Yx] = void 0, xx && xx.forEach((xx => this.add(xx)))
      }
      static initializeForDecoder() {
        const xx = Object.create(BK.prototype);
        return xx.$items = new Map, xx.deletedItems = {}, xx.$refId = 0, xx[Yx] = void 0, XH(xx), xx
      }
      add(xx) {
        if (this.has(xx)) return !1;
        const Ex = this.$refId++,
          Hx = this[jx];
        return this.$items.set(Ex, xx), Hx.isStreamCollection ? void 0 !== Hx.root && nE(this, Hx.root, Ex) : Hx.change(Ex, rx.ADD), void 0 !== xx[jx] && xx[jx].setParent(this, Hx.root, Ex), Ex
      }
      entries() {
        return this.$items.entries()
      }
      delete(xx) {
        const Ex = this.$items.entries();
        let Hx, Kx;
        for (;
          (Kx = Ex.next()) && !Kx.done;)
          if (xx === Kx.value[1]) {
            Hx = Kx.value[0];
            break
          } if (void 0 === Hx) return !1;
        const rx = this[jx];
        if (rx.isStreamCollection) {
          const xx = rx.root,
            Ex = this.$items.get(Hx);
          return void 0 !== xx && wE(this, xx, this[ox], Hx), void 0 !== Ex?.[jx] && xx?.remove(Ex[jx]), this.deletedItems[Hx] = Ex, this.$items.delete(Hx)
        }
        return this.deletedItems[Hx] = rx.delete(Hx), this.$items.delete(Hx)
      }
      clear() {
        const xx = this[jx];
        xx.discard(), this.$items.clear(), xx.operation(rx.CLEAR)
      } [Gx]() {
        const xx = this[jx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[Gx]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, xx.recycle(), this[ox] = void 0
      }
      has(xx) {
        const Ex = this.$items.values();
        let Hx, Kx = !1;
        for (;
          (Hx = Ex.next()) && !Hx.done;)
          if (xx === Hx.value) {
            Kx = !0;
            break
          } return Kx
      }
      forEach(xx) {
        this.$items.forEach(((Ex, Hx, Kx) => xx(Ex, Hx, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[jx].pause()
      }
      resumeTracking() {
        this[jx].resume()
      }
      untracked(xx) {
        return this[jx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[jx].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(xx, Ex) {}
      getIndex(xx) {
        return xx
      } [hx](xx) {
        return this.$items.get(xx)
      } [Px](xx) {
        this.$items.delete(xx)
      } [Zx](xx, Ex, Hx) {
        let Kx = null;
        if (this.$items.forEach(((rx, vx) => {
            xx.has(vx) ? Hx(rx) : ((Kx ??= []).push(vx), Ex(rx, vx))
          })), null !== Kx)
          for (let rx = 0; rx < Kx.length; rx++) this[Px](Kx[rx])
      } [dx]() {
        for (const xx in this.deletedItems) delete this.deletedItems[xx]
      }
      _dropView(xx) {
        qE(this, xx)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach(((Ex, Hx) => {
          xx.push("function" === typeof Ex.toJSON ? Ex.toJSON() : Ex)
        })), xx
      }
      clone(xx) {
        let Ex;
        return xx ? Ex = Object.assign(new BK, this) : (Ex = new BK, this.forEach((xx => {
          xx[jx] ? Ex.add(xx.clone()) : Ex.add(xx)
        }))), Ex
      }
    }
    RE("set", {
      constructor: BK
    });
    class oK {
      [jx];
      [ox];
      [Yx];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= bE()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= bE()).priority = xx
      }
      static $isStream = !0;
      static[cx] = IH;
      static[Tx] = zH;
      static COLLECTION_KIND = OH;
      static[px](xx, Ex, Hx) {
        if (!Hx) return !0;
        const Kx = xx[hx](Ex);
        return void 0 !== Kx && Hx.isVisible(Kx[jx])
      }
      static is(xx) {
        return xx && void 0 !== xx.stream
      }
      constructor() {
        Object.defineProperty(this, jx, {
          value: new DH(this),
          enumerable: !1,
          writable: !0
        }), this[Yx] = void 0
      }
      static initializeForDecoder() {
        const xx = Object.create(oK.prototype);
        return xx.$items = new Map, xx.$nextPosition = 0, xx._itemIndex = new Map, xx[Yx] = void 0, XH(xx), xx
      }
      add(xx) {
        if (this._itemIndex.has(xx)) return -1;
        const Ex = this.$nextPosition++;
        this.$items.set(Ex, xx), this._itemIndex.set(xx, Ex);
        const Hx = this[jx].root;
        return void 0 !== xx[jx] && xx[jx].setParent(this, Hx, Ex), void 0 !== Hx && nE(this, Hx, Ex), Ex
      }
      remove(xx) {
        const Ex = this._itemIndex.get(xx);
        if (void 0 === Ex) return !1;
        this._itemIndex.delete(xx), this.$items.delete(Ex);
        const Hx = this[jx].root;
        return void 0 !== Hx && (wE(this, Hx, this[ox], Ex), void 0 !== xx[jx] && Hx.remove(xx[jx])), !0
      }
      has(xx) {
        return this._itemIndex.has(xx)
      }
      clear() {
        const xx = this[jx].root;
        if (void 0 !== xx) {
          ! function(xx, Ex, Hx) {
            const Kx = xx._stream;
            if (void 0 !== Kx) {
              Kx.broadcastPending.clear();
              for (const xx of Kx.sentBroadcast) Kx.broadcastDeletes.add(xx);
              Kx.sentBroadcast.clear(), Ex.forEachActiveView((xx => {
                Kx.pendingByView.get(xx.id)?.clear();
                const Ex = Kx.sentByView.get(xx.id);
                if (void 0 !== Ex && Ex.size > 0) {
                  let Kx = xx.changes.get(Hx);
                  void 0 === Kx && (Kx = new Map, xx.changes.set(Hx, Kx));
                  for (const xx of Ex) Kx.set(xx, rx.DELETE);
                  Ex.clear()
                }
              }))
            }
          }(this, xx, this[ox]);
          for (const Ex of this.$items.values()) void 0 !== Ex[jx] && xx.remove(Ex[jx])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(xx) {
        for (const [Ex, Hx] of this.$items) xx(Hx, Ex, this)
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
      setIndex(xx, Ex) {}
      getIndex(xx) {
        return xx
      } [hx](xx) {
        return this.$items.get(xx)
      } [Px](xx) {
        const Ex = this.$items.get(xx);
        void 0 !== Ex && (this._itemIndex.delete(Ex), this.$items.delete(xx))
      } [Zx]() {} [dx]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach((Ex => {
          xx.push("function" === typeof Ex?.toJSON ? Ex.toJSON() : Ex)
        })), xx
      }
      clone(xx) {
        if (xx) {
          return Object.assign(new oK, this)
        }
        const Ex = new oK;
        return Ex.maxPerTick = this.maxPerTick, this.forEach((xx => {
          Ex.add("function" === typeof xx?.clone ? xx.clone() : xx)
        })), Ex
      }
      _dropView(xx) {
        qE(this, xx)
      }
      _unregister() {}
    }
    RE("stream", {
      constructor: oK
    });
    class fK {
      [Rx] = !0;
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
      constructor(xx) {
        this._type = xx
      }
      default (xx) {
        return this._default = xx, this._hasDefault = !0, this
      }
      view(xx) {
        return this._view = xx ?? -1, this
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
        const xx = this._type;
        if (xx && "object" === typeof xx && void 0 !== xx.array) throw new Error(AE);
        return this._stream = !0, this
      }
      priority(xx) {
        return this._streamPriority = xx, this
      }
      deprecated() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = xx, this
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

    function cK(xx) {
      return null != xx && !0 === xx[Rx]
    }

    function TK(xx) {
      return () => new fK(xx)
    }

    function pK(xx) {
      if (cK(xx)) {
        const Ex = xx._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Ex?`use the type name instead: t.array("${Ex}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return xx
    }

    function hK(xx) {
      return new fK({
        quantized: VE(xx)
      })
    }
    const PK = Object.freeze({
        string: TK("string"),
        number: TK("number"),
        boolean: TK("boolean"),
        int8: TK("int8"),
        uint8: TK("uint8"),
        int16: TK("int16"),
        uint16: TK("uint16"),
        int32: TK("int32"),
        uint32: TK("uint32"),
        int64: TK("int64"),
        uint64: TK("uint64"),
        float32: TK("float32"),
        float64: TK("float64"),
        bigint64: TK("bigint64"),
        biguint64: TK("biguint64"),
        ref: xx => new fK(xx),
        array: xx => new fK({
          array: pK(xx)
        }),
        map: xx => new fK({
          map: pK(xx)
        }),
        set: xx => new fK({
          set: pK(xx)
        }),
        collection: xx => new fK({
          collection: pK(xx)
        }),
        stream: xx => {
          const Ex = new fK({
            stream: pK(xx)
          });
          return Ex._stream = !0, Ex
        },
        quantized: hK,
        angle: xx => hK({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: xx?.bits ?? 16
        })
      }),
      ZK = -1;

    function jK(xx) {
      return kE.register(xx), xx
    }

    function YK() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZK;
      return function(Ex, Hx) {
        const Kx = WE.initialize(Ex.constructor);
        WE.setTag(Kx, Hx, xx)
      }
    }

    function SK(xx, Ex) {
      const Hx = WE.initialize(xx.constructor);
      WE.setUnreliable(Hx, Ex)
    }

    function dK(xx, Ex) {
      const Hx = WE.initialize(xx.constructor);
      WE.setPatchOnly(Hx, Ex)
    }

    function GK(xx, Ex) {
      const Hx = WE.initialize(xx.constructor);
      WE.setFullStateOnly(Hx, Ex)
    }

    function uK(xx, Ex) {
      return function(Hx, Kx) {
        const rx = Hx.constructor;
        if (!xx) throw new Error(`${rx.name}: @type() reference provided for "${Kx}" is undefined. Make sure you don't have any circular dependencies.`);
        xx = JE(xx, `${rx.name}.${Kx}`), kE.register(rx);
        const vx = Object.getPrototypeOf(rx)[Symbol.metadata],
          Bx = WE.initialize(rx);
        let ox = Bx[Kx];
        if (void 0 !== Bx[ox]) {
          if (Bx[ox].deprecated) return;
          if (void 0 !== Bx[ox].type) {
            const xx = new Error(`@colyseus/schema: Duplicate '${Kx}' definition on '${rx.name}'.\nCheck @type() annotation`);
            throw new Error(`${xx.message} ${xx.stack.split("\n")[4].trim()}`)
          }
        } else ox = Bx[Qx] ?? (vx && vx[Qx]) ?? -1, ox++;
        if (Ex && Ex.manual) WE.addField(Bx, ox, Kx, xx, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Ex,
            childType: Hx
          } = ME(xx);
          WE.addField(Bx, ox, Kx, xx, RK(Kx, ox, Hx, Ex))
        }
        Bx[tx][Kx] && Object.defineProperty(Hx, Kx, Bx[tx][Kx]), ("string" === typeof xx || IE(xx)) && (Bx[bx] || Object.defineProperty(Bx, bx, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Bx[bx][ox] = "string" === typeof xx ? EE[xx] : UE(xx.quantized))
      }
    }
    const aK = {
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

    function RK(xx, Ex, Hx, Kx) {
      let vx;
      return vx = Kx ? function(xx, Ex, Hx, Kx) {
        const vx = Kx.constructor === HK,
          Bx = Kx.constructor === rK;
        return function(xx) {
          const Kx = this[ax],
            ox = Kx[Ex];
          if (xx !== ox) {
            if (void 0 !== xx && null !== xx) {
              if (!vx || xx instanceof HK)
                if (!Bx || xx instanceof rK) xx[Yx] = Hx;
                else {
                  const Ex = new rK;
                  if (Ex[Yx] = Hx, xx instanceof Map) xx.forEach(((xx, Hx) => Ex.set(Hx, xx)));
                  else
                    for (const Hx in xx) Ex.set(Hx, xx[Hx]);
                  xx = Ex
                }
              else {
                const Ex = new HK;
                Ex[Yx] = Hx, Ex.push(...xx), xx = Ex
              }
              const Kx = this[jx],
                cx = this.constructor;
              void 0 !== ox && null !== ox && ox[jx] ? (Kx.root?.remove(ox[jx]), cx[fx](Kx, Ex, rx.DELETE_AND_ADD)) : cx[fx](Kx, Ex, rx.ADD), xx[jx]?.setParent(this, Kx.root, Ex)
            } else void 0 !== ox && null !== ox && this[jx].delete(Ex);
            Kx[Ex] = xx
          }
        }
      }(0, Ex, Hx, Kx) : "string" === typeof Hx ? function(xx, Ex, Hx) {
        const Kx = aK[Hx],
          vx = "string" === Hx,
          Bx = "boolean" === Hx;
        return function(Hx) {
          const ox = this[ax],
            cx = ox[Ex];
          if (Hx !== cx) {
            if (void 0 !== Hx && null !== Hx) {
              if (!Bx && void 0 !== Kx && typeof Hx !== Kx && (!vx || null !== Hx)) {
                const Ex = Hx && Hx.constructor ? ` (${Hx.constructor.name})` : "";
                throw new CH(`a '${Kx}' was expected, but '${JSON.stringify(Hx)}'${Ex} was provided in ${this.constructor.name}#${xx}`)
              }
              this.constructor[fx](this[jx], Ex, rx.ADD)
            } else void 0 !== cx && null !== cx && this[jx].delete(Ex);
            ox[Ex] = Hx
          }
        }
      }(xx, Ex, Hx) : IE(Hx) ? function(xx, Ex, Hx) {
        return function(Kx) {
          const vx = this[ax],
            Bx = vx[Ex];
          if (void 0 !== Kx && null !== Kx) {
            if ("number" !== typeof Kx) throw new CH(`a 'number' was expected, but '${JSON.stringify(Kx)}' was provided in ${this.constructor.name}#${xx}`);
            if ((Kx = yE(Hx, lE(Hx, Kx))) === Bx) return;
            this.constructor[fx](this[jx], Ex, rx.ADD)
          } else {
            if (Kx === Bx) return;
            void 0 !== Bx && null !== Bx && this[jx].delete(Ex)
          }
          vx[Ex] = Kx
        }
      }(xx, Ex, Hx.quantized) : function(xx, Ex, Hx) {
        return function(Kx) {
          const vx = this[ax],
            Bx = vx[Ex];
          if (Kx !== Bx) {
            if (void 0 !== Kx && null !== Kx) {
              sH(Kx, Hx, this, xx);
              const vx = this[jx],
                ox = this.constructor;
              void 0 !== Bx && null !== Bx && Bx[jx] ? (vx.root?.remove(Bx[jx]), ox[fx](vx, Ex, rx.DELETE_AND_ADD)) : ox[fx](vx, Ex, rx.ADD), Kx[jx]?.setParent(this, vx.root, Ex)
            } else void 0 !== Bx && null !== Bx && this[jx].delete(Ex);
            vx[Ex] = Kx
          }
        }
      }(xx, Ex, Hx), {
        get: function() {
          return this[ax][Ex]
        },
        set: vx,
        enumerable: !0,
        configurable: !0
      }
    }

    function tK() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Ex, Hx) {
        const Kx = WE.initialize(Ex.constructor);
        WE.setDeprecated(Kx, Hx), xx && (Kx[tx] ??= {}, Kx[tx][Hx] = {
          get: function() {
            throw new Error(`${Hx} is deprecated.`)
          },
          set: function(xx) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Ex, Hx, Kx[tx][Hx]))
      }
    }
    let AK = !1;

    function bK(xx, Ex, Hx) {
      AK || (AK = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Kx in Ex) uK(Ex[Kx], Hx)(xx.prototype, Kx);
      return xx
    }

    function QK(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK;
      if (null == xx || "object" !== typeof xx) throw new Error(`schema(): first argument must be a fields object (got ${typeof xx}).`);
      const Kx = {},
        rx = {},
        vx = {},
        Bx = {},
        ox = (xx, Ex) => {
          if (Ex.hasDefault)((xx, Ex) => {
            "function" === typeof Ex ? Bx[xx] = Ex : Ex && "function" === typeof Ex.clone ? Bx[xx] = () => Ex.clone() : vx[xx] = Ex
          })(xx, Ex.default);
          else if (!Ex.optional) {
            const Hx = function(xx) {
              if (xx && "object" === typeof xx) {
                if (void 0 !== xx.array) return () => new HK;
                if (void 0 !== xx.map) return () => new rK;
                if (void 0 !== xx.set) return () => new BK;
                if (void 0 !== xx.collection) return () => new vK;
                if (void 0 !== xx.stream) return () => new oK
              } else if ("function" === typeof xx && wK.is(xx) && (!xx.prototype.initialize || 0 === xx.prototype.initialize.length)) return () => new xx
            }(Ex.type);
            Hx && (Bx[xx] = Hx)
          }
        },
        fx = {},
        cx = [],
        Tx = [],
        px = {},
        hx = [],
        Px = [],
        Zx = {},
        jx = [];
      for (const ax in xx) {
        const Hx = xx[ax],
          vx = `schema(${Ex?`'${Ex}'`:""}): field '${ax}'`;
        if (cK(Hx)) {
          const xx = Hx.toDefinition();
          if (xx.noSync) {
            if (void 0 !== xx.view || xx.unreliable || xx.patchOnly || xx.fullStateOnly || xx.stream) throw new Error(`${vx} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            ox(ax, xx);
            continue
          }
          if (xx.patchOnly && xx.fullStateOnly) throw new Error(`${vx} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Ex = JE(xx.type, vx);
          if ("function" === typeof Ex && !wK.is(Ex)) throw new Error(`${vx} is a synced ref to non-Schema class '${Ex.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Kx[ax] = Ex, void 0 !== xx.view && (fx[ax] = xx.view), xx.unreliable && cx.push(ax), xx.patchOnly && Tx.push(ax), xx.deprecated && (px[ax] = xx.deprecatedThrows), xx.fullStateOnly && hx.push(ax), xx.stream && Px.push(ax), void 0 !== xx.streamPriority && (Zx[ax] = xx.streamPriority), xx.optional && jx.push(ax), ox(ax, xx)
        } else {
          if ("function" !== typeof Hx) throw new Error(`${vx} must be a t.* builder, Schema subclass, or method (got ${typeof Hx}).`);
          wK.is(Hx) ? (Kx[ax] = Hx, Hx.prototype.initialize && 0 !== Hx.prototype.initialize.length || (Bx[ax] = () => new Hx)) : rx[ax] = Hx
        }
      }
      const Yx = xx => {
          for (const Ex in vx) xx[Ex] = vx[Ex];
          for (const Ex in Bx) xx[Ex] = Bx[Ex]()
        },
        Sx = () => {
          const xx = {};
          return Yx(xx), xx
        },
        dx = "function" === typeof rx.initialize,
        Gx = rx.initialize ?? Hx._initialize,
        ux = class extends Hx {
          constructor() {
            for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
            const rx = Ex[0];
            void 0 === rx ? (super(), Yx(this)) : super(Object.assign(Sx(), dx ? (xx => {
              const Ex = Object.keys(Kx),
                Hx = {};
              for (const Kx in xx) Ex.includes(Kx) || (Hx[Kx] = xx[Kx]);
              return Hx
            })(rx) : rx)), Gx && new.target === ux && Gx.apply(this, Ex)
          }
        };
      Ex && Object.defineProperty(ux, "name", {
        value: Ex
      }), WE.setFields(ux, Kx), ux._getDefaultValues = Sx, ux._initialize = Gx, Object.assign(ux.prototype, rx);
      for (const ax in fx) YK(fx[ax])(ux.prototype, ax);
      for (const ax of cx) SK(ux.prototype, ax);
      for (const ax of Tx) dK(ux.prototype, ax);
      for (const ax in px) tK(px[ax])(ux.prototype, ax);
      if (hx.length > 0 || Px.length > 0) {
        const xx = ux[Symbol.metadata];
        for (const Ex of hx) WE.setFullStateOnly(xx, Ex);
        for (const Ex of Px) WE.setStream(xx, Ex);
        for (const Ex in Zx) WE.setStreamPriority(xx, Ex, Zx[Ex])
      }
      if (jx.length > 0) {
        const xx = ux[Symbol.metadata];
        for (const Ex of jx) xx[xx[Ex]].optional = !0
      }
      return ux.extend = (xx, Ex) => QK(xx, Ex, ux), ux
    }

    function nK(xx) {
      const Ex = xx[jx].root,
        Hx = {
          ops: {},
          refs: []
        };
      let Kx = Ex.changes.next;
      for (; Kx;) {
        const xx = Kx.changeTree;
        void 0 !== xx ? (Hx.refs.push(`refId#${xx.ref[ox]}`), xx.forEach(((xx, Ex) => {
          if (xx < 0 || !Ex) return;
          const Kx = rx[Ex];
          Hx.ops[Kx] || (Hx.ops[Kx] = 0), Hx.ops[Kx]++
        })), Kx = Kx.next) : Kx = Kx.next
      }
      return Hx
    }
    class wK {
      static[cx] = gH;
      static[Tx] = iH;
      [ox];
      [ax];
      static initialize(xx) {
        Object.defineProperty(xx, jx, {
          value: new DH(xx),
          enumerable: !1,
          writable: !0
        }), xx[ax] = []
      }
      static initializeForDecoder() {
        const xx = Object.create(this.prototype);
        return XH(xx), xx[ax] = [], xx
      }
      static reset(xx) {
        const Ex = xx?.[jx];
        if (void 0 === Ex || "function" !== typeof Ex.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Ex.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${xx.constructor.name}) with multiple parents.`);
        xx[Gx]()
      } [Gx]() {
        const xx = this.constructor[Symbol.metadata],
          Ex = xx?.[nx] ?? [],
          Hx = this[ax];
        for (let Kx = 0; Kx < Ex.length; Kx++) {
          const xx = Hx[Ex[Kx]];
          xx?.[Gx]?.()
        }
        this[jx].recycle(), this[ox] = void 0
      }
      static is(xx) {
        const Ex = xx[Symbol.metadata];
        return "object" === typeof Ex && null !== Ex
      }
      static isSchema(xx) {
        return "function" === typeof xx?.assign
      }
      static[fx](xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx.ADD;
        xx.change(Ex, Hx)
      }
      static[px](xx, Ex, Hx) {
        const Kx = xx.constructor[Symbol.metadata],
          rx = Kx[Ex]?.tag;
        return void 0 === Hx ? void 0 === rx : void 0 === rx || (rx === ZK ? Hx.isChangeTreeVisible(xx[jx]) : Hx.hasTagOnTree(xx[jx], rx))
      }
      constructor(xx) {
        wK.initialize(this), xx && wK.assignProps(this, xx)
      }
      assign(xx) {
        return wK.assignProps(this, xx), this
      }
      static assignProps(xx, Ex) {
        const Hx = xx.constructor[Symbol.metadata];
        if (Hx && void 0 !== Hx[Qx])
          for (let rx = 0; rx <= Hx[Qx]; rx++) {
            const Kx = Hx[rx];
            if (!Kx) continue;
            const vx = Ex[Kx.name];
            void 0 !== vx && (xx[Kx.name] = vx)
          }
        const Kx = Object.keys(Ex);
        for (let rx = 0; rx < Kx.length; rx++) {
          const vx = Kx[rx];
          Hx && void 0 !== Hx[vx] || (xx[vx] = Ex[vx])
        }
      }
      restore(xx) {
        const Ex = this.constructor[Symbol.metadata];
        for (const Hx in Ex) {
          const Kx = Ex[Hx],
            rx = Kx.name,
            vx = Kx.type,
            Bx = xx[rx];
          if (void 0 !== Bx && null !== Bx)
            if ("string" === typeof vx) this[rx] = Bx;
            else if (wK.is(vx)) {
            const xx = new vx;
            xx.restore(Bx), this[rx] = xx
          } else if ("object" === typeof vx) {
            const xx = Object.keys(vx)[0],
              Ex = vx[xx];
            if ("map" === xx) {
              const xx = this[rx];
              for (const Hx in Bx)
                if (wK.is(Ex)) {
                  const Kx = new Ex;
                  Kx.restore(Bx[Hx]), xx.set(Hx, Kx)
                } else xx.set(Hx, Bx[Hx])
            } else if ("array" === xx) {
              const xx = this[rx];
              for (let Hx = 0; Hx < Bx.length; Hx++)
                if (wK.is(Ex)) {
                  const Kx = new Ex;
                  Kx.restore(Bx[Hx]), xx.push(Kx)
                } else xx.push(Bx[Hx])
            }
          }
        }
        return this
      }
      setDirty(xx, Ex) {
        const Hx = this.constructor[Symbol.metadata];
        this[jx].change(Hx[Hx[xx]].index, Ex)
      }
      pauseTracking() {
        this[jx].pause()
      }
      resumeTracking() {
        this[jx].resume()
      }
      untracked(xx) {
        return this[jx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[jx].paused
      }
      clone() {
        const xx = Object.create(this.constructor.prototype);
        wK.initialize(xx);
        const Ex = this.constructor[Symbol.metadata];
        for (const Hx in Ex) {
          const Kx = Ex[Hx].name;
          "object" === typeof this[Kx] && "function" === typeof this[Kx]?.clone ? xx[Kx] = this[Kx].clone() : xx[Kx] = this[Kx]
        }
        return xx
      }
      toJSON() {
        const xx = {},
          Ex = this.constructor[Symbol.metadata];
        for (const Hx in Ex) {
          const Kx = Ex[Hx],
            rx = Kx.name;
          Kx.deprecated || null === this[rx] || "undefined" === typeof this[rx] || (xx[rx] = "function" === typeof this[rx].toJSON ? this[rx].toJSON() : this[rx])
        }
        return xx
      }
      discardAllChanges() {
        this[jx].discardAll()
      } [hx](xx) {
        return this[this.constructor[Symbol.metadata][xx].name]
      } [Px](xx) {
        this[this.constructor[Symbol.metadata][xx].name] = void 0
      }
      static debugRefIds(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const vx = Ex ? ` - ${JSON.stringify(xx.toJSON())}` : "",
          Bx = xx[jx],
          fx = xx[ox],
          cx = Kx ? Kx.root.refCount[fx] : Bx.refCount,
          Tx = cx > 1 ? ` [\xd7${cx}]` : "";
        let px = `${function(xx){return new Array(xx).fill(0).map(((Ex,Hx)=>Hx===xx-1?"\u2514\u2500 ":"   ")).join("")}(Hx)}${rx}${xx.constructor.name} (refId: ${fx})${Tx}${vx}\n`;
        return Bx.forEachChild(((rx, vx) => {
          let Bx = vx;
          "number" === typeof vx && xx.$indexes && (Bx = xx.$indexes.get(vx) ?? vx);
          const ox = void 0 !== xx.forEach && void 0 !== Bx ? `["${Bx}"]: ` : "";
          px += this.debugRefIds(rx.ref, Ex, Hx + 1, Kx, ox)
        })), px
      }
      static debugRefIdEncodingOrder(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Hx = [],
          Kx = xx[jx];
        if ("changes" === Ex) {
          let xx = Kx.root.changes?.next;
          for (; xx;) xx.changeTree && Hx.push(xx.changeTree.ref[ox]), xx = xx.next;
          return Hx
        }
        const rx = "allFilteredChanges" === Ex,
          vx = new Set,
          Bx = xx => {
            vx.has(xx) || (vx.add(xx), xx.isFiltered === rx && Hx.push(xx.ref[ox]), xx.forEachChild(((xx, Ex) => Bx(xx))))
          };
        return Bx(Kx), Hx
      }
      static debugRefIdsFromDecoder(xx) {
        return this.debugRefIds(xx.state, !1, 0, xx)
      }
      static debugChanges(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = xx[jx],
          Kx = Ex ? "allChanges" : "changes";
        let vx = `${xx.constructor.name} (${xx[ox]}) -> .${Kx}:\n`;
        return Ex ? Hx.forEachLive((xx => {
          vx += `- [${xx}]: ADD (${JSON.stringify(Hx.getValue(Number(xx),!0))})\n`
        })) : Hx.forEach(((xx, Ex) => {
          xx < 0 || !Ex || (vx += `- [${xx}]: ${rx[Ex]} (${JSON.stringify(Hx.getValue(Number(xx),!1))})\n`)
        })), vx
      }
    }
    vx(wK);
    const DK = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class FK {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const xx = {};
        for (const Ex in this.changeTrees) xx[Ex] = this.changeTrees[Ex].refCount;
        return xx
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
      enqueueFilterRefresh(xx) {
        this.types.hasFilters && (xx.flags & nH || (xx.flags |= nH, this.pendingFilterRefresh.push(xx)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(xx) {
        this._freeViewIds.push(xx)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(xx) {
        this.activeViews.set(xx.id, new WeakRef(xx))
      }
      unregisterView(xx) {
        this.activeViews.delete(xx.id);
        const Ex = xx.id;
        for (const Hx of this.streamTrees) Hx._dropView(Ex)
      }
      forEachActiveView(xx) {
        for (const [Ex, Hx] of this.activeViews) {
          const Kx = Hx.deref();
          if (void 0 !== Kx) xx(Kx);
          else {
            this.activeViews.delete(Ex);
            for (const xx of this.streamTrees) xx._dropView(Ex)
          }
        }
      }
      registerStream(xx) {
        this.streamTrees.add(xx)
      }
      unregisterStream(xx) {
        this.streamTrees.delete(xx)
      }
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = xx, this.nextUniqueId = Ex
      }
      add(xx) {
        const Ex = xx.ref;
        void 0 === Ex[ox] && (DK.value = this.nextUniqueId++, Object.defineProperty(Ex, ox, DK));
        const Hx = Ex[ox],
          Kx = void 0 === this.changeTrees[Hx];
        Kx && (this.changeTrees[Hx] = xx), xx.needsRestage && (xx.needsRestage = !1, xx.forEachLiveWithCtx(xx, HH));
        const rx = Kx ? 0 : xx.refCount;
        return xx.refCount = rx + 1, rx > 0 && this.enqueueFilterRefresh(xx), Kx
      }
      remove(xx) {
        const Ex = xx.refCount - 1;
        if (Ex <= 0) {
          if (xx.root = void 0, delete this.changeTrees[xx.ref[ox]], xx.isStreamCollection) {
            const Ex = xx.ref;
            Ex._unregister?.(), this.unregisterStream(Ex)
          }
          this.removeFromQueue(xx), this.removeFromUnreliableQueue(xx), xx.refCount = 0, xx.needsRestage = !0, xx.forEachChild(((Ex, Hx) => {
            Ex.removeParent(xx.ref) && (void 0 === Ex.parentRef || Ex.refCount > 0 ? this.remove(Ex) : this.moveNextToParent(Ex))
          }))
        } else xx.refCount = Ex, this.enqueueFilterRefresh(xx), this.recursivelyMoveNextToParent(xx);
        return Ex
      }
      recursivelyMoveNextToParent(xx) {
        this.moveNextToParent(xx), xx.forEachChild(((xx, Ex) => this.recursivelyMoveNextToParent(xx)))
      }
      moveNextToParent(xx) {
        xx.changesNode && this._moveNextToParentInList(this.changes, xx, xx.changesNode, "changesNode"), xx.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, xx, xx.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(xx, Ex, Hx, Kx) {
        const rx = Ex.parent;
        if (!rx || !rx[jx]) return;
        const vx = rx[jx][Kx];
        vx && vx !== Hx && (Hx.position > vx.position || (Hx.prev ? Hx.prev.next = Hx.next : xx.next = Hx.next, Hx.next ? Hx.next.prev = Hx.prev : xx.tail = Hx.prev, Hx.prev = xx.tail, Hx.next = void 0, xx.tail.next = Hx, xx.tail = Hx, Hx.position = xx.nextPosition++))
      }
      enqueueChangeTree(xx) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.changesNode) || (xx.changesNode = this._appendToList(this.changes, xx))
      }
      enqueueUnreliable(xx) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.unreliableChangesNode) || (xx.unreliableChangesNode = this._appendToList(this.unreliableChanges, xx))
      }
      _appendToList(xx, Ex) {
        const Hx = this._nodePool;
        let Kx;
        return Hx.length > 0 ? (Kx = Hx.pop(), Kx.changeTree = Ex, Kx.next = void 0, Kx.prev = void 0) : Kx = {
          changeTree: Ex,
          next: void 0,
          prev: void 0,
          position: 0
        }, xx.next ? (Kx.prev = xx.tail, xx.tail.next = Kx, xx.tail = Kx) : (xx.nextPosition = 0, xx.next = Kx, xx.tail = Kx), Kx.position = xx.nextPosition++, Kx
      }
      releaseNode(xx) {
        xx.changeTree = void 0, xx.prev = void 0, xx.next = void 0, this._nodePool.push(xx)
      }
      removeFromQueue(xx) {
        return this._removeNode(this.changes, xx, xx.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(xx) {
        return this._removeNode(this.unreliableChanges, xx, xx.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(xx, Ex, Hx, Kx) {
        return !(!Hx || Hx.changeTree !== Ex) && (Hx.prev ? Hx.prev.next = Hx.next : xx.next = Hx.next, Hx.next ? Hx.next.prev = Hx.prev : xx.tail = Hx.prev, Ex[Kx] = void 0, this.releaseNode(Hx), !0)
      }
    }

    function XK(xx, Ex) {
      if (-1 === Ex || Ex >= xx.length) return !1;
      const Hx = xx.length - 1;
      for (let Kx = Ex; Kx < Hx; Kx++) xx[Kx] = xx[Kx + 1];
      return xx.length = Hx, !0
    }

    function qK(xx, Ex, Hx) {
      const Kx = ~Hx,
        rx = xx.changeTrees;
      for (const vx in rx) {
        const xx = rx[vx],
          Hx = xx.visibleViews;
        void 0 !== Hx && Ex < Hx.length && (Hx[Ex] &= Kx);
        const Bx = xx.subscribedViews;
        void 0 !== Bx && Ex < Bx.length && (Bx[Ex] &= Kx);
        const ox = xx.tagViews;
        void 0 !== ox && ox.forEach((xx => {
          Ex < xx.length && (xx[Ex] &= Kx)
        }))
      }
    }
    const gK = new FinalizationRegistry((xx => {
      let {
        root: Ex,
        id: Hx,
        slot: Kx,
        bit: rx
      } = xx;
      qK(Ex, Kx, rx), Ex.activeViews.delete(Hx);
      for (const vx of Ex.streamTrees) vx._dropView(Hx);
      Ex.releaseViewId(Hx)
    }));

    function VK(xx) {
      if (void 0 === xx) return "undefined";
      if (null === xx) return "null";
      const Ex = typeof xx;
      return "string" === Ex ? JSON.stringify(xx.length > 30 ? `${xx.slice(0,30)}\u2026` : xx) : "object" !== Ex && "function" !== Ex ? `${Ex} ${String(xx)}` : Array.isArray(xx) ? `Array(${xx.length})` : xx.constructor?.name ?? "Object"
    }
    class IK {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = xx, xx && (this.items = [])
      }
      _bindRoot(xx) {
        void 0 === this._root && (this._root = xx, this.id = xx.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), xx.registerView(this), gK.register(this, {
          root: xx,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), qK(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), gK.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(xx) {
        const Ex = xx.visibleViews,
          Hx = this._slot;
        return void 0 !== Ex && Hx < Ex.length && 0 !== (Ex[Hx] & this._bit)
      }
      markVisible(xx) {
        const Ex = this._slot;
        let Hx = xx.visibleViews;
        for (void 0 === Hx && (Hx = xx.visibleViews = []); Hx.length <= Ex;) Hx.push(0);
        Hx[Ex] |= this._bit
      }
      unmarkVisible(xx) {
        const Ex = xx.visibleViews;
        if (void 0 === Ex) return;
        const Hx = this._slot;
        Hx < Ex.length && (Ex[Hx] &= ~this._bit)
      }
      isSubscribed(xx) {
        const Ex = xx.subscribedViews,
          Hx = this._slot;
        return void 0 !== Ex && Hx < Ex.length && 0 !== (Ex[Hx] & this._bit)
      }
      _setSubscribed(xx) {
        const Ex = this._slot;
        let Hx = xx.subscribedViews;
        for (void 0 === Hx && (Hx = xx.subscribedViews = []); Hx.length <= Ex;) Hx.push(0);
        Hx[Ex] |= this._bit
      }
      _clearSubscribed(xx) {
        const Ex = xx.subscribedViews;
        if (void 0 === Ex) return;
        const Hx = this._slot;
        Hx < Ex.length && (Ex[Hx] &= ~this._bit)
      }
      hasTagOnTree(xx, Ex) {
        const Hx = xx.tagViews;
        if (void 0 === Hx) return !1;
        const Kx = this._slot,
          rx = this._bit;
        for (let vx = Ex; 0 !== vx; vx &= vx - 1) {
          const xx = Hx.get(vx & -vx);
          if (void 0 !== xx && Kx < xx.length && 0 !== (xx[Kx] & rx)) return !0
        }
        return !1
      }
      addTag(xx, Ex) {
        if (Ex === ZK) return;
        let Hx = xx.tagViews;
        void 0 === Hx && (Hx = xx.tagViews = new Map);
        const Kx = this._slot,
          rx = this._bit;
        for (let vx = Ex; vx > 0; vx &= vx - 1) {
          const xx = vx & -vx;
          let Ex = Hx.get(xx);
          for (void 0 === Ex && (Ex = [], Hx.set(xx, Ex)); Ex.length <= Kx;) Ex.push(0);
          Ex[Kx] |= rx
        }
      }
      removeTag(xx, Ex) {
        if (Ex === ZK) return;
        const Hx = xx.tagViews;
        if (void 0 === Hx) return;
        const Kx = this._slot,
          rx = ~this._bit;
        for (let vx = Ex; vx > 0; vx &= vx - 1) {
          const xx = Hx.get(vx & -vx);
          void 0 !== xx && Kx < xx.length && (xx[Kx] &= rx)
        }
      }
      removeAllTagsOnTree(xx) {
        const Ex = xx.tagViews;
        if (void 0 === Ex) return;
        const Hx = this._slot,
          Kx = ~this._bit;
        Ex.forEach((xx => {
          Hx < xx.length && (xx[Hx] &= Kx)
        }))
      }
      add(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZK,
          Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(xx, Ex, Hx, !1)
      }
      _addImmediate(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZK;
        this._add(xx, Ex, !0, !0)
      }
      _add(xx, Ex, Hx, Kx) {
        const vx = xx?.[jx];
        if (!vx) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${VK(xx)}`), !1;
        const Bx = vx.parent;
        if (!Bx && 0 !== xx[ox]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${vx.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== vx.root && this._bindRoot(vx.root);
        const fx = Bx?.[jx];
        if (!Kx && fx?.isStreamCollection) return XE(Bx, this.id, vx.parentIndex), !0;
        const cx = xx.constructor[Symbol.metadata],
          Tx = this.isVisible(vx);
        if (!this.iterable || !Hx || Tx && -1 !== this.items.indexOf(xx) || this.items.push(xx), this.markVisible(vx), Hx && Bx && this.addParentOf(vx, Ex), !Kx && vx.isStreamCollection) return !0;
        if (Ex === ZK && vx.isNew) return this._markSubtreeVisible(vx, Ex), !1;
        let px = this.changes.get(xx[ox]);
        void 0 === px && (px = new Map, this.changes.set(xx[ox], px));
        let hx = !1;
        const Px = vx.encDescriptor.tags;
        if (vx.forEachChild(((xx, Hx) => {
            const Kx = Px[Hx];
            if (void 0 !== Kx) {
              if (!(Kx === ZK || Ex !== ZK && 0 !== (Kx & Ex))) return
            }
            this.add(xx.ref, Ex, !1) && (hx = !0)
          })), Ex !== ZK) {
          this.addTag(vx, Ex);
          const xx = cx?.[Dx];
          if (void 0 !== xx)
            for (let Hx = Ex; Hx > 0; Hx &= Hx - 1) xx[Hx & -Hx]?.forEach((xx => {
              vx.getChange(xx) !== rx.DELETE && px.set(xx, rx.ADD)
            }))
        }
        if ((Ex === ZK || !Tx) && (!vx.isNew || hx))
          if (vx.isArray && "string" !== typeof vx.refTarget[Yx]) vx.refTarget.items.length > 0 && (px.set(-1, rx.ADD), hx = !0);
          else {
            const xx = vx.encDescriptor.tags;
            vx.forEachLive((Hx => {
              const Kx = xx[Hx];
              (void 0 === Kx || Kx === ZK || Ex !== ZK && 0 !== (Kx & Ex)) && (px.set(Hx, rx.ADD), hx = !0)
            }))
          } return hx
      }
      _markSubtreeVisible(xx, Ex) {
        const Hx = xx.encDescriptor.tags;
        xx.forEachChild(((xx, Kx) => {
          const rx = Hx[Kx];
          if (void 0 !== rx) {
            if (!(rx === ZK || Ex !== ZK && 0 !== (rx & Ex))) return
          }
          xx.isNew ? (this.markVisible(xx), this._markSubtreeVisible(xx, Ex)) : this._add(xx.ref, Ex, !1, !1)
        }))
      }
      addParentOf(xx, Ex) {
        const Hx = xx.parent[jx],
          Kx = xx.parentIndex;
        this.isVisible(Hx) || this.markVisible(Hx);
        const vx = Hx.parent?.[jx];
        if (vx && this.addParentOf(Hx, Ex), Hx.hasFilteredFields && Hx.getChange(Kx) !== rx.DELETE) {
          let vx = this.changes.get(Hx.ref[ox]);
          void 0 === vx && (vx = new Map, this.changes.set(Hx.ref[ox], vx));
          const Bx = Hx.encDescriptor.tags[Kx];
          void 0 !== Bx && Bx !== ZK && 0 !== (Bx & Ex) && this.addTag(Hx, Ex), vx.set(Hx.isArray ? xx : Kx, rx.ADD)
        }
      }
      _touchAncestorsOf(xx) {
        let Ex = xx.parent?.[jx];
        if (void 0 === Ex) return;
        const Hx = [];
        for (; void 0 !== Ex;) {
          if (Ex.hasFilteredFields) {
            const xx = Ex.ref[ox];
            if (this.changes.has(xx)) break;
            Hx.push(Ex)
          }
          Ex = Ex.parent?.[jx]
        }
        for (let Kx = Hx.length - 1; Kx >= 0; Kx--) this.changes.set(Hx[Kx].ref[ox], new Map)
      }
      remove(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZK,
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = xx?.[jx];
        if (!Kx) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${VK(xx)}`), this;
        const vx = Kx.parent?.[jx];
        if (vx?.isStreamCollection) return this.unmarkVisible(Kx), this.iterable && !Hx && XK(this.items, this.items.indexOf(xx)),
          function(xx, Ex, Hx, Kx, vx) {
            const Bx = xx._stream;
            if (void 0 === Bx) return !1;
            const ox = Bx.pendingByView.get(Ex);
            if (ox?.has(Kx)) return ox.delete(Kx), !1;
            const fx = Bx.sentByView.get(Ex);
            if (fx?.has(Kx)) {
              fx.delete(Kx);
              let xx = vx.get(Hx);
              return void 0 === xx && (xx = new Map, vx.set(Hx, xx)), xx.set(Kx, rx.DELETE), !0
            }
          }(Kx.parent, this.id, Kx.parent[ox], Kx.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Kx), this;
        if (Kx.isStreamCollection) {
          this.unmarkVisible(Kx), this.iterable && !Hx && XK(this.items, this.items.indexOf(xx));
          const Ex = Kx.ref,
            vx = Ex._stream;
          if (void 0 !== vx) {
            vx.pendingByView.get(this.id)?.clear();
            const xx = vx.sentByView.get(this.id);
            if (void 0 !== xx && xx.size > 0) {
              const Hx = Ex[ox];
              let Kx = this.changes.get(Hx);
              void 0 === Kx && (Kx = new Map, this.changes.set(Hx, Kx));
              for (const Ex of xx) Kx.set(Ex, rx.DELETE);
              xx.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Kx), this.iterable && !Hx && XK(this.items, this.items.indexOf(xx));
        const Bx = Kx.ref,
          fx = Bx.constructor[Symbol.metadata],
          cx = Bx[ox];
        this._touchAncestorsOf(Kx);
        let Tx = this.changes.get(cx);
        if (void 0 === Tx && (Tx = new Map, this.changes.set(cx, Tx)), Ex === ZK) {
          const xx = Kx.parent;
          if (xx && !WE.isValidInstance(xx) && Kx.isFiltered) {
            const Ex = vx.isArray ? Kx : Kx.parentIndex,
              Hx = xx[ox];
            let Bx = this.changes.get(Hx);
            void 0 === Bx ? (Bx = new Map, this.changes.set(Hx, Bx)) : Bx.get(Ex) === rx.ADD && this._dropPendingEntries(Kx), Bx.set(Ex, rx.DELETE), this._recursiveDeleteVisibleChangeTree(Kx)
          } else fx?.[wx]?.forEach((xx => this._removeViewField(Kx, Tx, xx)))
        } else {
          const xx = fx?.[Dx];
          if (void 0 !== xx)
            for (let Hx = Ex; Hx > 0; Hx &= Hx - 1) xx[Hx & -Hx]?.forEach((xx => this._removeViewField(Kx, Tx, xx)))
        }
        return void 0 === Ex ? this.removeAllTagsOnTree(Kx) : this.removeTag(Kx, Ex), this
      }
      has(xx) {
        return this.isVisible(xx[jx])
      }
      hasTag(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZK;
        return this.hasTagOnTree(xx[jx], Ex)
      }
      subscribe(xx, Ex) {
        const Hx = xx?.[jx];
        if (!Hx) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${VK(xx)}`), this;
        if (void 0 === this._root && void 0 !== Hx.root && this._bindRoot(Hx.root), void 0 !== Ex)
          if (Hx.isStreamCollection) {
            const Hx = QE(xx);
            null === Ex ? Hx.priorityByView?.delete(this.id) : (Hx.priorityByView ??= new Map).set(this.id, Ex)
          } else {
            const Ex = xx?.constructor?.name ?? "collection",
              Kx = Hx.parent;
            if (void 0 === Kx) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Ex} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const xx = Kx?.constructor?.[Symbol.metadata]?.[Hx.parentIndex]?.name,
                rx = xx ? `${Kx.constructor.name}#${xx}` : Ex;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${rx} is a ${Ex}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Hx)) return this;
        const Kx = void 0 !== Hx.parent && !this.isVisible(Hx);
        if (Kx ? (this.addParentOf(Hx, ZK), this._add(xx, ZK, !1, !1)) : this.markVisible(Hx), this._setSubscribed(Hx), Hx.isStreamCollection) {
          const Ex = xx;
          Hx.forEachChild(((xx, Hx) => {
            XE(Ex, this.id, Hx)
          }))
        } else Kx || Hx.forEachChild((xx => {
          this.markVisible(xx)
        }));
        return this
      }
      unsubscribe(xx) {
        const Ex = xx?.[jx];
        if (!Ex) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${VK(xx)}`), this;
        if (!this.isSubscribed(Ex)) return this;
        this._clearSubscribed(Ex);
        const Hx = Ex.ref[ox];
        if (Ex.isStreamCollection) {
          const Ex = xx._stream;
          if (void 0 !== Ex) {
            Ex.pendingByView.get(this.id)?.clear();
            const xx = Ex.sentByView.get(this.id);
            if (void 0 !== xx && xx.size > 0) {
              let Ex = this.changes.get(Hx);
              void 0 === Ex && (Ex = new Map, this.changes.set(Hx, Ex));
              for (const Hx of xx) Ex.set(Hx, rx.DELETE);
              xx.clear()
            }
          }
        } else {
          const xx = Ex.isArray;
          let Kx = this.changes.get(Hx);
          Ex.forEachChild(((Ex, vx) => {
            void 0 === Kx && (Kx = new Map, this.changes.set(Hx, Kx)), Kx.set(xx ? Ex : vx, rx.DELETE), this.unmarkVisible(Ex)
          }))
        }
        return this.unmarkVisible(Ex), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let xx = 0, Ex = this.items.length; xx < Ex; xx++) this.remove(this.items[xx], ZK, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(xx) {
        let Ex = this.isVisible(xx);
        if (!Ex && xx.isVisibilitySharedWithParent)
          if (this.isVisible(xx.parent[jx])) this.markVisible(xx), Ex = !0;
          else
            for (let Hx = xx.extraParents; void 0 !== Hx; Hx = Hx.next) {
              const Kx = Hx.ref[jx];
              if (Kx.isFiltered && this.isVisible(Kx)) {
                this.markVisible(xx), Ex = !0;
                break
              }
            }
        return Ex
      }
      _recursiveDeleteVisibleChangeTree(xx) {
        xx.forEachChild((xx => {
          this.unmarkVisible(xx), this._recursiveDeleteVisibleChangeTree(xx)
        }))
      }
      _dropPendingEntries(xx) {
        this.changes.delete(xx.ref[ox]), xx.forEachChild((xx => this._dropPendingEntries(xx)))
      }
      _removeViewField(xx, Ex, Hx) {
        const Kx = Ex.get(Hx) === rx.ADD;
        Ex.set(Hx, rx.DELETE);
        const vx = xx.ref[xx.encDescriptor.names[Hx]],
          Bx = vx?.[jx];
        Bx && (this.unmarkVisible(Bx), this._recursiveDeleteVisibleChangeTree(Bx), Kx && this._dropPendingEntries(Bx))
      }
    }

    function lK(xx) {
      xx.structSwitchEmitted || (xx.shouldEmitSwitch && (xx.buffer[xx.it.offset++] = 255, EE.number(xx.buffer, xx.ref[ox], xx.it)), xx.structSwitchEmitted = !0)
    }

    function yK(xx, Ex) {
      MK(xx, Ex, rx.ADD)
    }

    function UK(xx, Ex) {
      if (Ex._fullSyncGen === xx.gen) return;
      Ex._fullSyncGen = xx.gen;
      if (!xx.hasView || xx.view.isChangeTreeVisible(Ex)) {
        const Hx = Ex.encDescriptor;
        xx.changeTree = Ex, xx.ref = Ex.ref, xx.encoder = Hx.encoder, xx.filter = Hx.filter, xx.metadata = Hx.metadata, xx.treeIsFiltered = Ex.isFiltered, xx.isSchema = Hx.isSchema, xx.filterBitmask = Hx.filterBitmask, xx.tags = Hx.tags, xx.structSwitchEmitted = !1, xx.shouldEmitSwitch = xx.hasView || xx.it.offset > xx.initialOffset || Ex !== xx.rootChangeTree, Ex.isArray && Ex.collDirty.size > 0 && (Ex.flags |= 512), rH(Ex, xx, yK)
      }
      SH(Ex, xx, kK)
    }

    function kK(xx, Ex, Hx) {
      UK(xx, Ex)
    }

    function MK(xx, Ex, Hx) {
      if (Ex < 0) {
        if (xx.treeIsFiltered !== xx.emitFiltered) return;
        return lK(xx), void(xx.buffer[xx.it.offset++] = 255 & Math.abs(Ex))
      }
      if ((xx.isSchema ? xx.treeIsFiltered || (Ex < 32 ? 0 !== (xx.filterBitmask & 1 << Ex) : void 0 !== xx.tags[Ex]) : xx.treeIsFiltered) !== xx.emitFiltered) return;
      const Kx = xx.isEncodeAll ? rx.ADD : Hx;
      void 0 !== Kx && (void 0 === xx.filter || xx.filter(xx.ref, Ex, xx.view)) && (lK(xx), xx.encoder(xx.self, xx.buffer, xx.changeTree, Ex, Kx, xx.it, xx.isEncodeAll, xx.hasView, xx.metadata))
    }

    function JK(xx, Ex) {
      const Hx = new Uint8Array(xx.length + Ex.length);
      return Hx.set(xx, 0), Hx.set(Ex, xx.length), Hx
    }
    class eK {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(eK.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(xx, Ex) {
        this.context = kE.cache(xx.constructor), this.root = Ex ?? new FK(this.context), this.setState(xx)
      }
      setState(xx) {
        this.state = xx, this.state[jx].setRoot(this.root)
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Ex = arguments.length > 1 ? arguments[1] : void 0,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.offset;
        return this._encodeChannel(xx, Ex, Hx, Kx, !1)
      }
      encodeUnreliable() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Ex = arguments.length > 1 ? arguments[1] : void 0,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.offset;
        return this._encodeChannel(xx, Ex, Hx, Kx, !0)
      }
      _encodeChannel(xx, Ex, Hx, Kx, rx) {
        this.root.pendingFilterRefresh.length > 0 && BH(this.root);
        const vx = void 0 !== Ex,
          Bx = this.state[jx],
          ox = this._encodeCtx;
        ox.self = this, ox.buffer = Hx, ox.it = xx, ox.view = Ex, ox.isEncodeAll = !1, ox.hasView = vx, ox.emitFiltered = vx;
        let fx = rx ? this.root.unreliableChanges : this.root.changes;
        for (; fx = fx.next;) {
          const Hx = fx.changeTree;
          if (vx && !Ex.isChangeTreeVisible(Hx)) continue;
          const cx = rx ? Hx.unreliableRecorder : Hx;
          if (!cx || !cx.has()) continue;
          const Tx = Hx.encDescriptor;
          ox.changeTree = Hx, ox.ref = Hx.ref, ox.encoder = Tx.encoder, ox.filter = Tx.filter, ox.metadata = Tx.metadata, ox.treeIsFiltered = Hx.isFiltered, ox.isSchema = Tx.isSchema, ox.filterBitmask = Tx.filterBitmask, ox.tags = Tx.tags, ox.structSwitchEmitted = !1, ox.isRootTree = Hx === Bx, ox.shouldEmitSwitch = vx || xx.offset > Kx || !ox.isRootTree, cx.forEachWithCtx(ox, MK)
        }
        return rx || vx || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Hx, xx), xx.offset > Hx.byteLength ? (Hx = this._resizeBuffer(Hx, xx.offset), xx.offset = Kx, this._encodeChannel(xx, Ex, Hx, Kx, rx)) : Hx.subarray(0, xx.offset)
      }
      encodeFullSync(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.offset;
        this.root.pendingFilterRefresh.length > 0 && BH(this.root);
        const vx = void 0 !== Kx,
          Bx = this.state[jx],
          ox = this._encodeCtx;
        return ox.self = this, ox.buffer = Ex, ox.it = xx, ox.view = Kx, ox.isEncodeAll = !0, ox.hasView = vx, ox.emitFiltered = Hx, ox.gen = ++this._fullSyncGen, ox.initialOffset = rx, ox.rootChangeTree = Bx, UK(ox, Bx), xx.offset > Ex.byteLength ? (Ex = this._resizeBuffer(Ex, xx.offset), xx.offset = rx, this.encodeFullSync(xx, Ex, Hx, Kx, rx)) : Ex.subarray(0, xx.offset)
      }
      _resizeBuffer(xx, Ex) {
        const Hx = Math.ceil(Ex / eK.BUFFER_SIZE) * eK.BUFFER_SIZE,
          Kx = new Uint8Array(Hx);
        return Kx.set(xx), xx === this.sharedBuffer && (this.sharedBuffer = Kx), Kx
      }
      encodeAll() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(xx, Ex, !1)
      }
      encodeAllView(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const rx = Hx.offset;
        return Kx = this.encodeFullSync(Hx, Kx, !0, xx, rx), JK(Kx.subarray(0, Ex), Kx.subarray(rx, Hx.offset))
      }
      ensureCapacity(xx, Ex) {
        if (Ex + eK.BUFFER_SIZE <= xx.byteLength) return xx;
        const Hx = Math.ceil((Ex + eK.BUFFER_SIZE) / eK.BUFFER_SIZE) * eK.BUFFER_SIZE,
          Kx = new Uint8Array(Hx);
        return Kx.set(xx.subarray(0, Ex)), xx === this.sharedBuffer && (this.sharedBuffer = Kx), Kx
      }
      encodeView(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          vx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Bx = Hx.offset;
        this._emitStreamPriority(xx);
        for (const fx of xx.changes.keys()) {
          const Ex = xx.changes.get(fx),
            vx = this.root.changeTrees[fx];
          if (void 0 === vx) {
            xx.changes.delete(fx);
            continue
          }
          if (0 === Ex.size) continue;
          const Bx = vx.encDescriptor,
            cx = Bx.encoder,
            Tx = Bx.metadata,
            px = vx.ref,
            Px = vx.refTarget;
          Kx = this.ensureCapacity(Kx, Hx.offset), Kx[Hx.offset++] = 255, EE.number(Kx, px[ox], Hx);
          for (const [fx, Zx] of Ex) {
            let Ex;
            if (-1 === fx) {
              const xx = Px.tmpItems,
                Ex = Px.deletedIndexes;
              for (let Bx = 0; Bx < xx.length; Bx++) void 0 !== xx[Bx] && !0 !== Ex[Bx] && cx(this, Kx, vx, Bx, rx.ADD, Hx, !1, !0, Tx);
              continue
            }
            if ("number" === typeof fx) Ex = fx;
            else {
              const Hx = fx.indexInParent(px);
              if (void 0 === Hx) continue;
              if (Ex = Hx, Zx === rx.ADD && vx.getChange(Ex) === rx.DELETE) {
                xx.changes.delete(fx.ref[ox]);
                continue
              }
            }
            cx(this, Kx, vx, Ex, void 0 !== Px[hx](Ex) && Zx || rx.DELETE, Hx, !1, !0, Tx)
          }
        }
        return xx.changes.clear(), Kx = this.encode(Hx, xx, Kx), vx ? JK(Kx.subarray(0, Ex), Kx.subarray(Bx, Hx.offset)) : Kx.subarray(Bx, Hx.offset)
      }
      encodeUnreliableView(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const rx = Hx.offset;
        return Kx = this.encodeUnreliable(Hx, xx, Kx, rx), JK(Kx.subarray(0, Ex), Kx.subarray(rx, Hx.offset))
      }
      _emitStreamBroadcast(xx, Ex) {
        const Hx = this.root.streamTrees;
        for (const Kx of Hx) {
          const Hx = Kx,
            vx = Hx[jx],
            Bx = Hx[ox];
          if (void 0 === Bx) continue;
          const fx = Hx._stream,
            cx = fx.broadcastDeletes,
            Tx = fx.broadcastPending,
            px = fx.sentBroadcast,
            Px = cx.size > 0,
            Zx = Tx.size > 0,
            Yx = vx.encDescriptor,
            Sx = Yx.encoder,
            dx = Yx.metadata;
          if (Px || Zx) {
            if (xx[Ex.offset++] = 255, EE.number(xx, Bx, Ex), Px) {
              for (const Hx of cx) Sx(this, xx, vx, Hx, rx.DELETE, Ex, !1, !1, dx);
              cx.clear()
            }
            const Kx = fx.maxPerTick,
              Zx = [];
            let Yx = 0;
            const Gx = [];
            for (const Bx of Tx) {
              if (Yx >= Kx) break;
              const ox = Hx[hx](Bx);
              void 0 !== ox ? (Sx(this, xx, vx, Bx, rx.ADD, Ex, !1, !1, dx), px.add(Bx), Zx.push(ox), Gx.push(Bx), Yx++) : Gx.push(Bx)
            }
            for (const xx of Gx) Tx.delete(xx);
            for (const Hx of Zx) {
              const Kx = Hx[jx];
              if (void 0 === Kx) continue;
              const vx = Hx[ox];
              if (void 0 === vx) continue;
              xx[Ex.offset++] = 255, EE.number(xx, vx, Ex);
              const Bx = Kx.encDescriptor,
                fx = Bx.encoder,
                cx = Bx.metadata;
              Kx.forEachLive((Hx => {
                WE.hasUnreliableAtIndex(cx, Hx) || fx(this, xx, Kx, Hx, rx.ADD, Ex, !1, !1, cx)
              }))
            }
          }
          for (const Kx of px) {
            const rx = Hx[hx](Kx);
            if (void 0 === rx) continue;
            const vx = rx[jx];
            if (void 0 === vx || !vx.has()) continue;
            const Bx = rx[ox];
            if (void 0 === Bx) continue;
            xx[Ex.offset++] = 255, EE.number(xx, Bx, Ex);
            const fx = vx.encDescriptor,
              cx = fx.encoder,
              Tx = fx.metadata;
            vx.forEach(((Hx, Kx) => {
              Hx < 0 || WE.hasUnreliableAtIndex(Tx, Hx) || cx(this, xx, vx, Hx, Kx, Ex, !1, !1, Tx)
            }))
          }
        }
      }
      _emitStreamPriority(xx) {
        const Ex = this.root.streamTrees;
        if (0 === Ex.size) return;
        const Hx = xx.id;
        for (const Kx of Ex) {
          const Ex = Kx,
            vx = Ex._stream,
            Bx = vx.pendingByView.get(Hx);
          if (void 0 === Bx || 0 === Bx.size) continue;
          const fx = vx.priorityByView?.get(Hx),
            cx = void 0 !== fx,
            Tx = vx.priority,
            px = vx.maxPerTick,
            Px = [],
            Zx = [];
          if (cx || void 0 !== Tx) {
            const Hx = [],
              Kx = [];
            let rx = 0;
            for (const vx of Bx) {
              const Bx = Ex[hx](vx);
              if (void 0 === Bx) {
                Zx.push(vx);
                continue
              }
              const ox = cx ? fx(Bx) : Tx(xx, Bx);
              if (rx < px) {
                let xx = rx++;
                for (; xx > 0 && Kx[xx - 1] < ox;) Kx[xx] = Kx[xx - 1], Hx[xx] = Hx[xx - 1], xx--;
                Kx[xx] = ox, Hx[xx] = vx
              } else if (ox > Kx[px - 1]) {
                let xx = px - 1;
                for (; xx > 0 && Kx[xx - 1] < ox;) Kx[xx] = Kx[xx - 1], Hx[xx] = Hx[xx - 1], xx--;
                Kx[xx] = ox, Hx[xx] = vx
              }
            }
            for (let xx = 0; xx < rx; xx++) Px.push(Hx[xx])
          } else
            for (const xx of Bx) {
              if (Px.length >= px) break;
              Px.push(xx)
            }
          for (const xx of Zx) Bx.delete(xx);
          const Yx = Px.length;
          let Sx = vx.sentByView.get(Hx);
          void 0 === Sx && (Sx = new Set, vx.sentByView.set(Hx, Sx));
          for (let Hx = 0; Hx < Yx; Hx++) {
            const Kx = Px[Hx],
              vx = Ex[hx](Kx);
            if (void 0 === vx) {
              Bx.delete(Kx);
              continue
            }
            xx._addImmediate(vx);
            const fx = vx[jx];
            if (void 0 !== fx) {
              const Ex = vx[ox];
              let Hx = xx.changes.get(Ex);
              void 0 === Hx && (Hx = new Map, xx.changes.set(Ex, Hx));
              const Kx = fx.metadata;
              fx.forEachLive((xx => {
                WE.hasUnreliableAtIndex(Kx, xx) || Hx.set(xx, rx.ADD)
              }))
            }
            Bx.delete(Kx), Sx.add(Kx)
          }
        }
      }
      discardChanges() {
        const xx = this.root.changes;
        let Ex = xx.next;
        const Hx = this.root;
        for (; Ex;) {
          const xx = Ex.next;
          Ex.changeTree.endEncode(), Hx.releaseNode(Ex), Ex = xx
        }
        xx.next = void 0, xx.tail = void 0
      }
      discardUnreliableChanges() {
        const xx = this.root.unreliableChanges;
        let Ex = xx.next;
        const Hx = this.root;
        for (; Ex;) {
          const xx = Ex.next;
          Ex.changeTree.endEncodeUnreliable(), Hx.releaseNode(Ex), Ex = xx
        }
        xx.next = void 0, xx.tail = void 0
      }
      tryEncodeTypeId(xx, Ex, Hx, Kx) {
        const rx = this.context.getTypeId(Ex),
          vx = this.context.getTypeId(Hx);
        void 0 !== vx ? rx !== vx && (xx[Kx.offset++] = 213, EE.number(xx, vx, Kx)) : console.warn(`@colyseus/schema WARNING: Class "${Hx.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const xx = this.root;
        if (0 === xx.streamTrees.size) return !1;
        const Ex = 0 === xx.activeViews.size;
        for (const Hx of xx.streamTrees)
          if (Ex ? FE(Hx) : DE(Hx, xx)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class mK extends Error {
      constructor(xx) {
        super(xx), this.name = "DecodingWarning"
      }
    }
    const LK = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class OK {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(xx, Ex) {
        let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(xx, Ex), void 0 === Ex[ox] ? (LK.value = xx, Object.defineProperty(Ex, ox, LK)) : Ex[ox] !== xx && (Ex[ox] = xx), Hx && (this.refCount[xx] = (this.refCount[xx] || 0) + 1), this.deletedRefs.has(xx) && this.deletedRefs.delete(xx)
      }
      removeRef(xx) {
        const Ex = this.refCount[xx];
        if (void 0 !== Ex)
          if (0 !== Ex)(this.refCount[xx] = Ex - 1) <= 0 && this.deletedRefs.add(xx);
          else try {
            const Ex = this.refs.get(xx);
            throw new mK(`trying to remove refId '${xx}' with 0 refCount (${Ex.constructor.name}: ${JSON.stringify(Ex)})`)
          } catch (vr) {
            console.warn(vr)
          } else try {
            throw new mK("trying to remove refId that doesn't exist: " + xx)
          } catch (vr) {
            console.warn(vr)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((xx => {
          if (this.refCount[xx] > 0) return;
          const Ex = this.refs.get(xx),
            Hx = Ex.constructor[Symbol.metadata];
          if (null != Hx)
            for (const Kx in Hx) {
              const xx = Ex[Hx[Kx].name];
              if ("object" === typeof xx && xx) {
                const Ex = xx[ox];
                void 0 === Ex || this.deletedRefs.has(Ex) || this.removeRef(Ex)
              }
            } else "function" === typeof Ex[Yx] && Array.from(Ex.values()).forEach((xx => {
              const Ex = xx[ox];
              void 0 === Ex || this.deletedRefs.has(Ex) || this.removeRef(Ex)
            }));
          this.refs.delete(xx), delete this.refCount[xx], delete this.callbacks[xx]
        })), this.deletedRefs.clear()
      }
      addCallback(xx, Ex, Hx) {
        if (void 0 === xx) {
          const xx = "number" === typeof Ex ? rx[Ex] : Ex;
          throw new Error(`Can't addCallback on '${xx}' (refId is undefined)`)
        }
        return this.callbacks[xx] || (this.callbacks[xx] = {}), this.callbacks[xx][Ex] || (this.callbacks[xx][Ex] = []), this.callbacks[xx][Ex].push(Hx), () => this.removeCallback(xx, Ex, Hx)
      }
      removeCallback(xx, Ex, Hx) {
        const Kx = this.callbacks?.[xx]?.[Ex]?.indexOf(Hx);
        void 0 !== Kx && -1 !== Kx && XK(this.callbacks[xx][Ex], Kx)
      }
    }
    class WK {
      context;
      state;
      root;
      currentRefId = 0;
      rU;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(xx, Ex) {
        this.setState(xx), this.context = Ex || new kE(xx.constructor)
      }
      setState(xx) {
        this.state = xx, this.root = new OK, this.root.addRef(0, xx)
      }
      decode(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const rx = void 0 !== this.rU ? [] : null,
          vx = this.root,
          Bx = xx.byteLength;
        let ox = Hx.constructor[Tx];
        for (this.currentRefId = 0; Ex.offset < Bx;) {
          if (xx[Ex.offset] == Kx) {
            Ex.offset++, Hx[ux]?.();
            const Kx = GE.number(xx, Ex),
              rx = vx.refs.get(Kx);
            rx ? (Hx = rx, ox = Hx.constructor[Tx], this.currentRefId = Kx) : (console.error(`"refId" not found: ${Kx}`, {
              previousRef: Hx,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(xx, Ex, Bx));
            continue
          } - 1 !== ox(this, xx, Ex, Hx, rx) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(xx, Ex, Bx))
        }
        return Hx[ux]?.(), null !== this.resyncVisited && function(xx, Ex) {
          xx.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : kH(xx, xx.state, new Set, Ex)
        }(this, rx), null !== rx && this.rU?.(rx), vx.garbageCollectDeletedRefs(), rx
      }
      decodeResync(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(xx, Ex)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(xx, Ex, Hx) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const rx = {
          offset: Ex.offset
        };
        for (; Ex.offset < Hx && (xx[Ex.offset] !== Kx || (rx.offset = Ex.offset + 1, !this.root.refs.has(GE.number(xx, rx))));) Ex.offset++
      }
      getInstanceType(xx, Ex, Hx) {
        let Kx;
        if (213 === xx[Ex.offset]) {
          Ex.offset++;
          const Hx = GE.number(xx, Ex);
          Kx = this.context.get(Hx)
        }
        return Kx || Hx
      }
      createInstanceOfType(xx) {
        return xx.initializeForDecoder()
      }
      removeChildRefs(xx, Ex) {
        const Hx = "string" !== typeof xx[Yx],
          Kx = xx[ox];
        xx.forEach(((vx, Bx) => {
          Ex?.push({
            ref: xx,
            refId: Kx,
            op: rx.DELETE,
            field: Bx,
            value: void 0,
            previousValue: vx
          }), Hx && this.root.removeRef(vx[ox])
        }))
      }
    }
    const iK = QK({
        min: PK.float64(),
        max: PK.float64(),
        bits: PK.uint8(),
        mode: PK.uint8()
      }, "QuantizedDescriptor"),
      zK = QK({
        name: PK.string(),
        type: PK.string(),
        referencedType: PK.number(),
        childPrimitive: PK.string(),
        quantized: PK.ref(iK).optional()
      }, "ReflectionField"),
      NK = QK({
        id: PK.number(),
        extendsId: PK.number(),
        fields: PK.array(zK)
      }, "ReflectionType"),
      CK = QK({
        types: PK.array(NK),
        rootType: PK.number()
      }, "Reflection");

    function sK(xx) {
      const Ex = xx.root,
        Hx = Ex.callbacks,
        Kx = new WeakMap;
      let vx;

      function Bx(xx, Hx) {
        let cx = Hx.instance?.constructor[Symbol.metadata] || xx,
          Tx = Hx.instance && "function" === typeof Hx.instance.forEach || xx && !wK.is(xx);
        if (cx && !Tx) {
          const xx = function(xx, rx, Bx, fx) {
            return fx && void 0 !== Hx.instance[rx] && !Kx.has(vx) && Bx(Hx.instance[rx], void 0), Ex.addCallback(xx[ox], rx, Bx)
          };
          return new Proxy({
            listen: function(Ex, rx) {
              let Bx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Hx.instance) return xx(Hx.instance, Ex, rx, Bx);
              {
                let ox = () => {};
                return Hx.onInstanceAvailable(((Hx, fx) => {
                  ox = xx(Hx, Ex, rx, Bx && fx && !Kx.has(vx))
                })), () => ox()
              }
            },
            onChange: function(xx) {
              return Ex.addCallback(Hx.instance[ox], rx.REPLACE, xx)
            },
            bindTo: function(xx, Kx) {
              return Kx || (Kx = Object.keys(cx).map((xx => cx[xx].name))), Ex.addCallback(Hx.instance[ox], rx.REPLACE, (() => {
                Kx.forEach((Ex => xx[Ex] = Hx.instance[Ex]))
              }))
            }
          }, {
            get(xx, Ex) {
              const Kx = cx[cx[Ex]];
              if (Kx) {
                const xx = Hx.instance?.[Ex],
                  rx = Kx => {
                    const rx = fx(Hx.instance).listen(Ex, ((xx, Ex) => {
                      Kx(xx, !1), rx?.()
                    }), !1);
                    void 0 !== xx?.[ox] && Kx(xx, !0)
                  };
                return Bx(Kx.type, {
                  instance: void 0 !== xx?.[ox] && xx,
                  parentInstance: Hx.instance,
                  onInstanceAvailable: rx
                })
              }
              return xx[Ex]
            },
            has: (xx, Ex) => void 0 !== cx[Ex],
            set(xx, Ex, Hx) {
              throw new Error("not allowed")
            },
            deleteProperty(xx, Ex) {
              throw new Error("not allowed")
            }
          })
        } {
          const xx = function(xx, Hx, Bx) {
              return Bx && xx.forEach(((xx, Ex) => Hx(xx, Ex))), Ex.addCallback(xx[ox], rx.ADD, ((xx, Ex) => {
                Kx.set(Hx, !0), vx = Hx, Hx(xx, Ex), Kx.delete(Hx), vx = void 0
              }))
            },
            Bx = function(xx, Hx) {
              return Ex.addCallback(xx[ox], rx.DELETE, Hx)
            },
            fx = function(xx, Hx) {
              return Ex.addCallback(xx[ox], rx.REPLACE, Hx)
            };
          return new Proxy({
            qD: function(Ex) {
              let rx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Hx.instance) return xx(Hx.instance, Ex, rx && !Kx.has(vx));
              if (Hx.onInstanceAvailable) {
                let Bx = () => {};
                return Hx.onInstanceAvailable(((Hx, ox) => {
                  Bx = xx(Hx, Ex, rx && ox && !Kx.has(vx))
                })), () => Bx()
              }
            },
            pI: function(xx) {
              if (Hx.instance) return Bx(Hx.instance, xx);
              if (Hx.onInstanceAvailable) {
                let Ex = () => {};
                return Hx.onInstanceAvailable((Hx => {
                  Ex = Bx(Hx, xx)
                })), () => Ex()
              }
            },
            onChange: function(xx) {
              if (Hx.instance) return fx(Hx.instance, xx);
              if (Hx.onInstanceAvailable) {
                let Ex = () => {};
                return Hx.onInstanceAvailable((Hx => {
                  Ex = fx(Hx, xx)
                })), () => Ex()
              }
            }
          }, {
            get(xx, Ex) {
              if (!xx[Ex]) throw new Error(`Can't access '${Ex}' through callback proxy. access the instance directly.`);
              return xx[Ex]
            },
            has: (xx, Ex) => void 0 !== xx[Ex],
            set(xx, Ex, Hx) {
              throw new Error("not allowed")
            },
            deleteProperty(xx, Ex) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function fx(xx) {
        return Bx(void 0, {
          instance: xx
        })
      }
      return xx.rU = function(xx) {
        const Ex = new Set;
        for (let Kx = 0, vx = xx.length; Kx < vx; Kx++) {
          const vx = xx[Kx],
            Bx = vx.refId,
            fx = vx.ref,
            cx = Hx[Bx];
          if (cx) {
            if ((vx.op & rx.DELETE) === rx.DELETE && wK.isSchema(vx.previousValue)) {
              const xx = Hx[vx.previousValue[ox]]?.[rx.DELETE];
              for (let Ex = xx?.length - 1; Ex >= 0; Ex--) xx[Ex]()
            }
            if (wK.isSchema(fx)) {
              if (!Ex.has(Bx)) {
                const xx = cx?.[rx.REPLACE];
                for (let Ex = xx?.length - 1; Ex >= 0; Ex--) xx[Ex]()
              }
              if (cx.hasOwnProperty(vx.field)) {
                const xx = cx[vx.field];
                for (let Ex = xx?.length - 1; Ex >= 0; Ex--) xx[Ex](vx.value, vx.previousValue)
              }
            } else {
              if ((vx.op & rx.DELETE) === rx.DELETE) {
                if (void 0 !== vx.previousValue) {
                  const xx = cx[rx.DELETE];
                  for (let Ex = xx?.length - 1; Ex >= 0; Ex--) xx[Ex](vx.previousValue, vx.dynamicIndex ?? vx.field)
                }
                if ((vx.op & rx.ADD) === rx.ADD) {
                  const xx = cx[rx.ADD];
                  for (let Ex = xx?.length - 1; Ex >= 0; Ex--) xx[Ex](vx.value, vx.dynamicIndex ?? vx.field)
                }
              } else if ((vx.op & rx.ADD) === rx.ADD && vx.previousValue !== vx.value) {
                const xx = cx[rx.ADD];
                for (let Ex = xx?.length - 1; Ex >= 0; Ex--) xx[Ex](vx.value, vx.dynamicIndex ?? vx.field)
              }
              if (vx.value !== vx.previousValue && (void 0 !== vx.value || void 0 !== vx.previousValue)) {
                const xx = cx[rx.REPLACE];
                for (let Ex = xx?.length - 1; Ex >= 0; Ex--) xx[Ex](vx.value, vx.dynamicIndex ?? vx.field)
              }
            }
            Ex.add(Bx)
          }
        }
      }, fx
    }

    function xr(xx, Ex) {
      xx.rU = Ex
    }
    CK.encode = function(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Hx = xx.context,
        Kx = new CK,
        rx = new eK(Kx),
        vx = Hx.schemas.get(xx.state.constructor);
      vx > 0 && (Kx.rootType = vx);
      const Bx = new Set,
        ox = {},
        fx = xx => {
          if (void 0 === xx.extendsId || Bx.has(xx.extendsId)) {
            Bx.add(xx.id), Kx.types.push(xx);
            const Ex = ox[xx.id];
            void 0 !== Ex && (delete ox[xx.id], Ex.forEach((xx => fx(xx))))
          } else void 0 === ox[xx.extendsId] && (ox[xx.extendsId] = []), ox[xx.extendsId].push(xx)
        };
      Hx.schemas.forEach(((xx, Ex) => {
        const Kx = new NK;
        Kx.id = Number(xx);
        const rx = Object.getPrototypeOf(Ex);
        rx !== wK && (Kx.extendsId = Hx.schemas.get(rx));
        const vx = Ex[Symbol.metadata];
        if (vx !== rx[Symbol.metadata]) {
          const xx = vx[Qx] ?? -1;
          for (let Ex = 0; Ex <= xx; Ex++) {
            const xx = vx[Ex];
            if (void 0 === xx) continue;
            const rx = xx.name;
            if (!Object.prototype.hasOwnProperty.call(vx, rx)) continue;
            const Bx = new zK;
            let ox;
            if (Bx.name = rx, "string" === typeof xx.type) ox = xx.type;
            else if (IE(xx.type)) {
              const Ex = xx.type.quantized;
              ox = "quantized";
              const Hx = new iK;
              Hx.min = Ex.min, Hx.max = Ex.max, Hx.bits = Ex.bits, Hx.mode = Ex.wrap ? 1 : 0, Bx.quantized = Hx
            } else {
              let Ex;
              wK.is(xx.type) ? (ox = "ref", Ex = xx.type) : (ox = Object.keys(xx.type)[0], "string" === typeof xx.type[ox] ? Bx.childPrimitive = xx.type[ox] : Ex = xx.type[ox]), Bx.referencedType = Ex ? Hx.getTypeId(Ex) : -1
            }
            Bx.type = ox, Kx.fields.push(Bx)
          }
        }
        fx(Kx)
      }));
      for (const cx in ox) ox[cx].forEach((xx => Kx.types.push(xx)));
      return rx.encodeAll(Ex).slice(0, Ex.offset)
    }, CK.decode = function(xx, Ex) {
      const Hx = new CK;
      new WK(Hx).decode(xx, Ex);
      const Kx = new kE;
      Hx.types.forEach((xx => {
        const Ex = Kx.get(xx.extendsId) ?? wK,
          Hx = class extends Ex {};
        kE.register(Hx), Kx.add(Hx, xx.id)
      }), {});
      Hx.types.forEach((xx => {
        const Ex = Kx.get(xx.id),
          rx = WE.initialize(Ex),
          vx = [];
        let Bx = xx;
        do {
          vx.push(Bx), Bx = Hx.types.find((xx => xx.id === Bx.extendsId))
        } while (Bx);
        let ox = 0;
        vx.reverse().forEach((xx => {
          ((xx, Ex, Hx) => {
            Ex.fields.forEach(((Ex, rx) => {
              const vx = Hx + rx;
              if (void 0 !== Ex.quantized) {
                const Hx = Ex.quantized;
                WE.addField(xx, vx, Ex.name, {
                  quantized: VE({
                    min: Hx.min,
                    max: Hx.max,
                    bits: Hx.bits,
                    mode: 1 === Hx.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Ex.referencedType) {
                const Hx = Ex.type,
                  rx = Kx.get(Ex.referencedType) ?? Ex.childPrimitive;
                "ref" === Hx ? WE.addField(xx, vx, Ex.name, rx) : WE.addField(xx, vx, Ex.name, {
                  [Hx]: rx
                })
              } else WE.addField(xx, vx, Ex.name, Ex.type)
            }))
          })(rx, xx, ox), ox += xx.fields.length
        }))
      }));
      const rx = new(Kx.get(Hx.rootType || 0));
      return new WK(rx, Kx)
    }, CK.makeEncodable = function(xx) {
      const Ex = xx[Symbol.metadata];
      if (!Ex) return xx;
      const Hx = Ex[Qx];
      if (void 0 === Hx) return xx;
      for (let Kx = 0; Kx <= Hx; Kx++) {
        const Hx = Ex[Kx];
        Hx && WE.defineField(xx, Ex, Kx, Hx.name, Hx.type)
      }
      return Object.prototype.hasOwnProperty.call(xx, Ax) && delete xx[Ax], xx
    };
    class Er {
      Fp;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(xx) {
        this.Fp = xx, this.Fp.rU = this.rU.bind(this)
      }
      get callbacks() {
        return this.Fp.root.callbacks
      }
      get state() {
        return this.Fp.state
      }
      addCallback(xx, Ex, Hx) {
        return this.Fp.root.addCallback(xx, Ex, Hx)
      }
      addCallbackOrWaitCollectionAvailable(xx, Ex, Hx, Kx) {
        let vx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Bx = () => {};
        const fx = () => Bx(),
          cx = xx[Ex];
        if (cx && void 0 !== cx[ox]) return vx = vx && !1 === this.isTriggering, Hx === rx.ADD && vx && cx.forEach(((xx, Ex) => {
          Kx(xx, Ex)
        })), this.addCallback(cx[ox], Hx, Kx);
        {
          let rx;
          return rx = this.addCallback(xx[ox], Ex, ((xx, Ex) => {
            null !== xx && void 0 !== xx && (rx(), Bx = this.addCallback(xx[ox], Hx, Kx))
          })), Bx = rx, fx
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(xx, Ex, Hx) {
        let Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Kx = Kx && !1 === this.isTriggering;
        const rx = xx[Ex];
        return Kx && null !== rx && void 0 !== rx && Hx(rx, void 0), this.addCallback(xx[ox], Ex, Hx)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const xx = arguments.length <= 0 ? void 0 : arguments[0],
            Ex = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(xx[ox], rx.REPLACE, Ex)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], rx.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], rx.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      qD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], rx.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], rx.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      pI() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], rx.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], rx.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(xx, Ex, Hx) {
        let Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const vx = xx.constructor[Symbol.metadata];
        Hx || (Hx = Object.keys(vx).filter((xx => !isNaN(Number(xx)))).map((xx => vx[xx].name)));
        const Bx = () => {
          for (const Kx of Hx) {
            const Hx = xx[Kx];
            void 0 !== Hx && (Ex[Kx] = Hx)
          }
        };
        return Kx && Bx(), this.addCallback(xx[ox], rx.REPLACE, Bx)
      }
      rU(xx) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Ex = 0, Hx = xx.length; Ex < Hx; Ex++) {
          const Hx = xx[Ex],
            Kx = Hx.refId,
            vx = Hx.ref,
            Bx = this.callbacks[Kx];
          if (Bx) {
            if ((Hx.op & rx.DELETE) === rx.DELETE && wK.isSchema(Hx.previousValue)) {
              const xx = Hx.previousValue[ox],
                Ex = this.callbacks[xx]?.[rx.DELETE];
              if (Ex)
                for (let Hx = Ex.length - 1; Hx >= 0; Hx--) try {
                  Ex[Hx]()
                } catch (vr) {
                  console.error(vr)
                }
            }
            if (wK.isSchema(vx)) {
              if (!this.uniqueRefIds.has(Kx)) {
                const xx = Bx[rx.REPLACE];
                if (xx)
                  for (let Ex = xx.length - 1; Ex >= 0; Ex--) try {
                    xx[Ex]()
                  } catch (vr) {
                    console.error(vr)
                  }
              }
              const xx = Bx[Hx.field];
              if (xx)
                for (let Ex = xx.length - 1; Ex >= 0; Ex--) try {
                  xx[Ex](Hx.value, Hx.previousValue)
                } catch (vr) {
                  console.error(vr)
                }
            } else {
              const xx = Hx.dynamicIndex ?? Hx.field;
              if ((Hx.op & rx.DELETE) === rx.DELETE) {
                if (void 0 !== Hx.previousValue) {
                  const Ex = Bx[rx.DELETE];
                  if (Ex)
                    for (let Kx = Ex.length - 1; Kx >= 0; Kx--) try {
                      Ex[Kx](Hx.previousValue, xx)
                    } catch (vr) {
                      console.error(vr)
                    }
                }
                if ((Hx.op & rx.ADD) === rx.ADD) {
                  const Ex = Bx[rx.ADD];
                  if (Ex)
                    for (let Kx = Ex.length - 1; Kx >= 0; Kx--) try {
                      Ex[Kx](Hx.value, xx)
                    } catch (vr) {
                      console.error(vr)
                    }
                }
              } else if ((Hx.op & rx.ADD) === rx.ADD && Hx.previousValue !== Hx.value) {
                const Ex = Bx[rx.ADD];
                if (Ex)
                  for (let Kx = Ex.length - 1; Kx >= 0; Kx--) try {
                    Ex[Kx](Hx.value, xx)
                  } catch (vr) {
                    console.error(vr)
                  }
              }
              if (Hx.value !== Hx.previousValue) {
                const Ex = Bx[rx.REPLACE];
                if (Ex)
                  for (let Kx = Ex.length - 1; Kx >= 0; Kx--) try {
                    Ex[Kx](xx, Hx.value)
                  } catch (vr) {
                    console.error(vr)
                  }
              }
            }
            this.uniqueRefIds.add(Kx)
          }
        }
        this.isTriggering = !1
      }
    }
    const Hr = {
      get(xx) {
        if (xx instanceof WK) return new Er(xx);
        if ("Fp" in xx.fS) return new Er(xx.fS.Fp);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(xx) {
        if (xx instanceof WK) return sK(xx);
        if ("Fp" in xx.fS) return sK(xx.fS.Fp);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (xx, Ex) => xr(xx, Ex)
    };
    class Kr {
      _free = [];
      _factory;
      _maxSize;
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = xx, this._maxSize = Ex.maxSize ?? 1 / 0;
        const Hx = Ex.preallocate ?? 0;
        for (let Kx = 0; Kx < Hx; Kx++) this._free.push(xx())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(xx) {
        wK.reset(xx), this._free.length < this._maxSize && this._free.push(xx)
      }
      get size() {
        return this._free.length
      }
    }

    function rr(xx) {
      return new Kr((() => new xx), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    RE("map", {
      constructor: rK
    }), RE("array", {
      constructor: HK
    }), RE("set", {
      constructor: BK
    }), RE("collection", {
      constructor: vK
    })
  },
  11911: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      __addDisposableResource: () => Ix,
      __assign: () => vx,
      __asyncDelegator: () => bx,
      __asyncGenerator: () => Ax,
      __asyncValues: () => Qx,
      __await: () => tx,
      __awaiter: () => Zx,
      __classPrivateFieldGet: () => qx,
      __classPrivateFieldIn: () => Vx,
      __classPrivateFieldSet: () => gx,
      __createBinding: () => Yx,
      __decorate: () => ox,
      __disposeResources: () => yx,
      __esDecorate: () => cx,
      __exportStar: () => Sx,
      __extends: () => rx,
      __generator: () => jx,
      __importDefault: () => Xx,
      __importStar: () => Fx,
      __makeTemplateObject: () => nx,
      __metadata: () => Px,
      __param: () => fx,
      __propKey: () => px,
      __read: () => Gx,
      __rest: () => Bx,
      __rewriteRelativeImportExtension: () => Ux,
      __runInitializers: () => Tx,
      __setFunctionName: () => hx,
      __spread: () => ux,
      __spreadArray: () => Rx,
      __spreadArrays: () => ax,
      __values: () => dx,
      default: () => kx
    });
    var Kx = function(xx, Ex) {
      return Kx = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(xx, Ex) {
        xx.__proto__ = Ex
      } || function(xx, Ex) {
        for (var Hx in Ex) Object.prototype.hasOwnProperty.call(Ex, Hx) && (xx[Hx] = Ex[Hx])
      }, Kx(xx, Ex)
    };

    function rx(xx, Ex) {
      if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Class extends value " + String(Ex) + " is not a constructor or null");

      function Hx() {
        this.constructor = xx
      }
      Kx(xx, Ex), xx.prototype = null === Ex ? Object.create(Ex) : (Hx.prototype = Ex.prototype, new Hx)
    }
    var vx = function() {
      return vx = Object.assign || function(xx) {
        for (var Ex, Hx = 1, Kx = arguments.length; Hx < Kx; Hx++)
          for (var rx in Ex = arguments[Hx]) Object.prototype.hasOwnProperty.call(Ex, rx) && (xx[rx] = Ex[rx]);
        return xx
      }, vx.apply(this, arguments)
    };

    function Bx(xx, Ex) {
      var Hx = {};
      for (var Kx in xx) Object.prototype.hasOwnProperty.call(xx, Kx) && Ex.indexOf(Kx) < 0 && (Hx[Kx] = xx[Kx]);
      if (null != xx && "function" === typeof Object.getOwnPropertySymbols) {
        var rx = 0;
        for (Kx = Object.getOwnPropertySymbols(xx); rx < Kx.length; rx++) Ex.indexOf(Kx[rx]) < 0 && Object.prototype.propertyIsEnumerable.call(xx, Kx[rx]) && (Hx[Kx[rx]] = xx[Kx[rx]])
      }
      return Hx
    }

    function ox(xx, Ex, Hx, Kx) {
      var rx, vx = arguments.length,
        Bx = vx < 3 ? Ex : null === Kx ? Kx = Object.getOwnPropertyDescriptor(Ex, Hx) : Kx;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Bx = Reflect.decorate(xx, Ex, Hx, Kx);
      else
        for (var ox = xx.length - 1; ox >= 0; ox--)(rx = xx[ox]) && (Bx = (vx < 3 ? rx(Bx) : vx > 3 ? rx(Ex, Hx, Bx) : rx(Ex, Hx)) || Bx);
      return vx > 3 && Bx && Object.defineProperty(Ex, Hx, Bx), Bx
    }

    function fx(xx, Ex) {
      return function(Hx, Kx) {
        Ex(Hx, Kx, xx)
      }
    }

    function cx(xx, Ex, Hx, Kx, rx, vx) {
      function Bx(xx) {
        if (void 0 !== xx && "function" !== typeof xx) throw new TypeError("Function expected");
        return xx
      }
      for (var ox, fx = Kx.kind, cx = "getter" === fx ? "get" : "setter" === fx ? "set" : "value", Tx = !Ex && xx ? Kx.static ? xx : xx.prototype : null, px = Ex || (Tx ? Object.getOwnPropertyDescriptor(Tx, Kx.name) : {}), hx = !1, Px = Hx.length - 1; Px >= 0; Px--) {
        var Zx = {};
        for (var jx in Kx) Zx[jx] = "access" === jx ? {} : Kx[jx];
        for (var jx in Kx.access) Zx.access[jx] = Kx.access[jx];
        Zx.addInitializer = function(xx) {
          if (hx) throw new TypeError("Cannot add initializers after decoration has completed");
          vx.push(Bx(xx || null))
        };
        var Yx = (0, Hx[Px])("accessor" === fx ? {
          get: px.get,
          set: px.set
        } : px[cx], Zx);
        if ("accessor" === fx) {
          if (void 0 === Yx) continue;
          if (null === Yx || "object" !== typeof Yx) throw new TypeError("Object expected");
          (ox = Bx(Yx.get)) && (px.get = ox), (ox = Bx(Yx.set)) && (px.set = ox), (ox = Bx(Yx.init)) && rx.unshift(ox)
        } else(ox = Bx(Yx)) && ("field" === fx ? rx.unshift(ox) : px[cx] = ox)
      }
      Tx && Object.defineProperty(Tx, Kx.name, px), hx = !0
    }

    function Tx(xx, Ex, Hx) {
      for (var Kx = arguments.length > 2, rx = 0; rx < Ex.length; rx++) Hx = Kx ? Ex[rx].call(xx, Hx) : Ex[rx].call(xx);
      return Kx ? Hx : void 0
    }

    function px(xx) {
      return "symbol" === typeof xx ? xx : "".concat(xx)
    }

    function hx(xx, Ex, Hx) {
      return "symbol" === typeof Ex && (Ex = Ex.description ? "[".concat(Ex.description, "]") : ""), Object.defineProperty(xx, "name", {
        configurable: !0,
        value: Hx ? "".concat(Hx, " ", Ex) : Ex
      })
    }

    function Px(xx, Ex) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(xx, Ex)
    }

    function Zx(xx, Ex, Hx, Kx) {
      return new(Hx || (Hx = Promise))((function(rx, vx) {
        function Bx(xx) {
          try {
            fx(Kx.next(xx))
          } catch (Ex) {
            vx(Ex)
          }
        }

        function ox(xx) {
          try {
            fx(Kx.throw(xx))
          } catch (Ex) {
            vx(Ex)
          }
        }

        function fx(xx) {
          var Ex;
          xx.done ? rx(xx.value) : (Ex = xx.value, Ex instanceof Hx ? Ex : new Hx((function(xx) {
            xx(Ex)
          }))).then(Bx, ox)
        }
        fx((Kx = Kx.apply(xx, Ex || [])).next())
      }))
    }

    function jx(xx, Ex) {
      var Hx, Kx, rx, vx = {
          label: 0,
          sent: function() {
            if (1 & rx[0]) throw rx[1];
            return rx[1]
          },
          trys: [],
          ops: []
        },
        Bx = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Bx.next = ox(0), Bx.throw = ox(1), Bx.return = ox(2), "function" === typeof Symbol && (Bx[Symbol.iterator] = function() {
        return this
      }), Bx;

      function ox(ox) {
        return function(fx) {
          return function(ox) {
            if (Hx) throw new TypeError("Generator is already executing.");
            for (; Bx && (Bx = 0, ox[0] && (vx = 0)), vx;) try {
              if (Hx = 1, Kx && (rx = 2 & ox[0] ? Kx.return : ox[0] ? Kx.throw || ((rx = Kx.return) && rx.call(Kx), 0) : Kx.next) && !(rx = rx.call(Kx, ox[1])).done) return rx;
              switch (Kx = 0, rx && (ox = [2 & ox[0], rx.value]), ox[0]) {
                case 0:
                case 1:
                  rx = ox;
                  break;
                case 4:
                  return vx.label++, {
                    value: ox[1],
                    done: !1
                  };
                case 5:
                  vx.label++, Kx = ox[1], ox = [0];
                  continue;
                case 7:
                  ox = vx.ops.pop(), vx.trys.pop();
                  continue;
                default:
                  if (!(rx = (rx = vx.trys).length > 0 && rx[rx.length - 1]) && (6 === ox[0] || 2 === ox[0])) {
                    vx = 0;
                    continue
                  }
                  if (3 === ox[0] && (!rx || ox[1] > rx[0] && ox[1] < rx[3])) {
                    vx.label = ox[1];
                    break
                  }
                  if (6 === ox[0] && vx.label < rx[1]) {
                    vx.label = rx[1], rx = ox;
                    break
                  }
                  if (rx && vx.label < rx[2]) {
                    vx.label = rx[2], vx.ops.push(ox);
                    break
                  }
                  rx[2] && vx.ops.pop(), vx.trys.pop();
                  continue
              }
              ox = Ex.call(xx, vx)
            } catch (fx) {
              ox = [6, fx], Kx = 0
            } finally {
              Hx = rx = 0
            }
            if (5 & ox[0]) throw ox[1];
            return {
              value: ox[0] ? ox[1] : void 0,
              done: !0
            }
          }([ox, fx])
        }
      }
    }
    var Yx = Object.create ? function(xx, Ex, Hx, Kx) {
      void 0 === Kx && (Kx = Hx);
      var rx = Object.getOwnPropertyDescriptor(Ex, Hx);
      rx && !("get" in rx ? !Ex.__esModule : rx.writable || rx.configurable) || (rx = {
        enumerable: !0,
        get: function() {
          return Ex[Hx]
        }
      }), Object.defineProperty(xx, Kx, rx)
    } : function(xx, Ex, Hx, Kx) {
      void 0 === Kx && (Kx = Hx), xx[Kx] = Ex[Hx]
    };

    function Sx(xx, Ex) {
      for (var Hx in xx) "default" === Hx || Object.prototype.hasOwnProperty.call(Ex, Hx) || Yx(Ex, xx, Hx)
    }

    function dx(xx) {
      var Ex = "function" === typeof Symbol && Symbol.iterator,
        Hx = Ex && xx[Ex],
        Kx = 0;
      if (Hx) return Hx.call(xx);
      if (xx && "number" === typeof xx.length) return {
        next: function() {
          return xx && Kx >= xx.length && (xx = void 0), {
            value: xx && xx[Kx++],
            done: !xx
          }
        }
      };
      throw new TypeError(Ex ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Gx(xx, Ex) {
      var Hx = "function" === typeof Symbol && xx[Symbol.iterator];
      if (!Hx) return xx;
      var Kx, rx, vx = Hx.call(xx),
        Bx = [];
      try {
        for (;
          (void 0 === Ex || Ex-- > 0) && !(Kx = vx.next()).done;) Bx.push(Kx.value)
      } catch (ox) {
        rx = {
          error: ox
        }
      } finally {
        try {
          Kx && !Kx.done && (Hx = vx.return) && Hx.call(vx)
        } finally {
          if (rx) throw rx.error
        }
      }
      return Bx
    }

    function ux() {
      for (var xx = [], Ex = 0; Ex < arguments.length; Ex++) xx = xx.concat(Gx(arguments[Ex]));
      return xx
    }

    function ax() {
      for (var xx = 0, Ex = 0, Hx = arguments.length; Ex < Hx; Ex++) xx += arguments[Ex].length;
      var Kx = Array(xx),
        rx = 0;
      for (Ex = 0; Ex < Hx; Ex++)
        for (var vx = arguments[Ex], Bx = 0, ox = vx.length; Bx < ox; Bx++, rx++) Kx[rx] = vx[Bx];
      return Kx
    }

    function Rx(xx, Ex, Hx) {
      if (Hx || 2 === arguments.length)
        for (var Kx, rx = 0, vx = Ex.length; rx < vx; rx++) !Kx && rx in Ex || (Kx || (Kx = Array.prototype.slice.call(Ex, 0, rx)), Kx[rx] = Ex[rx]);
      return xx.concat(Kx || Array.prototype.slice.call(Ex))
    }

    function tx(xx) {
      return this instanceof tx ? (this.v = xx, this) : new tx(xx)
    }

    function Ax(xx, Ex, Hx) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Kx, rx = Hx.apply(xx, Ex || []),
        vx = [];
      return Kx = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Bx("next"), Bx("throw"), Bx("return", (function(xx) {
        return function(Ex) {
          return Promise.resolve(Ex).then(xx, cx)
        }
      })), Kx[Symbol.asyncIterator] = function() {
        return this
      }, Kx;

      function Bx(xx, Ex) {
        rx[xx] && (Kx[xx] = function(Ex) {
          return new Promise((function(Hx, Kx) {
            vx.push([xx, Ex, Hx, Kx]) > 1 || ox(xx, Ex)
          }))
        }, Ex && (Kx[xx] = Ex(Kx[xx])))
      }

      function ox(xx, Ex) {
        try {
          (Hx = rx[xx](Ex)).value instanceof tx ? Promise.resolve(Hx.value.v).then(fx, cx) : Tx(vx[0][2], Hx)
        } catch (Kx) {
          Tx(vx[0][3], Kx)
        }
        var Hx
      }

      function fx(xx) {
        ox("next", xx)
      }

      function cx(xx) {
        ox("throw", xx)
      }

      function Tx(xx, Ex) {
        xx(Ex), vx.shift(), vx.length && ox(vx[0][0], vx[0][1])
      }
    }

    function bx(xx) {
      var Ex, Hx;
      return Ex = {}, Kx("next"), Kx("throw", (function(xx) {
        throw xx
      })), Kx("return"), Ex[Symbol.iterator] = function() {
        return this
      }, Ex;

      function Kx(Kx, rx) {
        Ex[Kx] = xx[Kx] ? function(Ex) {
          return (Hx = !Hx) ? {
            value: tx(xx[Kx](Ex)),
            done: !1
          } : rx ? rx(Ex) : Ex
        } : rx
      }
    }

    function Qx(xx) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Ex, Hx = xx[Symbol.asyncIterator];
      return Hx ? Hx.call(xx) : (xx = dx(xx), Ex = {}, Kx("next"), Kx("throw"), Kx("return"), Ex[Symbol.asyncIterator] = function() {
        return this
      }, Ex);

      function Kx(Hx) {
        Ex[Hx] = xx[Hx] && function(Ex) {
          return new Promise((function(Kx, rx) {
            (function(xx, Ex, Hx, Kx) {
              Promise.resolve(Kx).then((function(Ex) {
                xx({
                  value: Ex,
                  done: Hx
                })
              }), Ex)
            })(Kx, rx, (Ex = xx[Hx](Ex)).done, Ex.value)
          }))
        }
      }
    }

    function nx(xx, Ex) {
      return Object.defineProperty ? Object.defineProperty(xx, "raw", {
        value: Ex
      }) : xx.raw = Ex, xx
    }
    var wx = Object.create ? function(xx, Ex) {
        Object.defineProperty(xx, "default", {
          enumerable: !0,
          value: Ex
        })
      } : function(xx, Ex) {
        xx.default = Ex
      },
      Dx = function(xx) {
        return Dx = Object.getOwnPropertyNames || function(xx) {
          var Ex = [];
          for (var Hx in xx) Object.prototype.hasOwnProperty.call(xx, Hx) && (Ex[Ex.length] = Hx);
          return Ex
        }, Dx(xx)
      };

    function Fx(xx) {
      if (xx && xx.__esModule) return xx;
      var Ex = {};
      if (null != xx)
        for (var Hx = Dx(xx), Kx = 0; Kx < Hx.length; Kx++) "default" !== Hx[Kx] && Yx(Ex, xx, Hx[Kx]);
      return wx(Ex, xx), Ex
    }

    function Xx(xx) {
      return xx && xx.__esModule ? xx : {
        default: xx
      }
    }

    function qx(xx, Ex, Hx, Kx) {
      if ("a" === Hx && !Kx) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Ex ? xx !== Ex || !Kx : !Ex.has(xx)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Hx ? Kx : "a" === Hx ? Kx.call(xx) : Kx ? Kx.value : Ex.get(xx)
    }

    function gx(xx, Ex, Hx, Kx, rx) {
      if ("m" === Kx) throw new TypeError("Private method is not writable");
      if ("a" === Kx && !rx) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Ex ? xx !== Ex || !rx : !Ex.has(xx)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Kx ? rx.call(xx, Hx) : rx ? rx.value = Hx : Ex.set(xx, Hx), Hx
    }

    function Vx(xx, Ex) {
      if (null === Ex || "object" !== typeof Ex && "function" !== typeof Ex) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof xx ? Ex === xx : xx.has(Ex)
    }

    function Ix(xx, Ex, Hx) {
      if (null !== Ex && void 0 !== Ex) {
        if ("object" !== typeof Ex && "function" !== typeof Ex) throw new TypeError("Object expected.");
        var Kx, rx;
        if (Hx) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Kx = Ex[Symbol.asyncDispose]
        }
        if (void 0 === Kx) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Kx = Ex[Symbol.dispose], Hx && (rx = Kx)
        }
        if ("function" !== typeof Kx) throw new TypeError("Object not disposable.");
        rx && (Kx = function() {
          try {
            rx.call(this)
          } catch (xx) {
            return Promise.reject(xx)
          }
        }), xx.stack.push({
          value: Ex,
          dispose: Kx,
          async: Hx
        })
      } else Hx && xx.stack.push({
        async: !0
      });
      return Ex
    }
    var lx = "function" === typeof SuppressedError ? SuppressedError : function(xx, Ex, Hx) {
      var Kx = new Error(Hx);
      return Kx.name = "SuppressedError", Kx.error = xx, Kx.suppressed = Ex, Kx
    };

    function yx(xx) {
      function Ex(Ex) {
        xx.error = xx.hasError ? new lx(Ex, xx.error, "An error was suppressed during disposal.") : Ex, xx.hasError = !0
      }
      var Hx, Kx = 0;
      return function rx() {
        for (; Hx = xx.stack.pop();) try {
          if (!Hx.async && 1 === Kx) return Kx = 0, xx.stack.push(Hx), Promise.resolve().then(rx);
          if (Hx.dispose) {
            var vx = Hx.dispose.call(Hx.value);
            if (Hx.async) return Kx |= 2, Promise.resolve(vx).then(rx, (function(xx) {
              return Ex(xx), rx()
            }))
          } else Kx |= 1
        } catch (Bx) {
          Ex(Bx)
        }
        if (1 === Kx) return xx.hasError ? Promise.reject(xx.error) : Promise.resolve();
        if (xx.hasError) throw xx.error
      }()
    }

    function Ux(xx, Ex) {
      return "string" === typeof xx && /^\.\.?\//.test(xx) ? xx.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(xx, Hx, Kx, rx, vx) {
        return Hx ? Ex ? ".jsx" : ".js" : !Kx || rx && vx ? Kx + rx + "." + vx.toLowerCase() + "js" : xx
      })) : xx
    }
    const kx = {
      __extends: rx,
      __assign: vx,
      __rest: Bx,
      __decorate: ox,
      __param: fx,
      __esDecorate: cx,
      __runInitializers: Tx,
      __propKey: px,
      __setFunctionName: hx,
      __metadata: Px,
      __awaiter: Zx,
      __generator: jx,
      __createBinding: Yx,
      __exportStar: Sx,
      __values: dx,
      __read: Gx,
      __spread: ux,
      __spreadArrays: ax,
      __spreadArray: Rx,
      __await: tx,
      __asyncGenerator: Ax,
      __asyncDelegator: bx,
      __asyncValues: Qx,
      __makeTemplateObject: nx,
      __importStar: Fx,
      __importDefault: Xx,
      __classPrivateFieldGet: qx,
      __classPrivateFieldSet: gx,
      __classPrivateFieldIn: Vx,
      __addDisposableResource: Ix,
      __disposeResources: yx,
      __rewriteRelativeImportExtension: Ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);