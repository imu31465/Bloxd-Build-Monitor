export const id = 212;
export const ids = [212];
export const modules = {
  10774: (xx, Hx) => {
    Hx.discordURLBuilder = function(xx) {
      var Hx;
      const Ox = (null === (Hx = null === window || void 0 === window ? void 0 : window.location) || void 0 === Hx ? void 0 : Hx.hostname) || "localhost",
        rx = xx.hostname.split("."),
        Kx = !xx.hostname.includes("trycloudflare.com") && !xx.hostname.includes("discordsays.com") && rx.length > 2 ? `/${rx[0]}` : "";
      return xx.pathname.startsWith("/.proxy") ? `${xx.protocol}//${Ox}${Kx}${xx.pathname}${xx.search}` : `${xx.protocol}//${Ox}/.proxy/colyseus${Kx}${xx.pathname}${xx.search}`
    }
  },
  10757: (xx, Hx, Ox) => {
    var rx, Kx, hx, cx, Jx = Ox(10651),
      tx = Ox(10765),
      Sx = Ox(10713);
    rx = new WeakMap, Kx = new WeakMap, hx = new WeakMap, cx = new WeakMap, Hx.Auth = class {
      constructor(xx) {
        this.http = xx, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, rx.set(this, !1), Kx.set(this, void 0), hx.set(this, void 0), cx.set(this, Sx.createNanoEvents()), tx.getItem(this.settings.key, (xx => this.token = xx))
      }
      set token(xx) {
        this.http.authToken = xx
      }
      get token() {
        return this.http.authToken
      }
      onChange(xx) {
        const Hx = Jx.__classPrivateFieldGet(this, cx, "f").on("change", xx);
        return Jx.__classPrivateFieldGet(this, rx, "f") || Jx.__classPrivateFieldSet(this, Kx, new Promise(((xx, Hx) => {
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
        })), "f"), Jx.__classPrivateFieldSet(this, rx, !0, "f"), Hx
      }
      getUserData() {
        return Jx.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(xx, Hx, Ox) {
        return Jx.__awaiter(this, void 0, void 0, (function*() {
          const rx = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: xx,
              password: Hx,
              options: Ox
            }
          })).data;
          return this.emitChange(rx), rx
        }))
      }
      signInWithEmailAndPassword(xx, Hx) {
        return Jx.__awaiter(this, void 0, void 0, (function*() {
          const Ox = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: xx,
              password: Hx
            }
          })).data;
          return this.emitChange(Ox), Ox
        }))
      }
      signInAnonymously(xx) {
        return Jx.__awaiter(this, void 0, void 0, (function*() {
          const Hx = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: xx
            }
          })).data;
          return this.emitChange(Hx), Hx
        }))
      }
      sendPasswordResetEmail(xx) {
        return Jx.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: xx
            }
          })).data
        }))
      }
      signInWithProvider(xx) {
        return Jx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Ox, rx) => {
            const Kx = Hx.width || 480,
              cx = Hx.height || 768,
              tx = this.token ? `?token=${this.token}` : "",
              Sx = `Login with ${xx[0].toUpperCase()+xx.substring(1)}`,
              Dx = this.http.client.getHttpEndpoint(`${Hx.prefix||`${this.settings.path}/provider`}/${xx}${tx}`),
              ox = screen.width / 2 - Kx / 2,
              ix = screen.height / 2 - cx / 2;
            Jx.__classPrivateFieldSet(this, hx, window.open(Dx, Sx, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Kx + ", height=" + cx + ", top=" + ix + ", left=" + ox), "f");
            const Xx = xx => {
                void 0 === xx.data.user && void 0 === xx.data.token || (clearInterval(Ix), Jx.__classPrivateFieldGet(this, hx, "f").close(), Jx.__classPrivateFieldSet(this, hx, void 0, "f"), window.removeEventListener("message", Xx), void 0 !== xx.data.error ? rx(xx.data.error) : (Ox(xx.data), this.emitChange(xx.data)))
              },
              Ix = setInterval((() => {
                Jx.__classPrivateFieldGet(this, hx, "f") && !Jx.__classPrivateFieldGet(this, hx, "f").closed || (Jx.__classPrivateFieldSet(this, hx, void 0, "f"), rx("rH"), window.removeEventListener("message", Xx))
              }), 200);
            window.addEventListener("message", Xx)
          }))
        }))
      }
      signOut() {
        return Jx.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(xx) {
        void 0 !== xx.token && (this.token = xx.token, null === xx.token ? tx.removeItem(this.settings.key) : tx.setItem(this.settings.key, xx.token)), Jx.__classPrivateFieldGet(this, cx, "f").emit("change", xx)
      }
    }
  },
  10647: (xx, Hx, Ox) => {
    var rx, Kx = Ox(10651),
      hx = Ox(10658),
      cx = Ox(10666),
      Jx = Ox(10746),
      tx = Ox(10757),
      Sx = Ox(10774);
    class Dx extends Error {
      constructor(xx, Hx) {
        super(xx), this.code = Hx, this.name = "MatchMakeError", Object.setPrototypeOf(this, Dx.prototype)
      }
    }
    const ox = "undefined" !== typeof window && "undefined" !== typeof(null === (rx = null === window || void 0 === window ? void 0 : window.location) || void 0 === rx ? void 0 : rx.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class ix {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ox,
          Hx = arguments.length > 1 ? arguments[1] : void 0;
        var Ox, rx;
        if ("string" === typeof xx) {
          const Hx = xx.startsWith("/") ? new URL(xx, ox) : new URL(xx),
            Ox = "https:" === Hx.protocol || "wss:" === Hx.protocol,
            rx = Number(Hx.port || (Ox ? 443 : 80));
          this.settings = {
            hostname: Hx.hostname,
            pathname: Hx.pathname,
            port: rx,
            secure: Ox,
            searchParams: Hx.searchParams.toString() || void 0
          }
        } else void 0 === xx.port && (xx.port = xx.secure ? 443 : 80), void 0 === xx.pathname && (xx.pathname = ""), this.settings = xx;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Jx.HTTP(this, (null === Hx || void 0 === Hx ? void 0 : Hx.headers) || {}), this.auth = new tx.Auth(this.http), this.urlBuilder = null === Hx || void 0 === Hx ? void 0 : Hx.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (rx = null === (Ox = null === window || void 0 === window ? void 0 : window.location) || void 0 === Ox ? void 0 : Ox.hostname) || void 0 === rx ? void 0 : rx.includes("discordsays.com")) && (this.urlBuilder = Sx.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(xx) {
        return Kx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", xx, Hx, Ox)
        }))
      }
      create(xx) {
        return Kx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", xx, Hx, Ox)
        }))
      }
      join(xx) {
        return Kx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", xx, Hx, Ox)
        }))
      }
      joinById(xx) {
        return Kx.__awaiter(this, arguments, void 0, (function*(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", xx, Hx, Ox)
        }))
      }
      reconnect(xx, Hx) {
        return Kx.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof xx && "string" === typeof Hx) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Ox, rx] = xx.split(":");
          if (!Ox || !rx) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Ox, {
            reconnectionToken: rx
          }, Hx)
        }))
      }
      consumeSeatReservation(xx, Hx, Ox) {
        return Kx.__awaiter(this, void 0, void 0, (function*() {
          const rx = this.createRoom(xx.room.name, Hx);
          rx.roomId = xx.room.roomId, rx.sessionId = xx.sessionId;
          const cx = {
            sessionId: rx.sessionId
          };
          xx.reconnectionToken && (cx.reconnectionToken = xx.reconnectionToken);
          const Jx = Ox || rx;
          return rx.connect(this.buildEndpoint(xx.room, cx, xx.protocol), xx.devMode && (() => Kx.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${rx.roomId}'...`);
            let Ox = 0;
            const hx = () => Kx.__awaiter(this, void 0, void 0, (function*() {
              Ox++;
              try {
                yield this.consumeSeatReservation(xx, Hx, Jx), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${rx.roomId}'`)
              } catch (Kx) {
                Ox < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Ox} out of 8)`), setTimeout(hx, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(hx, 2e3)
          }))), Jx, xx, this.http.headers), new Promise(((xx, Hx) => {
            const Ox = (xx, Ox) => Hx(new hx.ServerError(xx, Ox));
            Jx.onError.once(Ox), Jx.onJoin.once((() => {
              Jx.onError.remove(Ox), setTimeout((() => {
                try {
                  const xx = [243, 121, 162, 239, 225, 89, 45, 49, 131, 204, 45, 239, 215, 12, 116, 85, 163, 130, 202, 132];
                  xx && Jx.VY(128, new Uint8Array(xx))
                } catch {}
              }), 3e3), xx(Jx)
            }))
          }))
        }))
      }
      createMatchMakeRequest(xx, Hx) {
        return Kx.__awaiter(this, arguments, void 0, (function*(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            rx = arguments.length > 3 ? arguments[3] : void 0,
            Kx = arguments.length > 4 ? arguments[4] : void 0;
          const hx = (yield this.http.post(`matchmake/${xx}/${Hx}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Ox)
          })).data;
          if (hx.error) throw new Dx(hx.error, hx.code);
          return "reconnect" === xx && (hx.reconnectionToken = Ox.reconnectionToken), yield this.consumeSeatReservation(hx, rx, Kx)
        }))
      }
      createRoom(xx, Hx) {
        return new cx.ni(xx, Hx)
      }
      buildEndpoint(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          rx = this.settings.searchParams || "";
        this.http.authToken && (Hx._authToken = this.http.authToken);
        for (const cx in Hx) Hx.hasOwnProperty(cx) && (rx += (rx ? "&" : "") + `${cx}=${Hx[cx]}`);
        "h3" === Ox && (Ox = "http");
        let Kx = this.settings.secure ? `${Ox}s://` : `${Ox}://`;
        xx.publicAddress ? Kx += `${xx.publicAddress}` : Kx += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const hx = `${Kx}/${xx.processId}/${xx.roomId}?${rx}`;
        return this.urlBuilder ? this.urlBuilder(new URL(hx)) : hx
      }
      getHttpEndpoint() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Hx = xx.startsWith("/") ? xx : `/${xx}`;
        let Ox = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Hx}`;
        return this.settings.searchParams && (Ox += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Ox)) : Ox
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    ix.VERSION = "0.16.22", Hx.Client = ix, Hx.MatchMakeError = Dx
  },
  10673: (xx, Hx, Ox) => {
    var rx = Ox(10675),
      Kx = Ox(10687);
    Hx.Connection = class {
      constructor(xx) {
        if (this.events = {}, "h3" === xx) this.transport = new rx.H3TransportTransport(this.events);
        else this.transport = new Kx.WebSocketTransport(this.events)
      }
      connect(xx, Hx) {
        this.transport.connect.call(this.transport, xx, Hx)
      }
      send(xx) {
        this.transport.send(xx)
      }
      sendUnreliable(xx) {
        this.transport.sendUnreliable(xx)
      }
      close(xx, Hx) {
        this.transport.close(xx, Hx)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10746: (xx, Hx, Ox) => {
    var rx = Ox(10658);

    function Kx(xx) {
      var Hx = Object.create(null);
      return xx && Object.keys(xx).forEach((function(Ox) {
        if ("default" !== Ox) {
          var rx = Object.getOwnPropertyDescriptor(xx, Ox);
          Object.defineProperty(Hx, Ox, rx.get ? rx : {
            enumerable: !0,
            get: function() {
              return xx[Ox]
            }
          })
        }
      })), Hx.default = xx, Object.freeze(Hx)
    }
    var hx = Kx(Ox(10750));
    Hx.HTTP = class {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = xx, this.headers = Hx
      }
      get(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", xx, Hx)
      }
      post(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", xx, Hx)
      }
      del(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", xx, Hx)
      }
      put(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", xx, Hx)
      }
      request(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return hx[xx](this.client.getHttpEndpoint(Hx), this.getOptions(Ox)).catch((xx => {
          var Hx;
          if (xx.aborted) throw new rx.AbortError("Request aborted");
          const Ox = xx.statusCode,
            Kx = (null === (Hx = xx.data) || void 0 === Hx ? void 0 : Hx.error) || xx.statusMessage || xx.message;
          if (!Ox && !Kx) throw xx;
          throw new rx.ServerError(Ox, Kx)
        }))
      }
      getOptions(xx) {
        return xx.headers = Object.assign({}, this.headers, xx.headers), this.authToken && (xx.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (xx.withCredentials = !0), xx
      }
    }
  },
  10701: (xx, Hx) => {
    var Ox, rx;
    Hx.Protocol = void 0, (Ox = Hx.Protocol || (Hx.Protocol = {}))[Ox.HANDSHAKE = 9] = "HANDSHAKE", Ox[Ox.JOIN_ROOM = 10] = "JOIN_ROOM", Ox[Ox.ERROR = 11] = "ERROR", Ox[Ox.LEAVE_ROOM = 12] = "LEAVE_ROOM", Ox[Ox.ROOM_DATA = 13] = "ROOM_DATA", Ox[Ox.ROOM_STATE = 14] = "ROOM_STATE", Ox[Ox.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Ox[Ox.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Ox[Ox.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Hx.ErrorCode = void 0, (rx = Hx.ErrorCode || (Hx.ErrorCode = {}))[rx.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", rx[rx.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", rx[rx.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", rx[rx.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", rx[rx.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", rx[rx.AUTH_FAILED = 4215] = "AUTH_FAILED", rx[rx.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10666: (xx, Hx, Ox) => {
    var rx = Ox(10673),
      Kx = Ox(10701),
      hx = Ox(10709),
      cx = Ox(10713),
      Jx = Ox(10722),
      tx = Ox(10684),
      Sx = Ox(10731),
      Dx = Ox(10658),
      ox = Ox(10737);
    class ix {
      constructor(xx, Hx) {
        this.onStateChange = Jx.createSignal(), this.onError = Jx.createSignal(), this.pW = Jx.createSignal(), this.onJoin = Jx.createSignal(), this.hasJoined = !1, this.onMessageHandlers = cx.createNanoEvents(), this.roomId = null, this.name = xx, this.packr = new ox.Packr, this.packr.encode(void 0), Hx && (this.RP = new(hx.getSerializer("schema")), this.rootSchema = Hx, this.RP.state = new Hx), this.onError(((xx, Hx) => {
          var Ox;
          return null === (Ox = console.warn) || void 0 === Ox ? void 0 : Ox.call(console, `colyseus.js - onError => (${xx}) ${Hx}`)
        })), this.pW((() => this.HA()))
      }
      connect(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          hx = arguments.length > 4 ? arguments[4] : void 0;
        const cx = new rx.Connection(Kx.protocol);
        if (Ox.connection = cx, cx.events.onmessage = ix.prototype.onMessageCallback.bind(Ox), cx.events.onclose = function(xx) {
            var rx;
            if (!Ox.hasJoined) return null === (rx = console.warn) || void 0 === rx || rx.call(console, `Room connection was closed unexpectedly (${xx.code}): ${xx.reason}`), void Ox.onError.invoke(xx.code, xx.reason);
            xx.code === Dx.CloseCode.DEVMODE_RESTART && Hx ? Hx() : (Ox.pW.invoke(xx.code, xx.reason), Ox.destroy())
          }, cx.events.onerror = function(xx) {
            var Hx;
            null === (Hx = console.warn) || void 0 === Hx || Hx.call(console, `Room, onError (${xx.code}): ${xx.reason}`), Ox.onError.invoke(xx.code, xx.reason)
          }, "h3" === Kx.protocol) {
          const Hx = new URL(xx);
          cx.connect(Hx.origin, Kx)
        } else cx.connect(xx, hx)
      }
      leave() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Hx => {
          this.pW((xx => Hx(xx))), this.connection ? xx ? (this.packr.buffer[0] = Kx.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.pW.invoke(Dx.CloseCode.CONSENTED)
        }))
      }
      xA(xx, Hx) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(xx), Hx)
      }
      send(xx, Hx) {
        const Ox = {
          offset: 1
        };
        this.packr.buffer[0] = Kx.Protocol.ROOM_DATA, "string" === typeof xx ? tx.encode.string(this.packr.buffer, xx, Ox) : tx.encode.number(this.packr.buffer, xx, Ox), this.packr.position = 0;
        const rx = void 0 !== Hx ? this.packr.pack(Hx, 2048 + Ox.offset) : this.packr.buffer.subarray(0, Ox.offset);
        this.connection.send(rx)
      }
      sendUnreliable(xx, Hx) {
        const Ox = {
          offset: 1
        };
        this.packr.buffer[0] = Kx.Protocol.ROOM_DATA, "string" === typeof xx ? tx.encode.string(this.packr.buffer, xx, Ox) : tx.encode.number(this.packr.buffer, xx, Ox), this.packr.position = 0;
        const rx = void 0 !== Hx ? this.packr.pack(Hx, 2048 + Ox.offset) : this.packr.buffer.subarray(0, Ox.offset);
        this.connection.sendUnreliable(rx)
      }
      VY(xx, Hx) {
        const Ox = {
          offset: 1
        };
        if (this.packr.buffer[0] = Kx.Protocol.ROOM_DATA_BYTES, "string" === typeof xx ? tx.encode.string(this.packr.buffer, xx, Ox) : tx.encode.number(this.packr.buffer, xx, Ox), Hx.byteLength + Ox.offset > this.packr.buffer.byteLength) {
          const xx = new Uint8Array(Ox.offset + Hx.byteLength);
          xx.set(this.packr.buffer), this.packr.useBuffer(xx)
        }
        this.packr.buffer.set(Hx, Ox.offset), this.connection.send(this.packr.buffer.subarray(0, Ox.offset + Hx.byteLength))
      }
      get state() {
        return this.RP.getState()
      }
      HA() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.pW.clear(), this.onMessageHandlers.events = {}, this.RP instanceof Sx.Iq && (this.RP.Mo.root.callbacks = {})
      }
      onMessageCallback(xx) {
        const Hx = new Uint8Array(xx.data),
          Ox = {
            offset: 1
          },
          rx = Hx[0];
        if (rx === Kx.Protocol.JOIN_ROOM) {
          const xx = tx.decode.utf8Read(Hx, Ox, Hx[Ox.offset++]);
          if (this.serializerId = tx.decode.utf8Read(Hx, Ox, Hx[Ox.offset++]), !this.RP) {
            const xx = hx.getSerializer(this.serializerId);
            this.RP = new xx
          }
          Hx.byteLength > Ox.offset && this.RP.handshake && this.RP.handshake(Hx, Ox), this.reconnectionToken = `${this.roomId}:${xx}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Kx.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (rx === Kx.Protocol.ERROR) {
          const xx = tx.decode.number(Hx, Ox),
            rx = tx.decode.string(Hx, Ox);
          this.onError.invoke(xx, rx)
        } else if (rx === Kx.Protocol.LEAVE_ROOM) this.leave();
        else if (rx === Kx.Protocol.ROOM_STATE) this.RP.setState(Hx, Ox), this.onStateChange.invoke(this.RP.getState());
        else if (rx === Kx.Protocol.ROOM_STATE_PATCH) this.RP.patch(Hx, Ox), this.onStateChange.invoke(this.RP.getState());
        else if (rx === Kx.Protocol.ROOM_DATA) {
          const xx = tx.decode.stringCheck(Hx, Ox) ? tx.decode.string(Hx, Ox) : tx.decode.number(Hx, Ox),
            rx = Hx.byteLength > Ox.offset ? ox.unpack(Hx, {
              start: Ox.offset
            }) : void 0;
          this.dispatchMessage(xx, rx)
        } else if (rx === Kx.Protocol.ROOM_DATA_BYTES) {
          const xx = tx.decode.stringCheck(Hx, Ox) ? tx.decode.string(Hx, Ox) : tx.decode.number(Hx, Ox);
          this.dispatchMessage(xx, Hx.subarray(Ox.offset))
        }
      }
      dispatchMessage(xx, Hx) {
        var Ox;
        const rx = this.getMessageHandlerKey(xx);
        this.onMessageHandlers.events[rx] ? this.onMessageHandlers.emit(rx, Hx) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", xx, Hx) : null === (Ox = console.warn) || void 0 === Ox || Ox.call(console, `colyseus.js: onMessage() not registered for type '${xx}'.`)
      }
      destroy() {
        this.RP && this.RP.teardown()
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
    Hx.ni = ix
  },
  10765: (xx, Hx, Ox) => {
    var rx = Ox(10651);
    let Kx;

    function hx() {
      if (!Kx) try {
        Kx = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (xx) {}
      return Kx || "undefined" === typeof globalThis.indexedDB || (Kx = new cx), Kx || (Kx = {
        cache: {},
        setItem: function(xx, Hx) {
          this.cache[xx] = Hx
        },
        getItem: function(xx) {
          this.cache[xx]
        },
        removeItem: function(xx) {
          delete this.cache[xx]
        }
      }), Kx
    }
    class cx {
      constructor() {
        this.dbPromise = new Promise((xx => {
          const Hx = indexedDB.open("_colyseus_storage", 1);
          Hx.onupgradeneeded = () => Hx.result.createObjectStore("store"), Hx.onsuccess = () => xx(Hx.result)
        }))
      }
      tx(xx, Hx) {
        return rx.__awaiter(this, void 0, void 0, (function*() {
          const Ox = (yield this.dbPromise).transaction("store", xx).objectStore("store");
          return Hx(Ox)
        }))
      }
      setItem(xx, Hx) {
        return this.tx("readwrite", (Ox => Ox.put(Hx, xx))).then()
      }
      getItem(xx) {
        return rx.__awaiter(this, void 0, void 0, (function*() {
          const Hx = yield this.tx("readonly", (Hx => Hx.get(xx)));
          return new Promise((xx => {
            Hx.onsuccess = () => xx(Hx.result)
          }))
        }))
      }
      removeItem(xx) {
        return this.tx("readwrite", (Hx => Hx.delete(xx))).then()
      }
    }
    Hx.getItem = function(xx, Hx) {
      const Ox = hx().getItem(xx);
      "undefined" !== typeof Promise && Ox instanceof Promise ? Ox.then((xx => Hx(xx))) : Hx(Ox)
    }, Hx.removeItem = function(xx) {
      hx().removeItem(xx)
    }, Hx.setItem = function(xx, Hx) {
      hx().setItem(xx, Hx)
    }
  },
  10713: (xx, Hx) => {
    Hx.createNanoEvents = () => ({
      emit(xx) {
        let Hx = this.events[xx] || [];
        for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
        for (let hx = 0, cx = Hx.length; hx < cx; hx++) Hx[hx](...rx)
      },
      events: {},
      on(xx, Hx) {
        var Ox;
        return (null === (Ox = this.events[xx]) || void 0 === Ox ? void 0 : Ox.push(Hx)) || (this.events[xx] = [Hx]), () => {
          var Ox;
          this.events[xx] = null === (Ox = this.events[xx]) || void 0 === Ox ? void 0 : Ox.filter((xx => Hx !== xx))
        }
      }
    })
  },
  10722: (xx, Hx) => {
    class Ox {
      constructor() {
        this.handlers = []
      }
      register(xx) {
        return this.handlers.push(xx), this
      }
      invoke() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        this.handlers.forEach((xx => xx.apply(this, Hx)))
      }
      invokeAsync() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return Promise.all(this.handlers.map((xx => xx.apply(this, Hx))))
      }
      remove(xx) {
        const Hx = this.handlers.indexOf(xx);
        this.handlers[Hx] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Hx.EventEmitter = Ox, Hx.createSignal = function() {
      const xx = new Ox;

      function Hx(Hx) {
        return xx.register(Hx, null === this)
      }
      return Hx.once = Hx => {
        const Ox = function() {
          for (var rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
          Hx.apply(this, Kx), xx.remove(Ox)
        };
        xx.register(Ox)
      }, Hx.remove = Hx => xx.remove(Hx), Hx.invoke = function() {
        return xx.invoke(...arguments)
      }, Hx.invokeAsync = function() {
        return xx.invokeAsync(...arguments)
      }, Hx.clear = () => xx.clear(), Hx
    }
  },
  10658: (xx, Hx) => {
    var Ox;
    Hx.CloseCode = void 0, (Ox = Hx.CloseCode || (Hx.CloseCode = {}))[Ox.CONSENTED = 4e3] = "CONSENTED", Ox[Ox.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class rx extends Error {
      constructor(xx, Hx) {
        super(Hx), this.name = "ServerError", this.code = xx
      }
    }
    class Kx extends Error {
      constructor(xx) {
        super(xx), this.name = "AbortError"
      }
    }
    Hx.AbortError = Kx, Hx.ServerError = rx
  },
  10638: (xx, Hx, Ox) => {
    Ox(10645);
    var rx = Ox(10647),
      Kx = Ox(10701),
      hx = Ox(10666),
      cx = Ox(10757),
      Jx = Ox(10658),
      tx = Ox(10731),
      Sx = Ox(10778),
      Dx = Ox(10709);
    Dx.registerSerializer("schema", tx.Iq), Dx.registerSerializer("none", Sx.NoneSerializer), Hx.Client = rx.Client, Hx.MatchMakeError = rx.MatchMakeError, Object.defineProperty(Hx, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Kx.ErrorCode
      }
    }), Object.defineProperty(Hx, "Protocol", {
      enumerable: !0,
      get: function() {
        return Kx.Protocol
      }
    }), Hx.ni = hx.ni, Hx.Auth = cx.Auth, Hx.ServerError = Jx.ServerError, Hx.Iq = tx.Iq, Hx.getStateCallbacks = tx.getStateCallbacks, Hx.registerSerializer = Dx.registerSerializer
  },
  10645: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = xx => null !== xx && "object" === typeof xx && xx.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10778: (xx, Hx) => {
    Hx.NoneSerializer = class {
      setState(xx) {}
      getState() {
        return null
      }
      patch(xx) {}
      teardown() {}
      handshake(xx) {}
    }
  },
  10731: (xx, Hx, Ox) => {
    var rx = Ox(10684);
    Hx.Iq = class {
      setState(xx, Hx) {
        this.Mo.decode(xx, Hx)
      }
      getState() {
        return this.state
      }
      patch(xx, Hx) {
        return this.Mo.decode(xx, Hx)
      }
      teardown() {
        this.Mo.root.clearRefs()
      }
      handshake(xx, Hx) {
        this.state ? (rx.Reflection.decode(xx, Hx), this.Mo = new rx.Decoder(this.state)) : (this.Mo = rx.Reflection.decode(xx, Hx), this.state = this.Mo.state)
      }
    }, Hx.getStateCallbacks = function(xx) {
      try {
        return rx.getDecoderStateCallbacks(xx.RP.Mo)
      } catch (Hx) {
        return
      }
    }
  },
  10709: (xx, Hx) => {
    const Ox = {};
    Hx.getSerializer = function(xx) {
      const Hx = Ox[xx];
      if (!Hx) throw new Error("missing serializer: " + xx);
      return Hx
    }, Hx.registerSerializer = function(xx, Hx) {
      Ox[xx] = Hx
    }
  },
  10675: (xx, Hx, Ox) => {
    var rx = Ox(10651),
      Kx = Ox(10684);
    Hx.H3TransportTransport = class {
      constructor(xx) {
        this.events = xx, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ox = Hx.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Hx.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(xx, Ox), this.wt.ready.then((xx => {
          console.log("WebTransport ready!", xx), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((xx => {
            this.reader = xx.value.readable.getReader(), this.writer = xx.value.writable.getWriter(), this.sendSeatReservation(Hx.room.roomId, Hx.sessionId, Hx.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const Hx = Kx.encode.number(this.lengthPrefixBuffer, xx.length, {
            offset: 0
          }),
          Ox = new Uint8Array(Hx + xx.length);
        Ox.set(this.lengthPrefixBuffer.subarray(0, Hx), 0), Ox.set(xx, Hx), this.writer.write(Ox)
      }
      sendUnreliable(xx) {
        const Hx = Kx.encode.number(this.lengthPrefixBuffer, xx.length, {
            offset: 0
          }),
          Ox = new Uint8Array(Hx + xx.length);
        Ox.set(this.lengthPrefixBuffer.subarray(0, Hx), 0), Ox.set(xx, Hx), this.unreliableWriter.write(Ox)
      }
      close(xx, Hx) {
        try {
          this.wt.close({
            closeCode: xx,
            reason: Hx
          })
        } catch (Ox) {
          console.error(Ox)
        }
      }
      readIncomingData() {
        return rx.__awaiter(this, void 0, void 0, (function*() {
          let xx;
          for (; this.isOpen;) {
            try {
              xx = yield this.reader.read();
              const Hx = xx.value,
                Ox = {
                  offset: 0
                };
              do {
                const xx = Kx.decode.number(Hx, Ox);
                this.events.onmessage({
                  data: Hx.subarray(Ox.offset, Ox.offset + xx)
                }), Ox.offset += xx
              } while (Ox.offset < Hx.length)
            } catch (Hx) {
              -1 === Hx.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Hx);
              break
            }
            if (xx.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return rx.__awaiter(this, void 0, void 0, (function*() {
          let xx;
          for (; this.isOpen;) {
            try {
              xx = yield this.unreliableReader.read();
              const Hx = xx.value,
                Ox = {
                  offset: 0
                };
              do {
                const xx = Kx.decode.number(Hx, Ox);
                this.events.onmessage({
                  data: Hx.subarray(Ox.offset, Ox.offset + xx)
                }), Ox.offset += xx
              } while (Ox.offset < Hx.length)
            } catch (Hx) {
              -1 === Hx.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Hx);
              break
            }
            if (xx.done) break
          }
        }))
      }
      sendSeatReservation(xx, Hx, Ox) {
        const rx = {
            offset: 0
          },
          hx = [];
        Kx.encode.string(hx, xx, rx), Kx.encode.string(hx, Hx, rx), Ox && Kx.encode.string(hx, Ox, rx), this.writer.write(new Uint8Array(hx).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10687: (xx, Hx, Ox) => {
    var rx = Ox(10692);
    const Kx = globalThis.WebSocket || rx;
    Hx.WebSocketTransport = class {
      constructor(xx) {
        this.events = xx
      }
      send(xx) {
        this.ws.send(xx)
      }
      sendUnreliable(xx) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(xx, Hx) {
        try {
          this.ws = new Kx(xx, {
            headers: Hx,
            protocols: this.protocols
          })
        } catch (Ox) {
          this.ws = new Kx(xx, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(xx, Hx) {
        this.ws.close(xx, Hx)
      }
      get isOpen() {
        return this.ws.readyState === Kx.OPEN
      }
    }
  },
  10692: xx => {
    xx.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10750: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      Hx.headers = xx.headers || {}, Hx.statusMessage = xx.statusText, Hx.statusCode = xx.status, Hx.data = xx.response
    }

    function Kx(xx, Hx, Ox) {
      return new Promise((function(Kx, hx) {
        Ox = Ox || {};
        var cx, Jx, tx, Sx = new XMLHttpRequest,
          Dx = Ox.body,
          ox = Ox.headers || {};
        for (cx in Ox.timeout && (Sx.timeout = Ox.timeout), Sx.ontimeout = Sx.onerror = function(xx) {
            xx.timeout = "timeout" == xx.type, hx(xx)
          }, Sx.onabort = function(xx) {
            xx.aborted = !0, hx(xx)
          }, Sx.open(xx, Hx.href || Hx), Sx.onload = function() {
            for (tx = Sx.getAllResponseHeaders().trim().split(/[\r\n]+/), rx(Sx, Sx); Jx = tx.shift();) Jx = Jx.split(": "), Sx.headers[Jx.shift().toLowerCase()] = Jx.join(": ");
            if ((Jx = Sx.headers["content-type"]) && ~Jx.indexOf("application/json")) try {
              Sx.data = JSON.parse(Sx.data, Ox.reviver)
            } catch (xx) {
              return rx(Sx, xx), hx(xx)
            }(Sx.status >= 400 ? hx : Kx)(Sx)
          }, typeof FormData < "u" && Dx instanceof FormData || Dx && "object" == typeof Dx && (ox["content-type"] = "application/json", Dx = JSON.stringify(Dx)), Sx.withCredentials = !!Ox.withCredentials, ox) Sx.setRequestHeader(cx, ox[cx]);
        Sx.send(Dx), Ox.signal && Ox.signal.addEventListener("abort", (function() {
          Sx.abort()
        }))
      }))
    }
    Ox.r(Hx), Ox.d(Hx, {
      del: () => tx,
      get: () => hx,
      patch: () => Jx,
      post: () => cx,
      put: () => Sx,
      send: () => Kx
    });
    var hx = Kx.bind(Kx, "GET"),
      cx = Kx.bind(Kx, "POST"),
      Jx = Kx.bind(Kx, "PATCH"),
      tx = Kx.bind(Kx, "DELETE"),
      Sx = Kx.bind(Kx, "PUT")
  },
  10737: (xx, Hx, Ox) => {
    var rx, Kx, hx;
    Ox.r(Hx), Ox.d(Hx, {
      ALWAYS: () => BH,
      C1: () => Px,
      DECIMAL_FIT: () => gH,
      DECIMAL_ROUND: () => ZH,
      Decoder: () => tH,
      Encoder: () => VH,
      FLOAT32_OPTIONS: () => XH,
      NEVER: () => wH,
      Packr: () => sH,
      RESERVE_START_SPACE: () => yH,
      RESET_BUFFER_MODE: () => kH,
      REUSE_BUFFER_MODE: () => CH,
      Unpackr: () => dx,
      addExtension: () => EH,
      clearSource: () => cH,
      decode: () => iH,
      decodeIter: () => vH,
      encode: () => LH,
      encodeIter: () => xO,
      isNativeAccelerationEnabled: () => Rx,
      mapsAsObjects: () => OO,
      pack: () => qH,
      roundFloat32: () => TH,
      unpack: () => DH,
      unpackMultiple: () => oH,
      useRecords: () => HO
    });
    try {
      rx = new TextDecoder
    } catch (rO) {}
    var cx = 0;
    const Jx = [];
    var tx, Sx, Dx, ox, ix, Xx = Jx,
      Ix = 0,
      jx = {},
      Nx = 0,
      Ax = 0,
      fx = [],
      Tx = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class ax {}
    const Px = new ax;
    Px.name = "MessagePack 0xC1";
    var zx, Wx, Yx, Fx = !1,
      ux = 2;
    try {
      new Function("")
    } catch (rO) {
      ux = 1 / 0
    }
    class dx {
      constructor(xx) {
        xx && (!1 === xx.useRecords && void 0 === xx.mapsAsObjects && (xx.mapsAsObjects = !0), xx.sequential && !1 !== xx.trusted && (xx.trusted = !0, xx.structures || 0 == xx.useRecords || (xx.structures = [], xx.maxSharedStructures || (xx.maxSharedStructures = 0))), xx.structures ? xx.structures.sharedLength = xx.structures.length : xx.getStructures && ((xx.structures = []).uninitialized = !0, xx.structures.sharedLength = 0), xx.int64AsNumber && (xx.int64AsType = "number")), Object.assign(this, xx)
      }
      unpack(xx, Hx) {
        if (Kx) return hH((() => (cH(), this ? this.unpack(xx, Hx) : dx.prototype.unpack.call(Tx, xx, Hx))));
        xx.buffer || xx.constructor !== ArrayBuffer || (xx = "undefined" !== typeof Buffer ? Buffer.from(xx) : new Uint8Array(xx)), "object" === typeof Hx ? (hx = Hx.end || xx.length, cx = Hx.start || 0) : (cx = 0, hx = Hx > -1 ? Hx : xx.length), Ix = 0, Ax = 0, Sx = null, Xx = Jx, Dx = null, Kx = xx;
        try {
          ix = xx.dataView || (xx.dataView = new DataView(xx.buffer, xx.byteOffset, xx.byteLength))
        } catch (rO) {
          if (Kx = null, xx instanceof Uint8Array) throw rO;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (xx && "object" == typeof xx ? xx.constructor.name : typeof xx))
        }
        if (this instanceof dx) {
          if (jx = this, this.structures) return tx = this.structures, Gx(Hx);
          (!tx || tx.length > 0) && (tx = [])
        } else jx = Tx, (!tx || tx.length > 0) && (tx = []);
        return Gx(Hx)
      }
      unpackMultiple(xx, Hx) {
        let Ox, rx = 0;
        try {
          Fx = !0;
          let Kx = xx.length,
            hx = this ? this.unpack(xx, Kx) : SH.unpack(xx, Kx);
          if (!Hx) {
            for (Ox = [hx]; cx < Kx;) rx = cx, Ox.push(Gx());
            return Ox
          }
          if (!1 === Hx(hx, rx, cx)) return;
          for (; cx < Kx;)
            if (rx = cx, !1 === Hx(Gx(), rx, cx)) return
        } catch (rO) {
          throw rO.lastPosition = rx, rO.values = Ox, rO
        } finally {
          Fx = !1, cH()
        }
      }
      _mergeStructures(xx, Hx) {
        Wx && (xx = Wx.call(this, xx)), xx = xx || [], Object.isFrozen(xx) && (xx = xx.map((xx => xx.slice(0))));
        for (let Ox = 0, rx = xx.length; Ox < rx; Ox++) {
          let Hx = xx[Ox];
          Hx && (Hx.isShared = !0, Ox >= 32 && (Hx.highByte = Ox - 32 >> 5))
        }
        xx.sharedLength = xx.length;
        for (let Ox in Hx || [])
          if (Ox >= 0) {
            let rx = xx[Ox],
              Kx = Hx[Ox];
            Kx && (rx && ((xx.restoreStructures || (xx.restoreStructures = []))[Ox] = rx), xx[Ox] = Kx)
          } return this.structures = xx
      }
      decode(xx, Hx) {
        return this.unpack(xx, Hx)
      }
    }

    function Gx(xx) {
      try {
        if (!jx.trusted && !Fx) {
          let xx = tx.sharedLength || 0;
          xx < tx.length && (tx.length = xx)
        }
        let Hx;
        if (jx.randomAccessStructure && Kx[cx] < 64 && Kx[cx] >= 32 && zx ? (Hx = zx(Kx, cx, hx, jx), Kx = null, xx && xx.lazy || !Hx || (Hx = Hx.toJSON()), cx = hx) : Hx = Mx(), Dx && (cx = Dx.postBundlePosition, Dx = null), Fx && (tx.restoreStructures = null), cx == hx) tx && tx.restoreStructures && bx(), tx = null, Kx = null, ox && (ox = null);
        else {
          if (cx > hx) throw new Error("Unexpected end of MessagePack data");
          if (!Fx) {
            let xx;
            try {
              xx = JSON.stringify(Hx, ((xx, Hx) => "bigint" === typeof Hx ? `${Hx}n` : Hx)).slice(0, 100)
            } catch (rO) {
              xx = "(JSON view not available " + rO + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + xx)
          }
        }
        return Hx
      } catch (rO) {
        throw tx && tx.restoreStructures && bx(), cH(), (rO instanceof RangeError || rO.message.startsWith("Unexpected end of buffer") || cx > hx) && (rO.incomplete = !0), rO
      }
    }

    function bx() {
      for (let xx in tx.restoreStructures) tx[xx] = tx.restoreStructures[xx];
      tx.restoreStructures = null
    }

    function Mx() {
      let xx = Kx[cx++];
      if (xx < 160) {
        if (xx < 128) {
          if (xx < 64) return xx;
          {
            let Hx = tx[63 & xx] || jx.getStructures && nx()[63 & xx];
            return Hx ? (Hx.read || (Hx.read = mx(Hx, 63 & xx)), Hx.read()) : xx
          }
        }
        if (xx < 144) {
          if (xx -= 128, jx.mapsAsObjects) {
            let Hx = {};
            for (let Ox = 0; Ox < xx; Ox++) {
              let xx = yx();
              "__proto__" === xx && (xx = "__proto_"), Hx[xx] = Mx()
            }
            return Hx
          } {
            let Hx = new Map;
            for (let Ox = 0; Ox < xx; Ox++) Hx.set(Mx(), Mx());
            return Hx
          }
        } {
          xx -= 144;
          let Hx = new Array(xx);
          for (let Ox = 0; Ox < xx; Ox++) Hx[Ox] = Mx();
          return jx.freezeData ? Object.freeze(Hx) : Hx
        }
      }
      if (xx < 192) {
        let Hx = xx - 160;
        if (Ax >= cx) return Sx.slice(cx - Nx, (cx += Hx) - Nx);
        if (0 == Ax && hx < 140) {
          let xx = Hx < 16 ? Bx(Hx) : wx(Hx);
          if (null != xx) return xx
        }
        return lx(Hx)
      } {
        let Hx;
        switch (xx) {
          case 192:
            return null;
          case 193:
            return Dx ? (Hx = Mx(), Hx > 0 ? Dx[1].slice(Dx.position1, Dx.position1 += Hx) : Dx[0].slice(Dx.position0, Dx.position0 -= Hx)) : Px;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Hx = Kx[cx++], void 0 === Hx) throw new Error("Unexpected end of buffer");
            return gx(Hx);
          case 197:
            return Hx = ix.getUint16(cx), cx += 2, gx(Hx);
          case 198:
            return Hx = ix.getUint32(cx), cx += 4, gx(Hx);
          case 199:
            return Cx(Kx[cx++]);
          case 200:
            return Hx = ix.getUint16(cx), cx += 2, Cx(Hx);
          case 201:
            return Hx = ix.getUint32(cx), cx += 4, Cx(Hx);
          case 202:
            if (Hx = ix.getFloat32(cx), jx.useFloat32 > 2) {
              let xx = JH[(127 & Kx[cx]) << 1 | Kx[cx + 1] >> 7];
              return cx += 4, (xx * Hx + (Hx > 0 ? .5 : -.5) | 0) / xx
            }
            return cx += 4, Hx;
          case 203:
            return Hx = ix.getFloat64(cx), cx += 8, Hx;
          case 204:
            return Kx[cx++];
          case 205:
            return Hx = ix.getUint16(cx), cx += 2, Hx;
          case 206:
            return Hx = ix.getUint32(cx), cx += 4, Hx;
          case 207:
            return "number" === jx.int64AsType ? (Hx = 4294967296 * ix.getUint32(cx), Hx += ix.getUint32(cx + 4)) : "string" === jx.int64AsType ? Hx = ix.getBigUint64(cx).toString() : "auto" === jx.int64AsType ? (Hx = ix.getBigUint64(cx), Hx <= BigInt(2) << BigInt(52) && (Hx = Number(Hx))) : Hx = ix.getBigUint64(cx), cx += 8, Hx;
          case 208:
            return ix.getInt8(cx++);
          case 209:
            return Hx = ix.getInt16(cx), cx += 2, Hx;
          case 210:
            return Hx = ix.getInt32(cx), cx += 4, Hx;
          case 211:
            return "number" === jx.int64AsType ? (Hx = 4294967296 * ix.getInt32(cx), Hx += ix.getUint32(cx + 4)) : "string" === jx.int64AsType ? Hx = ix.getBigInt64(cx).toString() : "auto" === jx.int64AsType ? (Hx = ix.getBigInt64(cx), Hx >= BigInt(-2) << BigInt(52) && Hx <= BigInt(2) << BigInt(52) && (Hx = Number(Hx))) : Hx = ix.getBigInt64(cx), cx += 8, Hx;
          case 212:
            if (Hx = Kx[cx++], 114 == Hx) return xH(63 & Kx[cx++]);
            {
              let xx = fx[Hx];
              if (xx) return xx.read ? (cx++, xx.read(Mx())) : xx.noBuffer ? (cx++, xx()) : xx(Kx.subarray(cx, ++cx));
              throw new Error("Unknown extension " + Hx)
            }
          case 213:
            return Hx = Kx[cx], 114 == Hx ? (cx++, xH(63 & Kx[cx++], Kx[cx++])) : Cx(2);
          case 214:
            return Cx(4);
          case 215:
            return Cx(8);
          case 216:
            return Cx(16);
          case 217:
            return Hx = Kx[cx++], Ax >= cx ? Sx.slice(cx - Nx, (cx += Hx) - Nx) : ex(Hx);
          case 218:
            return Hx = ix.getUint16(cx), Ax >= (cx += 2) ? Sx.slice(cx - Nx, (cx += Hx) - Nx) : px(Hx);
          case 219:
            return Hx = ix.getUint32(cx), Ax >= (cx += 4) ? Sx.slice(cx - Nx, (cx += Hx) - Nx) : Ex(Hx);
          case 220:
            return Hx = ix.getUint16(cx), cx += 2, qx(Hx);
          case 221:
            return Hx = ix.getUint32(cx), cx += 4, qx(Hx);
          case 222:
            return Hx = ix.getUint16(cx), cx += 2, Lx(Hx);
          case 223:
            return Hx = ix.getUint32(cx), cx += 4, Lx(Hx);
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
    const Qx = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function mx(xx, Hx) {
      function Ox() {
        if (Ox.count++ > ux) {
          let Ox = xx.read = new Function("r", "return function(){return " + (jx.freezeData ? "Object.freeze" : "") + "({" + xx.map((xx => "__proto__" === xx ? "__proto_:r()" : Qx.test(xx) ? xx + ":r()" : "[" + JSON.stringify(xx) + "]:r()")).join(",") + "})}")(Mx);
          return 0 === xx.highByte && (xx.read = sx(Hx, xx.read)), Ox()
        }
        let rx = {};
        for (let Hx = 0, Ox = xx.length; Hx < Ox; Hx++) {
          let Ox = xx[Hx];
          "__proto__" === Ox && (Ox = "__proto_"), rx[Ox] = Mx()
        }
        return jx.freezeData ? Object.freeze(rx) : rx
      }
      return Ox.count = 0, 0 === xx.highByte ? sx(Hx, Ox) : Ox
    }
    const sx = (xx, Hx) => function() {
      let Ox = Kx[cx++];
      if (0 === Ox) return Hx();
      let rx = xx < 32 ? -(xx + (Ox << 5)) : xx + (Ox << 5),
        hx = tx[rx] || nx()[rx];
      if (!hx) throw new Error("Record id is not defined for " + rx);
      return hx.read || (hx.read = mx(hx, xx)), hx.read()
    };

    function nx() {
      let xx = hH((() => (Kx = null, jx.getStructures())));
      return tx = jx._mergeStructures(xx, tx)
    }
    var lx = Ux,
      ex = Ux,
      px = Ux,
      Ex = Ux;
    let Rx = !1;

    function Ux(xx) {
      let Hx;
      if (xx < 16 && (Hx = Bx(xx))) return Hx;
      if (xx > 64 && rx) return rx.decode(Kx.subarray(cx, cx += xx));
      const Ox = cx + xx,
        hx = [];
      for (Hx = ""; cx < Ox;) {
        const xx = Kx[cx++];
        if (0 === (128 & xx)) hx.push(xx);
        else if (192 === (224 & xx)) {
          const Hx = 63 & Kx[cx++];
          hx.push((31 & xx) << 6 | Hx)
        } else if (224 === (240 & xx)) {
          const Hx = 63 & Kx[cx++],
            Ox = 63 & Kx[cx++];
          hx.push((31 & xx) << 12 | Hx << 6 | Ox)
        } else if (240 === (248 & xx)) {
          let Hx = (7 & xx) << 18 | (63 & Kx[cx++]) << 12 | (63 & Kx[cx++]) << 6 | 63 & Kx[cx++];
          Hx > 65535 && (Hx -= 65536, hx.push(Hx >>> 10 & 1023 | 55296), Hx = 56320 | 1023 & Hx), hx.push(Hx)
        } else hx.push(xx);
        hx.length >= 4096 && (Hx += Vx.apply(String, hx), hx.length = 0)
      }
      return hx.length > 0 && (Hx += Vx.apply(String, hx)), Hx
    }

    function qx(xx) {
      let Hx = new Array(xx);
      for (let Ox = 0; Ox < xx; Ox++) Hx[Ox] = Mx();
      return jx.freezeData ? Object.freeze(Hx) : Hx
    }

    function Lx(xx) {
      if (jx.mapsAsObjects) {
        let Hx = {};
        for (let Ox = 0; Ox < xx; Ox++) {
          let xx = yx();
          "__proto__" === xx && (xx = "__proto_"), Hx[xx] = Mx()
        }
        return Hx
      } {
        let Hx = new Map;
        for (let Ox = 0; Ox < xx; Ox++) Hx.set(Mx(), Mx());
        return Hx
      }
    }
    var Vx = String.fromCharCode;

    function wx(xx) {
      let Hx = cx,
        Ox = new Array(xx);
      for (let rx = 0; rx < xx; rx++) {
        const xx = Kx[cx++];
        if ((128 & xx) > 0) return void(cx = Hx);
        Ox[rx] = xx
      }
      return Vx.apply(String, Ox)
    }

    function Bx(xx) {
      if (xx < 4) {
        if (xx < 2) {
          if (0 === xx) return "";
          {
            let xx = Kx[cx++];
            return (128 & xx) > 1 ? void(cx -= 1) : Vx(xx)
          }
        } {
          let Hx = Kx[cx++],
            Ox = Kx[cx++];
          if ((128 & Hx) > 0 || (128 & Ox) > 0) return void(cx -= 2);
          if (xx < 3) return Vx(Hx, Ox);
          let rx = Kx[cx++];
          return (128 & rx) > 0 ? void(cx -= 3) : Vx(Hx, Ox, rx)
        }
      } {
        let Hx = Kx[cx++],
          Ox = Kx[cx++],
          rx = Kx[cx++],
          hx = Kx[cx++];
        if ((128 & Hx) > 0 || (128 & Ox) > 0 || (128 & rx) > 0 || (128 & hx) > 0) return void(cx -= 4);
        if (xx < 6) {
          if (4 === xx) return Vx(Hx, Ox, rx, hx);
          {
            let xx = Kx[cx++];
            return (128 & xx) > 0 ? void(cx -= 5) : Vx(Hx, Ox, rx, hx, xx)
          }
        }
        if (xx < 8) {
          let Jx = Kx[cx++],
            tx = Kx[cx++];
          if ((128 & Jx) > 0 || (128 & tx) > 0) return void(cx -= 6);
          if (xx < 7) return Vx(Hx, Ox, rx, hx, Jx, tx);
          let Sx = Kx[cx++];
          return (128 & Sx) > 0 ? void(cx -= 7) : Vx(Hx, Ox, rx, hx, Jx, tx, Sx)
        } {
          let Jx = Kx[cx++],
            tx = Kx[cx++],
            Sx = Kx[cx++],
            Dx = Kx[cx++];
          if ((128 & Jx) > 0 || (128 & tx) > 0 || (128 & Sx) > 0 || (128 & Dx) > 0) return void(cx -= 8);
          if (xx < 10) {
            if (8 === xx) return Vx(Hx, Ox, rx, hx, Jx, tx, Sx, Dx);
            {
              let xx = Kx[cx++];
              return (128 & xx) > 0 ? void(cx -= 9) : Vx(Hx, Ox, rx, hx, Jx, tx, Sx, Dx, xx)
            }
          }
          if (xx < 12) {
            let ox = Kx[cx++],
              ix = Kx[cx++];
            if ((128 & ox) > 0 || (128 & ix) > 0) return void(cx -= 10);
            if (xx < 11) return Vx(Hx, Ox, rx, hx, Jx, tx, Sx, Dx, ox, ix);
            let Xx = Kx[cx++];
            return (128 & Xx) > 0 ? void(cx -= 11) : Vx(Hx, Ox, rx, hx, Jx, tx, Sx, Dx, ox, ix, Xx)
          } {
            let ox = Kx[cx++],
              ix = Kx[cx++],
              Xx = Kx[cx++],
              Ix = Kx[cx++];
            if ((128 & ox) > 0 || (128 & ix) > 0 || (128 & Xx) > 0 || (128 & Ix) > 0) return void(cx -= 12);
            if (xx < 14) {
              if (12 === xx) return Vx(Hx, Ox, rx, hx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix);
              {
                let xx = Kx[cx++];
                return (128 & xx) > 0 ? void(cx -= 13) : Vx(Hx, Ox, rx, hx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, xx)
              }
            } {
              let jx = Kx[cx++],
                Nx = Kx[cx++];
              if ((128 & jx) > 0 || (128 & Nx) > 0) return void(cx -= 14);
              if (xx < 15) return Vx(Hx, Ox, rx, hx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx);
              let Ax = Kx[cx++];
              return (128 & Ax) > 0 ? void(cx -= 15) : Vx(Hx, Ox, rx, hx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax)
            }
          }
        }
      }
    }

    function Zx() {
      let xx, Hx = Kx[cx++];
      if (Hx < 192) xx = Hx - 160;
      else switch (Hx) {
        case 217:
          xx = Kx[cx++];
          break;
        case 218:
          xx = ix.getUint16(cx), cx += 2;
          break;
        case 219:
          xx = ix.getUint32(cx), cx += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Ux(xx)
    }

    function gx(xx) {
      return jx.copyBuffers ? Uint8Array.prototype.slice.call(Kx, cx, cx += xx) : Kx.subarray(cx, cx += xx)
    }

    function Cx(xx) {
      let Hx = Kx[cx++];
      if (fx[Hx]) {
        let Ox;
        return fx[Hx](Kx.subarray(cx, Ox = cx += xx), (xx => {
          cx = xx;
          try {
            return Mx()
          } finally {
            cx = Ox
          }
        }))
      }
      throw new Error("Unknown extension type " + Hx)
    }
    var kx = new Array(4096);

    function yx() {
      let xx = Kx[cx++];
      if (!(xx >= 160 && xx < 192)) return cx--, vx(Mx());
      if (xx -= 160, Ax >= cx) return Sx.slice(cx - Nx, (cx += xx) - Nx);
      if (!(0 == Ax && hx < 180)) return lx(xx);
      let Hx, Ox = 4095 & (xx << 5 ^ (xx > 1 ? ix.getUint16(cx) : xx > 0 ? Kx[cx] : 0)),
        rx = kx[Ox],
        Jx = cx,
        tx = cx + xx - 3,
        Dx = 0;
      if (rx && rx.bytes == xx) {
        for (; Jx < tx;) {
          if (Hx = ix.getUint32(Jx), Hx != rx[Dx++]) {
            Jx = 1879048192;
            break
          }
          Jx += 4
        }
        for (tx += 3; Jx < tx;)
          if (Hx = Kx[Jx++], Hx != rx[Dx++]) {
            Jx = 1879048192;
            break
          } if (Jx === tx) return cx = Jx, rx.string;
        tx -= 3, Jx = cx
      }
      for (rx = [], kx[Ox] = rx, rx.bytes = xx; Jx < tx;) Hx = ix.getUint32(Jx), rx.push(Hx), Jx += 4;
      for (tx += 3; Jx < tx;) Hx = Kx[Jx++], rx.push(Hx);
      let ox = xx < 16 ? Bx(xx) : wx(xx);
      return rx.string = null != ox ? ox : lx(xx)
    }

    function vx(xx) {
      if ("string" === typeof xx) return xx;
      if ("number" === typeof xx || "boolean" === typeof xx || "bigint" === typeof xx) return xx.toString();
      if (null == xx) return xx + "";
      if (jx.allowArraysInMapKeys && Array.isArray(xx) && xx.flat().every((xx => ["string", "number", "boolean", "bigint"].includes(typeof xx)))) return xx.flat().toString();
      throw new Error("Invalid property type for record: " + typeof xx)
    }
    const xH = (xx, Hx) => {
      let Ox = Mx().map(vx),
        rx = xx;
      void 0 !== Hx && (xx = xx < 32 ? -((Hx << 5) + xx) : (Hx << 5) + xx, Ox.highByte = Hx);
      let Kx = tx[xx];
      return Kx && (Kx.isShared || Fx) && ((tx.restoreStructures || (tx.restoreStructures = []))[xx] = Kx), tx[xx] = Ox, Ox.read = mx(Ox, rx), Ox.read()
    };
    fx[0] = () => {}, fx[0].noBuffer = !0, fx[66] = xx => {
      let Hx = xx.length,
        Ox = BigInt(128 & xx[0] ? xx[0] - 256 : xx[0]);
      for (let rx = 1; rx < Hx; rx++) Ox <<= BigInt(8), Ox += BigInt(xx[rx]);
      return Ox
    };
    let HH = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    fx[101] = () => {
      let xx = Mx();
      return (HH[xx[0]] || Error)(xx[1], {
        cause: xx[2]
      })
    }, fx[105] = xx => {
      if (!1 === jx.structuredClone) throw new Error("Structured clone extension is disabled");
      let Hx = ix.getUint32(cx - 4);
      ox || (ox = new Map);
      let Ox, rx = Kx[cx];
      Ox = rx >= 144 && rx < 160 || 220 == rx || 221 == rx ? [] : {};
      let hx = {
        target: Ox
      };
      ox.set(Hx, hx);
      let Jx = Mx();
      return hx.used ? Object.assign(Ox, Jx) : (hx.target = Jx, Jx)
    }, fx[112] = xx => {
      if (!1 === jx.structuredClone) throw new Error("Structured clone extension is disabled");
      let Hx = ix.getUint32(cx - 4),
        Ox = ox.get(Hx);
      return Ox.used = !0, Ox.target
    }, fx[115] = () => new Set(Mx());
    const OH = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((xx => xx + "Array"));
    let rH = "object" === typeof globalThis ? globalThis : window;
    fx[116] = xx => {
      let Hx = xx[0],
        Ox = OH[Hx];
      if (!Ox) {
        if (16 === Hx) {
          let Hx = new ArrayBuffer(xx.length - 1);
          return new Uint8Array(Hx).set(xx.subarray(1)), Hx
        }
        throw new Error("Could not find typed array for code " + Hx)
      }
      return new rH[Ox](Uint8Array.prototype.slice.call(xx, 1).buffer)
    }, fx[120] = () => {
      let xx = Mx();
      return new RegExp(xx[0], xx[1])
    };
    const KH = [];

    function hH(xx) {
      Yx && Yx();
      let Hx = hx,
        Ox = cx,
        rx = Ix,
        Jx = Nx,
        fx = Ax,
        Tx = Sx,
        ax = Xx,
        Px = ox,
        zx = Dx,
        Wx = new Uint8Array(Kx.slice(0, hx)),
        ux = tx,
        dx = tx.slice(0, tx.length),
        Gx = jx,
        bx = Fx,
        Mx = xx();
      return hx = Hx, cx = Ox, Ix = rx, Nx = Jx, Ax = fx, Sx = Tx, Xx = ax, ox = Px, Dx = zx, Kx = Wx, Fx = bx, (tx = ux).splice(0, tx.length, ...dx), jx = Gx, ix = new DataView(Kx.buffer, Kx.byteOffset, Kx.byteLength), Mx
    }

    function cH() {
      Kx = null, ox = null, tx = null
    }
    fx[98] = xx => {
      let Hx = (xx[0] << 24) + (xx[1] << 16) + (xx[2] << 8) + xx[3],
        Ox = cx;
      return cx += Hx - xx.length, Dx = KH, (Dx = [Zx(), Zx()]).position0 = 0, Dx.position1 = 0, Dx.postBundlePosition = cx, cx = Ox, Mx()
    }, fx[255] = xx => 4 == xx.length ? new Date(1e3 * (16777216 * xx[0] + (xx[1] << 16) + (xx[2] << 8) + xx[3])) : 8 == xx.length ? new Date(((xx[0] << 22) + (xx[1] << 14) + (xx[2] << 6) + (xx[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & xx[3]) + 16777216 * xx[4] + (xx[5] << 16) + (xx[6] << 8) + xx[7])) : 12 == xx.length ? new Date(((xx[0] << 24) + (xx[1] << 16) + (xx[2] << 8) + xx[3]) / 1e6 + 1e3 * ((128 & xx[4] ? -281474976710656 : 0) + 1099511627776 * xx[6] + 4294967296 * xx[7] + 16777216 * xx[8] + (xx[9] << 16) + (xx[10] << 8) + xx[11])) : new Date("invalid");
    const JH = new Array(147);
    for (let KO = 0; KO < 256; KO++) JH[KO] = +("1e" + Math.floor(45.15 - .30103 * KO));
    const tH = dx;
    var SH = new dx({
      useRecords: !1
    });
    const DH = SH.unpack,
      oH = SH.unpackMultiple,
      iH = SH.unpack,
      XH = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let IH, jH, NH, AH = new Float32Array(1),
      fH = new Uint8Array(AH.buffer, 0, 4);

    function TH(xx) {
      AH[0] = xx;
      let Hx = JH[(127 & fH[3]) << 1 | fH[2] >> 7];
      return (Hx * xx + (xx > 0 ? .5 : -.5) | 0) / Hx
    }
    try {
      IH = new TextEncoder
    } catch (rO) {}
    const aH = "undefined" !== typeof Buffer,
      PH = aH ? function(xx) {
        return Buffer.allocUnsafeSlow(xx)
      } : Uint8Array,
      zH = aH ? Buffer : Uint8Array,
      WH = aH ? 4294967296 : 2144337920;
    let YH, FH, uH, dH, GH, bH = 0,
      MH = null;
    const QH = /[\u0080-\uFFFF]/,
      mH = Symbol("record-id");
    class sH extends dx {
      constructor(xx) {
        let Hx, Ox, rx, Kx;
        super(xx), this.offset = 0;
        let hx = zH.prototype.utf8Write ? function(xx, Hx) {
            return YH.utf8Write(xx, Hx, YH.byteLength - Hx)
          } : !(!IH || !IH.encodeInto) && function(xx, Hx) {
            return IH.encodeInto(xx, YH.subarray(Hx)).written
          },
          cx = this;
        xx || (xx = {});
        let Jx = xx && xx.sequential,
          tx = xx.structures || xx.saveStructures,
          Sx = xx.maxSharedStructures;
        if (null == Sx && (Sx = tx ? 32 : 0), Sx > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        xx.structuredClone && void 0 == xx.moreTypes && (this.moreTypes = !0);
        let Dx = xx.maxOwnStructures;
        null == Dx && (Dx = tx ? 32 : 64), this.structures || 0 == xx.useRecords || (this.structures = []);
        let ox = Sx > 32 || Dx + Sx > 64,
          ix = Sx + 64,
          Xx = Sx + Dx + 64;
        if (Xx > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Ix = [],
          jx = 0,
          Nx = 0;
        this.pack = this.encode = function(xx, hx) {
          if (YH || (YH = new PH(8192), uH = YH.dataView || (YH.dataView = new DataView(YH.buffer, 0, 8192)), bH = 0), dH = YH.length - 10, dH - bH < 2048 ? (YH = new PH(YH.length), uH = YH.dataView || (YH.dataView = new DataView(YH.buffer, 0, YH.length)), dH = YH.length - 10, bH = 0) : bH = bH + 7 & 2147483640, Hx = bH, hx & yH && (bH += 255 & hx), Kx = cx.structuredClone ? new Map : null, cx.bundleStrings && "string" !== typeof xx ? (MH = [], MH.size = 1 / 0) : MH = null, rx = cx.structures, rx) {
            rx.uninitialized && (rx = cx._mergeStructures(cx.getStructures()));
            let xx = rx.sharedLength || 0;
            if (xx > Sx) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + rx.sharedLength);
            if (!rx.transitions) {
              rx.transitions = Object.create(null);
              for (let Hx = 0; Hx < xx; Hx++) {
                let xx = rx[Hx];
                if (!xx) continue;
                let Ox, Kx = rx.transitions;
                for (let Hx = 0, rx = xx.length; Hx < rx; Hx++) {
                  let rx = xx[Hx];
                  Ox = Kx[rx], Ox || (Ox = Kx[rx] = Object.create(null)), Kx = Ox
                }
                Kx[mH] = Hx + 64
              }
              this.lastNamedStructuresLength = xx
            }
            Jx || (rx.nextId = xx + 64)
          }
          let tx;
          Ox && (Ox = !1);
          try {
            cx.randomAccessStructure && xx && xx.constructor && xx.constructor === Object ? dx(xx) : Tx(xx);
            let Ox = MH;
            if (MH && pH(Hx, Tx, 0), Kx && Kx.idsToInsert) {
              let xx = Kx.idsToInsert.sort(((xx, Hx) => xx.offset > Hx.offset ? 1 : -1)),
                rx = xx.length,
                hx = -1;
              for (; Ox && rx > 0;) {
                let Kx = xx[--rx].offset + Hx;
                Kx < Ox.stringsPosition + Hx && -1 === hx && (hx = 0), Kx > Ox.position + Hx ? hx >= 0 && (hx += 6) : (hx >= 0 && (uH.setUint32(Ox.position + Hx, uH.getUint32(Ox.position + Hx) + hx), hx = -1), Ox = Ox.previous, rx++)
              }
              hx >= 0 && Ox && uH.setUint32(Ox.position + Hx, uH.getUint32(Ox.position + Hx) + hx), bH += 6 * xx.length, bH > dH && Yx(bH), cx.offset = bH;
              let Jx = function(xx, Hx) {
                let Ox, rx = 6 * Hx.length,
                  Kx = xx.length - rx;
                for (; Ox = Hx.pop();) {
                  let Hx = Ox.offset,
                    hx = Ox.id;
                  xx.copyWithin(Hx + rx, Hx, Kx), rx -= 6;
                  let cx = Hx + rx;
                  xx[cx++] = 214, xx[cx++] = 105, xx[cx++] = hx >> 24, xx[cx++] = hx >> 16 & 255, xx[cx++] = hx >> 8 & 255, xx[cx++] = 255 & hx, Kx = Hx
                }
                return xx
              }(YH.subarray(Hx, bH), xx);
              return Kx = null, Jx
            }
            return cx.offset = bH, hx & CH ? (YH.start = Hx, YH.end = bH, YH) : YH.subarray(Hx, bH)
          } catch (rO) {
            throw tx = rO, rO
          } finally {
            if (rx && (Ax(), Ox && cx.saveStructures)) {
              let Ox = rx.sharedLength || 0,
                Kx = YH.subarray(Hx, bH),
                Jx = RH(rx, cx);
              if (!tx) return !1 === cx.saveStructures(Jx, Jx.isCompatible) ? cx.pack(xx, hx) : (cx.lastNamedStructuresLength = Ox, YH.length > 1073741824 && (YH = null), Kx)
            }
            YH.length > 1073741824 && (YH = null), hx & kH && (bH = Hx)
          }
        };
        const Ax = () => {
            Nx < 10 && Nx++;
            let xx = rx.sharedLength || 0;
            if (rx.length > xx && !Jx && (rx.length = xx), jx > 1e4) rx.transitions = null, Nx = 0, jx = 0, Ix.length > 0 && (Ix = []);
            else if (Ix.length > 0 && !Jx) {
              for (let xx = 0, Hx = Ix.length; xx < Hx; xx++) Ix[xx][mH] = 0;
              Ix = []
            }
          },
          fx = xx => {
            var Hx = xx.length;
            Hx < 16 ? YH[bH++] = 144 | Hx : Hx < 65536 ? (YH[bH++] = 220, YH[bH++] = Hx >> 8, YH[bH++] = 255 & Hx) : (YH[bH++] = 221, uH.setUint32(bH, Hx), bH += 4);
            for (let Ox = 0; Ox < Hx; Ox++) Tx(xx[Ox])
          },
          Tx = xx => {
            bH > dH && (YH = Yx(bH));
            var Ox, rx = typeof xx;
            if ("string" === rx) {
              let rx, Kx = xx.length;
              if (MH && Kx >= 4 && Kx < 4096) {
                if ((MH.size += Kx) > 21760) {
                  let xx, Ox, rx = (MH[0] ? 3 * MH[0].length + MH[1].length : 0) + 10;
                  bH + rx > dH && (YH = Yx(bH + rx)), MH.position ? (Ox = MH, YH[bH] = 200, bH += 3, YH[bH++] = 98, xx = bH - Hx, bH += 4, pH(Hx, Tx, 0), uH.setUint16(xx + Hx - 3, bH - Hx - xx)) : (YH[bH++] = 214, YH[bH++] = 98, xx = bH - Hx, bH += 4), MH = ["", ""], MH.previous = Ox, MH.size = 0, MH.position = xx
                }
                let Ox = QH.test(xx);
                return MH[Ox ? 0 : 1] += xx, YH[bH++] = 193, void Tx(Ox ? -Kx : Kx)
              }
              rx = Kx < 32 ? 1 : Kx < 256 ? 2 : Kx < 65536 ? 3 : 5;
              let cx = 3 * Kx;
              if (bH + cx > dH && (YH = Yx(bH + cx)), Kx < 64 || !hx) {
                let Hx, hx, cx, Jx = bH + rx;
                for (Hx = 0; Hx < Kx; Hx++) hx = xx.charCodeAt(Hx), hx < 128 ? YH[Jx++] = hx : hx < 2048 ? (YH[Jx++] = hx >> 6 | 192, YH[Jx++] = 63 & hx | 128) : 55296 === (64512 & hx) && 56320 === (64512 & (cx = xx.charCodeAt(Hx + 1))) ? (hx = 65536 + ((1023 & hx) << 10) + (1023 & cx), Hx++, YH[Jx++] = hx >> 18 | 240, YH[Jx++] = hx >> 12 & 63 | 128, YH[Jx++] = hx >> 6 & 63 | 128, YH[Jx++] = 63 & hx | 128) : (YH[Jx++] = hx >> 12 | 224, YH[Jx++] = hx >> 6 & 63 | 128, YH[Jx++] = 63 & hx | 128);
                Ox = Jx - bH - rx
              } else Ox = hx(xx, bH + rx);
              Ox < 32 ? YH[bH++] = 160 | Ox : Ox < 256 ? (rx < 2 && YH.copyWithin(bH + 2, bH + 1, bH + 1 + Ox), YH[bH++] = 217, YH[bH++] = Ox) : Ox < 65536 ? (rx < 3 && YH.copyWithin(bH + 3, bH + 2, bH + 2 + Ox), YH[bH++] = 218, YH[bH++] = Ox >> 8, YH[bH++] = 255 & Ox) : (rx < 5 && YH.copyWithin(bH + 5, bH + 3, bH + 3 + Ox), YH[bH++] = 219, uH.setUint32(bH, Ox), bH += 4), bH += Ox
            } else if ("number" === rx)
              if (xx >>> 0 === xx) xx < 32 || xx < 128 && !1 === this.useRecords || xx < 64 && !this.randomAccessStructure ? YH[bH++] = xx : xx < 256 ? (YH[bH++] = 204, YH[bH++] = xx) : xx < 65536 ? (YH[bH++] = 205, YH[bH++] = xx >> 8, YH[bH++] = 255 & xx) : (YH[bH++] = 206, uH.setUint32(bH, xx), bH += 4);
              else if ((xx | 0) === xx) xx >= -32 ? YH[bH++] = 256 + xx : xx >= -128 ? (YH[bH++] = 208, YH[bH++] = xx + 256) : xx >= -32768 ? (YH[bH++] = 209, uH.setInt16(bH, xx), bH += 2) : (YH[bH++] = 210, uH.setInt32(bH, xx), bH += 4);
            else {
              let Hx;
              if ((Hx = this.useFloat32) > 0 && xx < 4294967296 && xx >= -2147483648) {
                let Ox;
                if (YH[bH++] = 202, uH.setFloat32(bH, xx), Hx < 4 || ((Ox = xx * JH[(127 & YH[bH]) << 1 | YH[bH + 1] >> 7]) | 0) === Ox) return void(bH += 4);
                bH--
              }
              YH[bH++] = 203, uH.setFloat64(bH, xx), bH += 8
            } else if ("object" === rx || "function" === rx)
              if (xx) {
                if (Kx) {
                  let Ox = Kx.get(xx);
                  if (Ox) {
                    if (!Ox.id) {
                      let xx = Kx.idsToInsert || (Kx.idsToInsert = []);
                      Ox.id = xx.push(Ox)
                    }
                    return YH[bH++] = 214, YH[bH++] = 112, uH.setUint32(bH, Ox.id), void(bH += 4)
                  }
                  Kx.set(xx, {
                    offset: bH - Hx
                  })
                }
                let hx = xx.constructor;
                if (hx === Object) Wx(xx);
                else if (hx === Array) fx(xx);
                else if (hx === Map)
                  if (this.mapAsEmptyObject) YH[bH++] = 128;
                  else {
                    (Ox = xx.size) < 16 ? YH[bH++] = 128 | Ox : Ox < 65536 ? (YH[bH++] = 222, YH[bH++] = Ox >> 8, YH[bH++] = 255 & Ox) : (YH[bH++] = 223, uH.setUint32(bH, Ox), bH += 4);
                    for (let [Hx, Ox] of xx) Tx(Hx), Tx(Ox)
                  }
                else {
                  for (let Hx = 0, Ox = jH.length; Hx < Ox; Hx++) {
                    if (xx instanceof NH[Hx]) {
                      let Ox = jH[Hx];
                      if (Ox.write) {
                        Ox.type && (YH[bH++] = 212, YH[bH++] = Ox.type, YH[bH++] = 0);
                        let Hx = Ox.write.call(this, xx);
                        return void(Hx === xx ? Array.isArray(xx) ? fx(xx) : Wx(xx) : Tx(Hx))
                      }
                      let rx, Kx = YH,
                        hx = uH,
                        cx = bH;
                      YH = null;
                      try {
                        rx = Ox.pack.call(this, xx, (xx => (YH = Kx, Kx = null, bH += xx, bH > dH && Yx(bH), {
                          target: YH,
                          targetView: uH,
                          position: bH - xx
                        })), Tx)
                      } finally {
                        Kx && (YH = Kx, uH = hx, bH = cx, dH = YH.length - 10)
                      }
                      return void(rx && (rx.length + bH > dH && Yx(rx.length + bH), bH = eH(rx, YH, bH, Ox.type)))
                    }
                  }
                  if (Array.isArray(xx)) fx(xx);
                  else {
                    if (xx.toJSON) {
                      const Hx = xx.toJSON();
                      if (Hx !== xx) return Tx(Hx)
                    }
                    if ("function" === rx) return Tx(this.writeFunction && this.writeFunction(xx));
                    Wx(xx)
                  }
                }
              } else YH[bH++] = 192;
            else if ("boolean" === rx) YH[bH++] = xx ? 195 : 194;
            else if ("bigint" === rx) {
              if (xx < BigInt(1) << BigInt(63) && xx >= -(BigInt(1) << BigInt(63))) YH[bH++] = 211, uH.setBigInt64(bH, xx);
              else if (xx < BigInt(1) << BigInt(64) && xx > 0) YH[bH++] = 207, uH.setBigUint64(bH, xx);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Tx(xx.toString());
                  if (this.useBigIntExtension && xx < BigInt(2) ** BigInt(1023) && xx > -(BigInt(2) ** BigInt(1023))) {
                    YH[bH++] = 199, bH++, YH[bH++] = 66;
                    let Hx, Ox = [];
                    do {
                      let rx = xx & BigInt(255);
                      Hx = (rx & BigInt(128)) === (xx < BigInt(0) ? BigInt(128) : BigInt(0)), Ox.push(rx), xx >>= BigInt(8)
                    } while (xx !== BigInt(0) && xx !== BigInt(-1) || !Hx);
                    YH[bH - 2] = Ox.length;
                    for (let xx = Ox.length; xx > 0;) YH[bH++] = Number(Ox[--xx]);
                    return
                  }
                  throw new RangeError(xx + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                YH[bH++] = 203, uH.setFloat64(bH, Number(xx))
              }
              bH += 8
            } else {
              if ("undefined" !== rx) throw new Error("Unknown type: " + rx);
              this.encodeUndefinedAsNil ? YH[bH++] = 192 : (YH[bH++] = 212, YH[bH++] = 0, YH[bH++] = 0)
            }
          },
          ax = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? xx => {
            let Hx;
            if (this.skipValues) {
              Hx = [];
              for (let Ox in xx) "function" === typeof xx.hasOwnProperty && !xx.hasOwnProperty(Ox) || this.skipValues.includes(xx[Ox]) || Hx.push(Ox)
            } else Hx = Object.keys(xx);
            let Ox, rx = Hx.length;
            if (rx < 16 ? YH[bH++] = 128 | rx : rx < 65536 ? (YH[bH++] = 222, YH[bH++] = rx >> 8, YH[bH++] = 255 & rx) : (YH[bH++] = 223, uH.setUint32(bH, rx), bH += 4), this.coercibleKeyAsNumber)
              for (let Kx = 0; Kx < rx; Kx++) {
                Ox = Hx[Kx];
                let rx = Number(Ox);
                Tx(isNaN(rx) ? Ox : rx), Tx(xx[Ox])
              } else
                for (let Kx = 0; Kx < rx; Kx++) Tx(Ox = Hx[Kx]), Tx(xx[Ox])
          } : xx => {
            YH[bH++] = 222;
            let Ox = bH - Hx;
            bH += 2;
            let rx = 0;
            for (let Hx in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(Hx)) && (Tx(Hx), Tx(xx[Hx]), rx++);
            if (rx > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            YH[Ox++ + Hx] = rx >> 8, YH[Ox + Hx] = 255 & rx
          },
          Px = !1 === this.useRecords ? ax : xx.progressiveRecords && !ox ? xx => {
            let Ox, Kx, hx = rx.transitions || (rx.transitions = Object.create(null)),
              cx = bH++ - Hx;
            for (let Jx in xx)
              if ("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(Jx)) {
                if (Ox = hx[Jx], Ox) hx = Ox;
                else {
                  let tx = Object.keys(xx),
                    Sx = hx;
                  hx = rx.transitions;
                  let Dx = 0;
                  for (let xx = 0, Hx = tx.length; xx < Hx; xx++) {
                    let Hx = tx[xx];
                    Ox = hx[Hx], Ox || (Ox = hx[Hx] = Object.create(null), Dx++), hx = Ox
                  }
                  cx + Hx + 1 == bH ? (bH--, Fx(hx, tx, Dx)) : ux(hx, tx, cx, Dx), Kx = !0, hx = Sx[Jx]
                }
                Tx(xx[Jx])
              } if (!Kx) {
              let Ox = hx[mH];
              Ox ? YH[cx + Hx] = Ox : ux(hx, Object.keys(xx), cx, 0)
            }
          } : xx => {
            let Hx, Ox = rx.transitions || (rx.transitions = Object.create(null)),
              Kx = 0;
            for (let rx in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(rx)) && (Hx = Ox[rx], Hx || (Hx = Ox[rx] = Object.create(null), Kx++), Ox = Hx);
            let hx = Ox[mH];
            hx ? hx >= 96 && ox ? (YH[bH++] = 96 + (31 & (hx -= 96)), YH[bH++] = hx >> 5) : YH[bH++] = hx : Fx(Ox, Ox.__keys__ || Object.keys(xx), Kx);
            for (let rx in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(rx)) && Tx(xx[rx])
          },
          zx = "function" == typeof this.useRecords && this.useRecords,
          Wx = zx ? xx => {
            zx(xx) ? Px(xx) : ax(xx)
          } : Px,
          Yx = xx => {
            let Ox;
            if (xx > 16777216) {
              if (xx - Hx > WH) throw new Error("Packed buffer would be larger than maximum buffer size");
              Ox = Math.min(WH, 4096 * Math.round(Math.max((xx - Hx) * (xx > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Ox = 1 + (Math.max(xx - Hx << 2, YH.length - 1) >> 12) << 12;
            let rx = new PH(Ox);
            return uH = rx.dataView || (rx.dataView = new DataView(rx.buffer, 0, Ox)), xx = Math.min(xx, YH.length), YH.copy ? YH.copy(rx, 0, Hx, xx) : rx.set(YH.slice(Hx, xx)), bH -= Hx, Hx = 0, dH = rx.length - 10, YH = rx
          },
          Fx = (xx, Hx, Kx) => {
            let hx = rx.nextId;
            hx || (hx = 64), hx < ix && this.shouldShareStructure && !this.shouldShareStructure(Hx) ? (hx = rx.nextOwnId, hx < Xx || (hx = ix), rx.nextOwnId = hx + 1) : (hx >= Xx && (hx = ix), rx.nextId = hx + 1);
            let cx = Hx.highByte = hx >= 96 && ox ? hx - 96 >> 5 : -1;
            xx[mH] = hx, xx.__keys__ = Hx, rx[hx - 64] = Hx, hx < ix ? (Hx.isShared = !0, rx.sharedLength = hx - 63, Ox = !0, cx >= 0 ? (YH[bH++] = 96 + (31 & hx), YH[bH++] = cx) : YH[bH++] = hx) : (cx >= 0 ? (YH[bH++] = 213, YH[bH++] = 114, YH[bH++] = 96 + (31 & hx), YH[bH++] = cx) : (YH[bH++] = 212, YH[bH++] = 114, YH[bH++] = hx), Kx && (jx += Nx * Kx), Ix.length >= Dx && (Ix.shift()[mH] = 0), Ix.push(xx), Tx(Hx))
          },
          ux = (xx, Ox, rx, Kx) => {
            let hx = YH,
              cx = bH,
              Jx = dH,
              tx = Hx;
            YH = FH, bH = 0, Hx = 0, YH || (FH = YH = new PH(8192)), dH = YH.length - 10, Fx(xx, Ox, Kx), FH = YH;
            let Sx = bH;
            if (YH = hx, bH = cx, dH = Jx, Hx = tx, Sx > 1) {
              let xx = bH + Sx - 1;
              xx > dH && Yx(xx);
              let Ox = rx + Hx;
              YH.copyWithin(Ox + Sx, Ox + 1, bH), YH.set(FH.slice(0, Sx), Ox), bH = xx
            } else YH[rx + Hx] = FH[0]
          },
          dx = xx => {
            let Kx = GH(xx, YH, Hx, bH, rx, Yx, ((xx, Hx, rx) => {
              if (rx) return Ox = !0;
              bH = Hx;
              let Kx = YH;
              return Tx(xx), Ax(), Kx !== YH ? {
                position: bH,
                targetView: uH,
                target: YH
              } : bH
            }), this);
            if (0 === Kx) return Wx(xx);
            bH = Kx
          }
      }
      useBuffer(xx) {
        YH = xx, uH = YH.dataView || (YH.dataView = new DataView(YH.buffer, YH.byteOffset, YH.byteLength)), bH = 0
      }
      set position(xx) {
        bH = xx
      }
      get position() {
        return bH
      }
      set buffer(xx) {
        YH = xx
      }
      get buffer() {
        return YH
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function nH(xx, Hx, Ox, rx) {
      let Kx = xx.byteLength;
      if (Kx + 1 < 256) {
        var {
          target: hx,
          position: cx
        } = Ox(4 + Kx);
        hx[cx++] = 199, hx[cx++] = Kx + 1
      } else if (Kx + 1 < 65536) {
        var {
          target: hx,
          position: cx
        } = Ox(5 + Kx);
        hx[cx++] = 200, hx[cx++] = Kx + 1 >> 8, hx[cx++] = Kx + 1 & 255
      } else {
        var {
          target: hx,
          position: cx,
          targetView: Jx
        } = Ox(7 + Kx);
        hx[cx++] = 201, Jx.setUint32(cx, Kx + 1), cx += 4
      }
      hx[cx++] = 116, hx[cx++] = Hx, xx.buffer || (xx = new Uint8Array(xx)), hx.set(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength), cx)
    }

    function lH(xx, Hx) {
      let Ox = xx.byteLength;
      var rx, Kx;
      if (Ox < 256) {
        var {
          target: rx,
          position: Kx
        } = Hx(Ox + 2);
        rx[Kx++] = 196, rx[Kx++] = Ox
      } else if (Ox < 65536) {
        var {
          target: rx,
          position: Kx
        } = Hx(Ox + 3);
        rx[Kx++] = 197, rx[Kx++] = Ox >> 8, rx[Kx++] = 255 & Ox
      } else {
        var {
          target: rx,
          position: Kx,
          targetView: hx
        } = Hx(Ox + 5);
        rx[Kx++] = 198, hx.setUint32(Kx, Ox), Kx += 4
      }
      rx.set(xx, Kx)
    }

    function eH(xx, Hx, Ox, rx) {
      let Kx = xx.length;
      switch (Kx) {
        case 1:
          Hx[Ox++] = 212;
          break;
        case 2:
          Hx[Ox++] = 213;
          break;
        case 4:
          Hx[Ox++] = 214;
          break;
        case 8:
          Hx[Ox++] = 215;
          break;
        case 16:
          Hx[Ox++] = 216;
          break;
        default:
          Kx < 256 ? (Hx[Ox++] = 199, Hx[Ox++] = Kx) : Kx < 65536 ? (Hx[Ox++] = 200, Hx[Ox++] = Kx >> 8, Hx[Ox++] = 255 & Kx) : (Hx[Ox++] = 201, Hx[Ox++] = Kx >> 24, Hx[Ox++] = Kx >> 16 & 255, Hx[Ox++] = Kx >> 8 & 255, Hx[Ox++] = 255 & Kx)
      }
      return Hx[Ox++] = rx, Hx.set(xx, Ox), Ox += Kx
    }

    function pH(xx, Hx, Ox) {
      if (MH.length > 0) {
        uH.setUint32(MH.position + xx, bH + Ox - MH.position - xx), MH.stringsPosition = bH - xx;
        let rx = MH;
        MH = null, Hx(rx[0]), Hx(rx[1])
      }
    }

    function EH(xx) {
      if (xx.Class) {
        if (!xx.pack && !xx.write) throw new Error("Extension has no pack or write function");
        if (xx.pack && !xx.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        NH.unshift(xx.Class), jH.unshift(xx)
      }! function(xx) {
        xx.unpack ? fx[xx.type] = xx.unpack : fx[xx.type] = xx
      }(xx)
    }

    function RH(xx, Hx) {
      return xx.isCompatible = xx => {
        let Ox = !xx || (Hx.lastNamedStructuresLength || 0) === xx.length;
        return Ox || Hx._mergeStructures(xx), Ox
      }, xx
    }
    NH = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, ax], jH = [{
      pack(xx, Hx, Ox) {
        let rx = xx.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === xx.getMilliseconds()) && rx >= 0 && rx < 4294967296) {
          let {
            target: xx,
            targetView: Ox,
            position: Kx
          } = Hx(6);
          xx[Kx++] = 214, xx[Kx++] = 255, Ox.setUint32(Kx, rx)
        } else if (rx > 0 && rx < 4294967296) {
          let {
            target: Ox,
            targetView: Kx,
            position: hx
          } = Hx(10);
          Ox[hx++] = 215, Ox[hx++] = 255, Kx.setUint32(hx, 4e6 * xx.getMilliseconds() + (rx / 1e3 / 4294967296 | 0)), Kx.setUint32(hx + 4, rx)
        } else if (isNaN(rx)) {
          if (this.onInvalidDate) return Hx(0), Ox(this.onInvalidDate());
          let {
            target: xx,
            targetView: rx,
            position: Kx
          } = Hx(3);
          xx[Kx++] = 212, xx[Kx++] = 255, xx[Kx++] = 255
        } else {
          let {
            target: Ox,
            targetView: Kx,
            position: hx
          } = Hx(15);
          Ox[hx++] = 199, Ox[hx++] = 12, Ox[hx++] = 255, Kx.setUint32(hx, 1e6 * xx.getMilliseconds()), Kx.setBigInt64(hx + 4, BigInt(Math.floor(rx)))
        }
      }
    }, {
      pack(xx, Hx, Ox) {
        if (this.setAsEmptyObject) return Hx(0), Ox({});
        let rx = Array.from(xx),
          {
            target: Kx,
            position: hx
          } = Hx(this.moreTypes ? 3 : 0);
        this.moreTypes && (Kx[hx++] = 212, Kx[hx++] = 115, Kx[hx++] = 0), Ox(rx)
      }
    }, {
      pack(xx, Hx, Ox) {
        let {
          target: rx,
          position: Kx
        } = Hx(this.moreTypes ? 3 : 0);
        this.moreTypes && (rx[Kx++] = 212, rx[Kx++] = 101, rx[Kx++] = 0), Ox([xx.name, xx.message, xx.cause])
      }
    }, {
      pack(xx, Hx, Ox) {
        let {
          target: rx,
          position: Kx
        } = Hx(this.moreTypes ? 3 : 0);
        this.moreTypes && (rx[Kx++] = 212, rx[Kx++] = 120, rx[Kx++] = 0), Ox([xx.source, xx.flags])
      }
    }, {
      pack(xx, Hx) {
        this.moreTypes ? nH(xx, 16, Hx) : lH(aH ? Buffer.from(xx) : new Uint8Array(xx), Hx)
      }
    }, {
      pack(xx, Hx) {
        let Ox = xx.constructor;
        Ox !== zH && this.moreTypes ? nH(xx, OH.indexOf(Ox.name), Hx) : lH(xx, Hx)
      }
    }, {
      pack(xx, Hx) {
        let {
          target: Ox,
          position: rx
        } = Hx(1);
        Ox[rx] = 193
      }
    }];
    let UH = new sH({
      useRecords: !1
    });
    const qH = UH.pack,
      LH = UH.pack,
      VH = sH,
      {
        NEVER: wH,
        ALWAYS: BH,
        DECIMAL_ROUND: ZH,
        DECIMAL_FIT: gH
      } = XH,
      CH = 512,
      kH = 1024,
      yH = 2048;
    const vH = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!xx || "object" !== typeof xx) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Ox = new dx(Hx);
        let rx;
        const Kx = xx => {
          let Hx;
          rx && (xx = Buffer.concat([rx, xx]), rx = void 0);
          try {
            Hx = Ox.unpackMultiple(xx)
          } catch (Kx) {
            if (!Kx.incomplete) throw Kx;
            rx = xx.slice(Kx.lastPosition), Hx = Kx.values
          }
          return Hx
        };
        return "function" === typeof xx[Symbol.iterator] ? function*() {
          for (const Hx of xx) yield* Kx(Hx)
        }() : "function" === typeof xx[Symbol.asyncIterator] ? async function*() {
          for await (const Hx of xx) yield* Kx(Hx)
        }(): void 0
      },
      xO = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (xx && "object" === typeof xx) {
          if ("function" === typeof xx[Symbol.iterator]) return function*(xx, Hx) {
            const Ox = new sH(Hx);
            for (const rx of xx) yield Ox.pack(rx)
          }(xx, Hx);
          if ("function" === typeof xx.then || "function" === typeof xx[Symbol.asyncIterator]) return async function*(xx, Hx) {
            const Ox = new sH(Hx);
            for await (const rx of xx) yield Ox.pack(rx)
          }(xx, Hx);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      HO = !1,
      OO = !0
  },
  10684: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      $changes: () => jx,
      $childType: () => Nx,
      $decoder: () => Dx,
      $deleteByIndex: () => Xx,
      $encoder: () => Sx,
      $filter: () => ox,
      $getByIndex: () => ix,
      $numFields: () => ux,
      $refId: () => Jx,
      $track: () => tx,
      $values: () => Px,
      ArraySchema: () => Or,
      Callbacks: () => OK,
      ChangeTree: () => bO,
      CollectionSchema: () => hr,
      Decoder: () => Zr,
      Encoder: () => Lr,
      FieldBuilder: () => tr,
      MapSchema: () => Kr,
      Metadata: () => ZH,
      OPERATION: () => Kx,
      Reflection: () => yr,
      ReflectionField: () => Cr,
      ReflectionType: () => kr,
      Root: () => Mr,
      Schema: () => Gr,
      SetSchema: () => cr,
      StateCallbackStrategy: () => HK,
      StateView: () => lr,
      StreamSchema: () => Jr,
      TypeContext: () => RH,
      createPool: () => KK,
      decode: () => TH,
      decodeKeyValueOperation: () => CO,
      decodeSchemaOperation: () => gO,
      defineCustomTypes: () => WH,
      defineTypes: () => Fr,
      deprecated: () => Wr,
      dumpChanges: () => dr,
      encode: () => HH,
      encodeArray: () => pO,
      encodeIndexedEntry: () => lO,
      encodeKeyValueOperation: () => eO,
      encodeMapEntry: () => nO,
      encodeSchemaOperation: () => sO,
      EI: () => jr,
      fullStateOnly: () => Tr,
      getDecoderStateCallbacks: () => vr,
      getEncodeDescriptor: () => xO,
      getRawChangesCallback: () => xK,
      isBuilder: () => Sr,
      patchOnly: () => fr,
      registerType: () => zH,
      schema: () => ur,
      t: () => Xr,
      type: () => ar,
      unreliable: () => Ar,
      view: () => Nr
    });
    const rx = 255;
    var Kx;

    function hx(xx) {
      Object.defineProperty(xx, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(xx) {
      xx[xx.ADD = 128] = "ADD", xx[xx.REPLACE = 0] = "REPLACE", xx[xx.DELETE = 64] = "DELETE", xx[xx.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", xx[xx.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", xx[xx.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", xx[xx.CLEAR = 10] = "CLEAR", xx[xx.REVERSE = 15] = "REVERSE", xx[xx.MOVE = 32] = "MOVE", xx[xx.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", xx[xx.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Kx || (Kx = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const cx = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const xx = "colyseus.symbolRegistry",
        Hx = cx[xx] || (cx[xx] = Object.create(null));
      Symbol.for = function(xx) {
        return Hx[xx] || (Hx[xx] = Symbol(xx))
      }, Symbol.keyFor = function(xx) {
        for (const Ox in Hx)
          if (Hx[Ox] === xx) return Ox
      }
    }
    const Jx = Symbol.for("$refId"),
      tx = "~track",
      Sx = "~encoder",
      Dx = "~decoder",
      ox = "~filter",
      ix = "~getByIndex",
      Xx = "~deleteByIndex",
      Ix = "~resyncPrune",
      jx = Symbol.for("$changes"),
      Nx = Symbol.for("$childType"),
      Ax = Symbol.for("$proxyTarget"),
      fx = "~onEncodeEnd",
      Tx = "~reset",
      ax = "~onDecodeEnd",
      Px = Symbol.for("$values"),
      zx = "~builder",
      Wx = "~descriptors",
      Yx = "~__encodeDescriptor",
      Fx = "~encoders",
      ux = "~__numFields",
      dx = "~__refTypeFieldIndexes",
      Gx = "~__viewFieldIndexes",
      bx = "$__fieldIndexesByViewTag",
      Mx = "~__unreliableFieldIndexes",
      Qx = "~__patchOnlyFieldIndexes",
      mx = "~__fullSyncSkipIndexes",
      sx = "~__fullStateOnlyFieldIndexes",
      nx = "~__streamFieldIndexes",
      lx = "~__streamPriorities";
    let ex;
    try {
      ex = new TextEncoder
    } catch (hK) {}
    const px = new ArrayBuffer(8),
      Ex = new Int32Array(px),
      Rx = new Float32Array(px),
      Ux = new Float64Array(px),
      qx = new BigInt64Array(px),
      Lx = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(xx, Hx) {
        for (var Ox = 0, rx = 0, Kx = 0, hx = xx.length; Kx < hx; Kx++)(Ox = xx.charCodeAt(Kx)) < 128 ? rx += 1 : Ox < 2048 ? rx += 2 : Ox < 55296 || Ox >= 57344 ? rx += 3 : (Kx++, rx += 4);
        return rx
      };

    function Vx(xx, Hx, Ox) {
      for (var rx = 0, Kx = 0, hx = Hx.length; Kx < hx; Kx++)(rx = Hx.charCodeAt(Kx)) < 128 ? xx[Ox.offset++] = rx : rx < 2048 ? (xx[Ox.offset] = 192 | rx >> 6, xx[Ox.offset + 1] = 128 | 63 & rx, Ox.offset += 2) : rx < 55296 || rx >= 57344 ? (xx[Ox.offset] = 224 | rx >> 12, xx[Ox.offset + 1] = 128 | rx >> 6 & 63, xx[Ox.offset + 2] = 128 | 63 & rx, Ox.offset += 3) : (Kx++, rx = 65536 + ((1023 & rx) << 10 | 1023 & Hx.charCodeAt(Kx)), xx[Ox.offset] = 240 | rx >> 18, xx[Ox.offset + 1] = 128 | rx >> 12 & 63, xx[Ox.offset + 2] = 128 | rx >> 6 & 63, xx[Ox.offset + 3] = 128 | 63 & rx, Ox.offset += 4)
    }

    function wx(xx, Hx, Ox) {
      xx[Ox.offset++] = 255 & Hx
    }

    function Bx(xx, Hx, Ox) {
      xx[Ox.offset++] = 255 & Hx, xx[Ox.offset++] = Hx >> 8 & 255
    }

    function Zx(xx, Hx, Ox) {
      xx[Ox.offset++] = 255 & Hx, xx[Ox.offset++] = Hx >> 8 & 255
    }

    function gx(xx, Hx, Ox) {
      xx[Ox.offset++] = 255 & Hx, xx[Ox.offset++] = Hx >> 8 & 255, xx[Ox.offset++] = Hx >> 16 & 255, xx[Ox.offset++] = Hx >> 24 & 255
    }

    function Cx(xx, Hx, Ox) {
      const rx = Hx >> 24,
        Kx = Hx >> 16,
        hx = Hx >> 8,
        cx = Hx;
      xx[Ox.offset++] = 255 & cx, xx[Ox.offset++] = 255 & hx, xx[Ox.offset++] = 255 & Kx, xx[Ox.offset++] = 255 & rx
    }

    function kx(xx, Hx, Ox) {
      const rx = Math.floor(Hx / Math.pow(2, 32));
      Cx(xx, Hx >>> 0, Ox), Cx(xx, rx, Ox)
    }

    function yx(xx, Hx, Ox) {
      const rx = Hx / Math.pow(2, 32) | 0;
      Cx(xx, Hx >>> 0, Ox), Cx(xx, rx, Ox)
    }

    function vx(xx, Hx, Ox) {
      Rx[0] = Hx, gx(xx, Ex[0], Ox)
    }

    function xH(xx, Hx, Ox) {
      Ux[0] = Hx, gx(xx, Ex[0], Ox), gx(xx, Ex[1], Ox)
    }
    const HH = {
        int8: wx,
        uint8: function(xx, Hx, Ox) {
          xx[Ox.offset++] = 255 & Hx
        },
        int16: Bx,
        uint16: Zx,
        int32: gx,
        uint32: Cx,
        int64: kx,
        uint64: yx,
        bigint64: function(xx, Hx, Ox) {
          qx[0] = BigInt.asIntN(64, Hx), gx(xx, Ex[0], Ox), gx(xx, Ex[1], Ox)
        },
        biguint64: function(xx, Hx, Ox) {
          qx[0] = BigInt.asIntN(64, Hx), gx(xx, Ex[0], Ox), gx(xx, Ex[1], Ox)
        },
        float32: vx,
        float64: xH,
        boolean: function(xx, Hx, Ox) {
          xx[Ox.offset++] = Hx ? 1 : 0
        },
        string: function(xx, Hx, Ox) {
          Hx || (Hx = "");
          let rx = Lx(Hx, "utf8"),
            Kx = 0;
          if (rx < 32) xx[Ox.offset++] = 160 | rx, Kx = 1;
          else if (rx < 256) xx[Ox.offset++] = 217, xx[Ox.offset++] = rx, Kx = 2;
          else if (rx < 65536) xx[Ox.offset++] = 218, Zx(xx, rx, Ox), Kx = 3;
          else {
            if (!(rx < 4294967296)) throw new Error("String too long");
            xx[Ox.offset++] = 219, Cx(xx, rx, Ox), Kx = 5
          }
          return Vx(xx, Hx, Ox), Kx + rx
        },
        number: function xx(Hx, Ox, rx) {
          return isNaN(Ox) ? xx(Hx, 0, rx) : isFinite(Ox) ? Ox !== (0 | Ox) ? Math.abs(Ox) <= 34028235e31 && (Rx[0] = Ox, Math.abs(Math.abs(Rx[0]) - Math.abs(Ox)) < 1e-4) ? (Hx[rx.offset++] = 202, vx(Hx, Ox, rx), 5) : (Hx[rx.offset++] = 203, xH(Hx, Ox, rx), 9) : Ox >= 0 ? Ox < 128 ? (Hx[rx.offset++] = 255 & Ox, 1) : Ox < 256 ? (Hx[rx.offset++] = 204, Hx[rx.offset++] = 255 & Ox, 2) : Ox < 65536 ? (Hx[rx.offset++] = 205, Zx(Hx, Ox, rx), 3) : Ox < 4294967296 ? (Hx[rx.offset++] = 206, Cx(Hx, Ox, rx), 5) : (Hx[rx.offset++] = 207, yx(Hx, Ox, rx), 9) : Ox >= -32 ? (Hx[rx.offset++] = 224 | Ox + 32, 1) : Ox >= -128 ? (Hx[rx.offset++] = 208, wx(Hx, Ox, rx), 2) : Ox >= -32768 ? (Hx[rx.offset++] = 209, Bx(Hx, Ox, rx), 3) : Ox >= -2147483648 ? (Hx[rx.offset++] = 210, gx(Hx, Ox, rx), 5) : (Hx[rx.offset++] = 211, kx(Hx, Ox, rx), 9) : xx(Hx, Ox > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, rx)
        },
        utf8Write: Vx,
        utf8Length: Lx
      },
      OH = new ArrayBuffer(8),
      rH = new Int32Array(OH),
      KH = new Float32Array(OH),
      hH = new Float64Array(OH),
      cH = new BigUint64Array(OH),
      JH = new BigInt64Array(OH);

    function tH(xx, Hx, Ox) {
      Ox > xx.length - Hx.offset && (Ox = xx.length - Hx.offset);
      for (var rx = "", Kx = 0, hx = Hx.offset, cx = Hx.offset + Ox; hx < cx; hx++) {
        var Jx = xx[hx];
        if (0 !== (128 & Jx))
          if (192 !== (224 & Jx))
            if (224 !== (240 & Jx)) {
              if (240 !== (248 & Jx)) {
                console.error("decode.utf8Read(): Invalid byte " + Jx + " at offset " + hx + ". Skip to end of string: " + (Hx.offset + Ox));
                break
              }(Kx = (7 & Jx) << 18 | (63 & xx[++hx]) << 12 | (63 & xx[++hx]) << 6 | 63 & xx[++hx]) >= 65536 ? (Kx -= 65536, rx += String.fromCharCode(55296 + (Kx >>> 10), 56320 + (1023 & Kx))) : rx += String.fromCharCode(Kx)
            } else rx += String.fromCharCode((15 & Jx) << 12 | (63 & xx[++hx]) << 6 | 63 & xx[++hx]);
        else rx += String.fromCharCode((31 & Jx) << 6 | 63 & xx[++hx]);
        else rx += String.fromCharCode(Jx)
      }
      return Hx.offset += Ox, rx
    }

    function SH(xx, Hx) {
      return DH(xx, Hx) << 24 >> 24
    }

    function DH(xx, Hx) {
      return xx[Hx.offset++]
    }

    function oH(xx, Hx) {
      return iH(xx, Hx) << 16 >> 16
    }

    function iH(xx, Hx) {
      return xx[Hx.offset++] | xx[Hx.offset++] << 8
    }

    function XH(xx, Hx) {
      return xx[Hx.offset++] | xx[Hx.offset++] << 8 | xx[Hx.offset++] << 16 | xx[Hx.offset++] << 24
    }

    function IH(xx, Hx) {
      return XH(xx, Hx) >>> 0
    }

    function jH(xx, Hx) {
      return rH[0] = XH(xx, Hx), KH[0]
    }

    function NH(xx, Hx) {
      return rH[0] = XH(xx, Hx), rH[1] = XH(xx, Hx), hH[0]
    }

    function AH(xx, Hx) {
      const Ox = IH(xx, Hx);
      return XH(xx, Hx) * Math.pow(2, 32) + Ox
    }

    function fH(xx, Hx) {
      const Ox = IH(xx, Hx);
      return IH(xx, Hx) * Math.pow(2, 32) + Ox
    }
    const TH = {
        utf8Read: tH,
        int8: SH,
        uint8: DH,
        int16: oH,
        uint16: iH,
        int32: XH,
        uint32: IH,
        float32: jH,
        float64: NH,
        int64: AH,
        uint64: fH,
        bigint64: function(xx, Hx) {
          return rH[0] = XH(xx, Hx), rH[1] = XH(xx, Hx), JH[0]
        },
        biguint64: function(xx, Hx) {
          return rH[0] = XH(xx, Hx), rH[1] = XH(xx, Hx), cH[0]
        },
        boolean: function(xx, Hx) {
          return DH(xx, Hx) > 0
        },
        string: function(xx, Hx) {
          const Ox = xx[Hx.offset++];
          let rx;
          return Ox < 192 ? rx = 31 & Ox : 217 === Ox ? rx = DH(xx, Hx) : 218 === Ox ? rx = iH(xx, Hx) : 219 === Ox && (rx = IH(xx, Hx)), tH(xx, Hx, rx)
        },
        number: function(xx, Hx) {
          const Ox = xx[Hx.offset++];
          return Ox < 128 ? Ox : 202 === Ox ? jH(xx, Hx) : 203 === Ox ? NH(xx, Hx) : 204 === Ox ? DH(xx, Hx) : 205 === Ox ? iH(xx, Hx) : 206 === Ox ? IH(xx, Hx) : 207 === Ox ? fH(xx, Hx) : 208 === Ox ? SH(xx, Hx) : 209 === Ox ? oH(xx, Hx) : 210 === Ox ? XH(xx, Hx) : 211 === Ox ? AH(xx, Hx) : Ox > 223 ? -1 * (255 - Ox + 1) : void 0
        },
        stringCheck: function(xx, Hx) {
          const Ox = xx[Hx.offset];
          return Ox < 192 && Ox > 160 || 217 === Ox || 218 === Ox || 219 === Ox
        }
      },
      aH = {},
      PH = new Map;

    function zH(xx, Hx) {
      Hx.constructor && (Object.prototype.hasOwnProperty.call(Hx, "constructor") && null == Hx.constructor[Symbol.metadata] && hx(Hx.constructor), PH.set(Hx.constructor, xx), aH[xx] = Hx), Hx.encode && (HH[xx] = Hx.encode), Hx.decode && (TH[xx] = Hx.decode)
    }

    function WH(xx) {
      for (const Hx in xx) zH(Hx, xx[Hx]);
      return xx => ar(xx)
    }
    const YH = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function FH() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function uH(xx) {
      return xx._stream ??= FH()
    }

    function dH(xx, Hx, Ox) {
      0 === Hx.activeViews.size && uH(xx).broadcastPending.add(Ox)
    }

    function GH(xx, Hx, Ox, rx) {
      const hx = xx._stream;
      if (void 0 === hx) return !0;
      let cx = !1;
      return hx.broadcastPending.delete(rx) ? cx = !0 : hx.sentBroadcast.delete(rx) && hx.broadcastDeletes.add(rx), Hx.forEachActiveView((xx => {
        const Hx = hx.pendingByView.get(xx.id);
        if (Hx?.has(rx)) return Hx.delete(rx), void(cx = !0);
        const Jx = hx.sentByView.get(xx.id);
        if (Jx?.has(rx)) {
          Jx.delete(rx);
          let Hx = xx.changes.get(Ox);
          void 0 === Hx && (Hx = new Map, xx.changes.set(Ox, Hx)), Hx.set(rx, Kx.DELETE)
        }
      })), cx
    }

    function bH(xx, Hx) {
      const Ox = xx._stream?.pendingByView;
      if (void 0 === Ox) return !1;
      for (const [rx, Kx] of Ox)
        if (Kx.size > 0 && void 0 !== Hx.activeViews.get(rx)?.deref()) return !0;
      return !1
    }

    function MH(xx) {
      const Hx = xx._stream;
      return void 0 !== Hx && (Hx.broadcastPending.size > 0 || Hx.broadcastDeletes.size > 0)
    }

    function QH(xx, Hx, Ox) {
      const rx = uH(xx);
      let Kx = rx.pendingByView.get(Hx);
      void 0 === Kx && (Kx = new Set, rx.pendingByView.set(Hx, Kx)), Kx.add(Ox)
    }

    function mH(xx, Hx) {
      const Ox = xx._stream;
      void 0 !== Ox && (Ox.pendingByView.delete(Hx), Ox.sentByView.delete(Hx), Ox.priorityByView?.delete(Hx))
    }
    const sH = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function nH(xx) {
      if (null == xx || "object" !== typeof xx) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Hx,
        max: Ox
      } = xx;
      if ("number" !== typeof Hx || "number" !== typeof Ox || !(Ox > Hx) || !Number.isFinite(Hx) || !Number.isFinite(Ox)) throw new Error(`t.quantized(): require finite min < max (got min=${Hx}, max=${Ox}).`);
      const rx = xx.bits ?? 16;
      if (8 !== rx && 16 !== rx && 32 !== rx) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${rx}).`);
      const Kx = xx.mode ?? "clamp";
      if ("clamp" !== Kx && "wrap" !== Kx) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Kx)}).`);
      const hx = "wrap" === Kx,
        cx = Math.pow(2, rx);
      return {
        min: Hx,
        max: Ox,
        bits: rx,
        wrap: hx,
        wire: sH[rx],
        range: Ox - Hx,
        span: hx ? cx : Hx === -Ox ? cx - 2 : cx - 1
      }
    }

    function lH(xx) {
      return null !== xx && "object" === typeof xx && void 0 !== xx.quantized
    }

    function eH(xx, Hx) {
      if (xx.wrap) {
        if (!Number.isFinite(Hx)) return 0;
        const Ox = xx.range;
        let rx = (Hx - xx.min) % Ox;
        rx < 0 && (rx += Ox);
        const Kx = xx.span;
        return Math.floor(rx / Ox * Kx + .5) % Kx
      }
      if (Hx !== Hx) return 0;
      const Ox = Hx < xx.min ? xx.min : Hx > xx.max ? xx.max : Hx;
      return Math.floor((Ox - xx.min) / xx.range * xx.span + .5)
    }

    function pH(xx, Hx) {
      return xx.min + Hx / xx.span * xx.range
    }

    function EH(xx) {
      const Hx = HH[xx.wire];
      return (Ox, rx, Kx) => Hx(Ox, eH(xx, rx), Kx)
    }
    class RH {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(xx) {
        const Hx = Object.getPrototypeOf(xx);
        if (Hx !== Gr) {
          let Ox = RH.inheritedTypes.get(Hx);
          Ox || (Ox = new Set, RH.inheritedTypes.set(Hx, Ox)), Ox.add(xx)
        }
      }
      static cache(xx) {
        let Hx = RH.cachedContexts.get(xx);
        return Hx || (Hx = new RH(xx), RH.cachedContexts.set(xx, Hx)), Hx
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
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(xx) && (this.types[Hx] = xx, null == xx[Symbol.metadata] && ZH.initialize(xx), this.schemas.set(xx, Hx), !0)
      }
      getTypeId(xx) {
        return this.schemas.get(xx)
      }
      discoverTypes(xx) {
        if (!this.add(xx)) return;
        RH.inheritedTypes.get(xx)?.forEach((xx => {
          this.discoverTypes(xx)
        }));
        let Hx = xx;
        for (;
          (Hx = Object.getPrototypeOf(Hx)) && Hx !== Gr && Hx !== Function.prototype;) this.discoverTypes(Hx);
        const Ox = xx[Symbol.metadata];
        (Ox[Gx] || Ox[nx]) && (this.hasFilters = !0);
        for (const rx in Ox) {
          const xx = Ox[rx].type;
          if ("string" !== typeof xx && !lH(xx))
            if ("function" === typeof xx) this.discoverTypes(xx);
            else {
              const Hx = Object.values(xx)[0];
              if ("string" === typeof Hx) continue;
              this.discoverTypes(Hx)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function UH(xx) {
      const Hx = LH(xx);
      return Hx ? {
        complexTypeKlass: aH[Hx],
        childType: xx[Hx]
      } : {
        complexTypeKlass: !1,
        childType: xx
      }
    }

    function qH(xx, Hx) {
      const Ox = VH(xx),
        rx = LH(Ox),
        Kx = rx && LH(Ox[rx]);
      if (Kx) throw new Error(`${Hx?`${Hx}: `:""}@colyseus/schema: nested collections are not supported ("${rx}" of "${Kx}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Kx} in a Schema class.`);
      return Ox
    }

    function LH(xx) {
      return "object" === typeof xx && null !== xx ? Object.keys(xx).find((xx => void 0 !== aH[xx])) : void 0
    }

    function VH(xx) {
      if ("object" !== typeof xx || null === xx) return xx;
      if (Array.isArray(xx)) return {
        array: VH(xx[0])
      };
      const Hx = function(xx) {
        const Hx = Object.keys(xx),
          Ox = Hx.filter((xx => /\d+/.test(xx)));
        if (Ox.length > 0 && Ox.length === Hx.length / 2 && xx[xx[Ox[0]]] == Ox[0]) return "number";
        if (Hx.length > 0 && Hx.every((Hx => xx[Hx] === Hx))) return "string"
      }(xx);
      if (Hx) return Hx;
      if (lH(xx)) return "string" === typeof xx.quantized.wire ? xx : {
        quantized: nH(xx.quantized)
      };
      if (void 0 !== xx.type) return VH(xx.type);
      const Ox = LH(xx);
      return Ox && (xx[Ox] = VH(xx[Ox])), xx
    }
    const wH = [dx, Mx, Qx, mx, sx, nx, Fx];

    function BH(xx, Hx, Ox) {
      xx[Hx] || Object.defineProperty(xx, Hx, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), xx[Hx].push(Ox)
    }
    const ZH = {
        addField(xx, Hx, Ox, rx, Kx) {
          if (Hx >= 63) throw new Error(`Can't define field '${Ox}'.\nSchema instances may only have up to 63 fields.`);
          xx[Hx] = Object.assign(xx[Hx] || {}, {
            type: rx,
            index: Hx,
            name: Ox
          }), Object.defineProperty(xx, Wx, {
            value: xx[Wx] || {},
            enumerable: !1,
            configurable: !0
          }), xx[Wx][Ox] = Kx || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(xx, ux, {
            value: Hx,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(xx, Ox, {
            value: Hx,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof xx[Hx].type || lH(xx[Hx].type) || (void 0 === xx[dx] && Object.defineProperty(xx, dx, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), xx[dx].push(Hx));
          const hx = xx[Hx].type;
          if (hx && "object" === typeof hx && void 0 !== hx.stream) {
            if (void 0 !== hx.array) throw new Error(YH);
            xx[Hx].stream = !0, xx[nx] || Object.defineProperty(xx, nx, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), xx[nx].includes(Hx) || xx[nx].push(Hx);
            const Kx = rx?.priority;
            "function" === typeof Kx && ZH.setStreamPriority(xx, Ox, Kx)
          }
        },
        setTag(xx, Hx, Ox) {
          const rx = xx[Hx];
          if (xx[rx].tag = Ox, xx[Gx] || (Object.defineProperty(xx, Gx, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(xx, bx, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), xx[Gx].push(rx), Ox < 0) xx[bx][Ox] || (xx[bx][Ox] = []), xx[bx][Ox].push(rx);
          else
            for (let Kx = Ox; Kx > 0; Kx &= Kx - 1) {
              const Hx = Kx & -Kx;
              xx[bx][Hx] || (xx[bx][Hx] = []), xx[bx][Hx].push(rx)
            }
        },
        setUnreliable(xx, Hx) {
          const Ox = xx[Hx];
          if ("string" !== typeof xx[Ox].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Hx}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          xx[Ox].unreliable = !0, xx[Mx] || Object.defineProperty(xx, Mx, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[Mx].push(Ox)
        },
        setPatchOnly(xx, Hx) {
          const Ox = xx[Hx];
          if (xx[Ox].fullStateOnly) throw new Error(`field "${Hx}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          xx[Ox].patchOnly = !0, BH(xx, Qx, Ox), BH(xx, mx, Ox)
        },
        setDeprecated(xx, Hx) {
          const Ox = xx[Hx];
          xx[Ox].deprecated = !0, BH(xx, mx, Ox), Object.defineProperty(xx, Ox, {
            value: xx[Ox],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(xx, Hx) {
          const Ox = xx[Hx];
          if (xx[Ox].patchOnly) throw new Error(`field "${Hx}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          xx[Ox].fullStateOnly = !0, BH(xx, sx, Ox)
        },
        setStream(xx, Hx) {
          const Ox = xx[Hx];
          xx[Ox].stream = !0, xx[nx] || Object.defineProperty(xx, nx, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[nx].push(Ox)
        },
        setStreamPriority(xx, Hx, Ox) {
          const rx = xx[Hx];
          xx[lx] || Object.defineProperty(xx, lx, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[lx][rx] = Ox
        },
        getStreamPriority: (xx, Hx) => xx?.[lx]?.[Hx],
        defineField(xx, Hx, Ox, rx, Kx) {
          const hx = qH(Kx, `${xx.name}.${rx}`),
            {
              complexTypeKlass: cx,
              childType: Jx
            } = UH(hx);
          ZH.addField(Hx, Ox, rx, hx, zr(rx, Ox, Jx, cx)), Hx[Wx][rx] && Object.defineProperty(xx.prototype, rx, Hx[Wx][rx]), ("string" === typeof hx || lH(hx)) && (Hx[Fx] || Object.defineProperty(Hx, Fx, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Hx[Fx][Ox] = "string" === typeof hx ? HH[hx] : EH(hx.quantized))
        },
        setFields(xx, Hx) {
          const Ox = xx.prototype.constructor;
          RH.register(Ox);
          const rx = Object.getPrototypeOf(Ox),
            Kx = rx && rx[Symbol.metadata],
            hx = ZH.initialize(Ox);
          Ox[tx] || (Ox[tx] = Gr[tx]), Ox[Sx] || (Ox[Sx] = Gr[Sx]), Ox[Dx] || (Ox[Dx] = Gr[Dx]), Ox.prototype.toJSON || (Ox.prototype.toJSON = Gr.prototype.toJSON);
          let cx = hx[ux] ?? (Kx && Kx[ux]) ?? -1;
          cx++, hx[Fx] || Object.defineProperty(hx, Fx, {
            value: Kx?.[Fx] ? [...Kx[Fx]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Jx in Hx) {
            if (void 0 !== hx[Jx]) throw new Error(`@colyseus/schema: Duplicate '${Jx}' definition on '${Ox.name||"(anonymous)"}'.`);
            ZH.defineField(Ox, hx, cx, Jx, Hx[Jx]), cx++
          }
          return xx
        },
        isDeprecated: (xx, Hx) => !0 === xx[Hx].deprecated,
        initialize(xx) {
          const Hx = Object.getPrototypeOf(xx),
            Ox = Hx[Symbol.metadata];
          let rx = xx[Symbol.metadata] ?? Object.create(null);
          if (Hx !== Gr && rx === Ox && (rx = Object.create(null), Ox)) {
            Object.setPrototypeOf(rx, Ox), Object.defineProperty(rx, ux, {
              value: Ox[ux],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Ox[Gx] && (Object.defineProperty(rx, Gx, {
              value: [...Ox[Gx]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(rx, bx, {
              value: {
                ...Ox[bx]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const xx of wH) {
              const Hx = Ox[xx];
              void 0 !== Hx && Object.defineProperty(rx, xx, {
                value: [...Hx],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(rx, Wx, {
              value: {
                ...Ox[Wx]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(xx, Symbol.metadata, {
            value: rx,
            writable: !1,
            configurable: !0
          }), rx
        },
        isValidInstance: xx => xx.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(xx.constructor[Symbol.metadata], ux),
        getFields(xx) {
          const Hx = xx[Symbol.metadata],
            Ox = {};
          for (let rx = 0; rx <= Hx[ux]; rx++) Ox[Hx[rx].name] = Hx[rx].type;
          return Ox
        },
        hasViewTagAtIndex: (xx, Hx) => xx?.[Gx]?.includes(Hx),
        hasUnreliableAtIndex: (xx, Hx) => xx?.[Mx]?.includes(Hx),
        hasPatchOnlyAtIndex: (xx, Hx) => xx?.[Qx]?.includes(Hx),
        hasFullStateOnlyAtIndex: (xx, Hx) => xx?.[sx]?.includes(Hx),
        hasStreamAtIndex: (xx, Hx) => xx?.[nx]?.includes(Hx)
      },
      gH = (xx, Hx, Ox) => xx(Hx, Ox);
    class CH {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(xx) {
        this.ops = new Uint8Array(Math.max(xx + 1, 1))
      }
      record(xx, Hx) {
        const Ox = this.ops[xx];
        0 === Ox ? this.ops[xx] = Hx : (Ox === Kx.DELETE || Ox === Kx.ADD && Hx === Kx.DELETE_AND_ADD) && (this.ops[xx] = Kx.DELETE_AND_ADD), xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      recordDelete(xx, Hx) {
        this.ops[xx] = Hx, xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      recordRaw(xx, Hx) {
        this.record(xx, Hx)
      }
      operationAt(xx) {
        const Hx = this.ops[xx];
        return 0 === Hx ? void 0 : Hx
      }
      setOperationAt(xx, Hx) {
        this.ops[xx] = Hx
      }
      forEach(xx) {
        this.forEachWithCtx(xx, gH)
      }
      forEachWithCtx(xx, Hx) {
        let Ox = this.dirtyLow,
          rx = this.dirtyHigh;
        const Kx = this.ops;
        for (; 0 !== Ox;) {
          const rx = Ox & -Ox,
            hx = 31 - Math.clz32(rx);
          Ox ^= rx, Hx(xx, hx, Kx[hx])
        }
        for (; 0 !== rx;) {
          const Ox = rx & -rx,
            hx = 31 - Math.clz32(Ox) + 32;
          rx ^= Ox, Hx(xx, hx, Kx[hx])
        }
      }
      size() {
        return yH(this.dirtyLow) + yH(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class kH {
      oj = new Map;
      pureOps = [];
      record(xx, Hx) {
        const Ox = this.oj.get(xx);
        void 0 === Ox ? this.oj.set(xx, Hx) : (Ox === Kx.DELETE || Ox === Kx.ADD && Hx === Kx.DELETE_AND_ADD) && this.oj.set(xx, Kx.DELETE_AND_ADD)
      }
      recordDelete(xx, Hx) {
        this.oj.set(xx, Hx)
      }
      recordRaw(xx, Hx) {
        this.oj.set(xx, Hx)
      }
      recordPure(xx) {
        this.pureOps.push([this.oj.size, xx])
      }
      operationAt(xx) {
        return this.oj.get(xx)
      }
      setOperationAt(xx, Hx) {
        this.oj.has(xx) && this.oj.set(xx, Hx)
      }
      forEach(xx) {
        this.forEachWithCtx(xx, gH)
      }
      forEachWithCtx(xx, Hx) {
        const Ox = this.pureOps;
        if (Ox.length > 0) {
          let rx = 0,
            Kx = 0;
          for (const [hx, cx] of this.oj) {
            for (; rx < Ox.length && Ox[rx][0] <= Kx;) {
              const Kx = Ox[rx++][1];
              Hx(xx, -Kx, Kx)
            }
            Hx(xx, hx, cx), Kx++
          }
          for (; rx < Ox.length;) {
            const Kx = Ox[rx++][1];
            Hx(xx, -Kx, Kx)
          }
        } else
          for (const [rx, Kx] of this.oj) Hx(xx, rx, Kx)
      }
      size() {
        return this.oj.size + this.pureOps.length
      }
      has() {
        return this.oj.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.oj.clear(), this.pureOps.length = 0
      }
      shift(xx) {
        const Hx = new Map;
        for (const [Ox, rx] of this.oj) Hx.set(Ox + xx, rx);
        this.oj = Hx
      }
    }

    function yH(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }

    function vH(xx) {
      if (void 0 === xx) return 0;
      let Hx = 0;
      for (let Ox = 0, rx = xx.length; Ox < rx; Ox++) {
        const rx = xx[Ox];
        rx < 32 && (Hx |= 1 << rx)
      }
      return Hx
    }

    function xO(xx) {
      const Hx = xx.constructor;
      if (Object.prototype.hasOwnProperty.call(Hx, Yx)) return Hx[Yx];
      const Ox = Hx[Symbol.metadata],
        rx = ZH.isValidInstance(xx),
        Kx = (Ox?.[Gx]?.length ?? 0) > 0,
        hx = function(xx) {
          const Hx = [],
            Ox = [],
            rx = [],
            Kx = [],
            hx = xx?.[ux];
          if (void 0 === hx) return {
            names: Hx,
            types: Ox,
            tags: rx,
            encoders: Kx
          };
          const cx = xx[Fx];
          for (let Jx = 0; Jx <= hx; Jx++) {
            const hx = xx[Jx];
            void 0 !== hx ? (Hx[Jx] = hx.name, Ox[Jx] = hx.type, rx[Jx] = hx.tag, Kx[Jx] = cx?.[Jx]) : (Hx[Jx] = void 0, Ox[Jx] = void 0, rx[Jx] = void 0, Kx[Jx] = void 0)
          }
          return {
            names: Hx,
            types: Ox,
            tags: rx,
            encoders: Kx
          }
        }(Ox),
        cx = rx && !Kx ? void 0 : Hx[ox],
        Jx = {
          encoder: Hx[Sx],
          filter: cx,
          metadata: Ox,
          isSchema: rx,
          filterBitmask: rx ? vH(Ox?.[Gx]) : 0,
          hasAnyFullStateOnly: (Ox?.[sx]?.length ?? 0) > 0,
          hasAnyUnreliable: (Ox?.[Mx]?.length ?? 0) > 0,
          hasAnyStream: (Ox?.[nx]?.length ?? 0) > 0,
          hasAnyView: Kx,
          fullStateOnlyBitmask: vH(Ox?.[sx]),
          unreliableBitmask: vH(Ox?.[Mx]),
          streamBitmask: vH(Ox?.[nx]),
          names: hx.names,
          types: hx.types,
          tags: hx.tags,
          encoders: hx.encoders
        };
      return Object.defineProperty(Hx, Yx, {
        value: Jx,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Jx
    }

    function HO(xx, Hx) {
      if (void 0 !== xx.parentRef && Hx(xx.parentRef, xx._parentIndex)) return !0;
      for (let Ox = xx.extraParents; void 0 !== Ox; Ox = Ox.next)
        if (Hx(Ox.ref, Ox.index)) return !0;
      return !1
    }
    const OO = (xx, Hx) => {
        xx.isFieldUnreliable(Hx) ? xx.ensureUnreliableRecorder().record(Hx, Kx.ADD) : xx.record(Hx, Kx.ADD)
      },
      rO = (xx, Hx) => xx(Hx);

    function KO(xx, Hx, Ox) {
      const rx = xx.refTarget;
      if (void 0 !== rx[Nx]) {
        if (xx.isPatchOnly) return;
        if (Array.isArray(rx.items)) {
          const xx = rx.items;
          for (let rx = 0, Kx = xx.length; rx < Kx; rx++) void 0 !== xx[rx] && Ox(Hx, rx)
        } else if (void 0 !== rx.journal)
          for (const [xx, Kx] of rx.journal.keyByIndex) rx.$items.has(Kx) && Ox(Hx, xx);
        else if (void 0 !== rx.$items)
          for (const xx of rx.$items.keys()) Ox(Hx, xx)
      } else {
        const Kx = xx.metadata;
        if (!Kx) return;
        const hx = Kx[ux] ?? -1,
          cx = Kx[mx],
          Jx = xx.encDescriptor.names;
        for (let xx = 0; xx <= hx; xx++) {
          const Kx = Jx[xx];
          if (void 0 === Kx) continue;
          if (cx && cx.includes(xx)) continue;
          const hx = rx[Kx];
          void 0 !== hx && null !== hx && Ox(Hx, xx)
        }
      }
    }

    function hO(xx, Hx, Ox, rx) {
      ! function(xx, Hx, Ox) {
        if (!Hx) return;
        const rx = Hx[jx],
          Kx = !rx._isSchema;
        let hx;
        Kx ? (Hx = rx.parent, Ox = rx.parentIndex, hx = Hx?.[jx].metadata) : hx = rx.metadata;
        const cx = (hx?.[Qx]?.includes(Ox) ? YO : 0) | (hx?.[sx]?.includes(Ox) ? FO : 0),
          Jx = rx.flags & GO | cx,
          tx = xx.flags;
        xx.flags = tx | Jx;
        Jx & ~tx & FO && (xx.reset(), xx.unreliableRecorder?.reset());
        const Sx = xx.root?.types;
        if (!Sx?.hasFilters) return;
        const Dx = hx?.[Gx]?.includes(Ox) ?? !1,
          ox = hx?.[nx]?.includes(Ox) ?? !1,
          ix = rx.isFiltered || Dx || ox;
        if (xx.isFiltered = ix, ox && !Kx) {
          xx.isStreamCollection = !0;
          const Hx = uH(xx.ref);
          if (void 0 === Hx.priority) {
            const xx = ZH.getStreamPriority(hx, Ox);
            void 0 !== xx && (Hx.priority = xx)
          }
          xx.root?.registerStream(xx.ref)
        }
        if (ix) {
          const Hx = JO(xx);
          xx.isVisibilitySharedWithParent = rx.isFiltered && Hx && !ox && (!Dx || Kx && hx[Ox].tag !== Ir)
        }
      }(xx, Hx, Ox), xx.isFullStateOnly || (xx.has() && xx.root?.enqueueChangeTree(xx), xx.unreliableRecorder?.has() && xx.root?.enqueueUnreliable(xx), xx.has() || xx.unreliableRecorder?.has() || xx.root?.enqueueChangeTree(xx))
    }

    function cO(xx) {
      const Hx = xx.pendingFilterRefresh;
      for (let Ox = 0; Ox < Hx.length; Ox++) {
        const xx = Hx[Ox];
        0 !== (xx.flags & dO) && tO(xx)
      }
      Hx.length = 0
    }

    function JO(xx) {
      return xx._isSchema || "string" !== typeof xx.refTarget[Nx]
    }

    function tO(xx) {
      xx.flags &= ~dO;
      const Hx = xx.root;
      if (void 0 === Hx || void 0 === xx.parentRef) return;
      const Ox = JO(xx);
      let rx = XO(xx, xx.parentRef, xx._parentIndex, Ox);
      for (let hx = xx.extraParents; void 0 !== hx && rx !== iO; hx = hx.next) rx |= XO(xx, hx.ref, hx.index, Ox);
      if (0 === rx) return;
      xx.isVisibilitySharedWithParent = 0 !== (rx & oO);
      const Kx = 0 === (rx & DO);
      Kx !== xx.isFiltered && (xx.isFiltered = Kx, Kx || xx.isFullStateOnly || (xx.forEachLiveWithCtx(xx, OO), xx.has() && Hx.enqueueChangeTree(xx), xx.unreliableRecorder?.has() && Hx.enqueueUnreliable(xx)), xx.forEachChildWithCtx(xx, IO))
    }
    const SO = 1,
      DO = 2,
      oO = 4,
      iO = SO | DO | oO;

    function XO(xx, Hx, Ox, rx) {
      const Kx = Hx[jx];
      if (Kx.root !== xx.root || ! function(xx, Hx, Ox) {
          const rx = Hx.refTarget;
          if (Hx.isArray) {
            const Hx = rx.items,
              Kx = Hx[Ox];
            if (void 0 !== Kx && Kx[jx] === xx) return !0;
            for (let Ox = 0, rx = Hx.length; Ox < rx; Ox++) {
              const rx = Hx[Ox];
              if (void 0 !== rx && rx[jx] === xx) return !0
            }
            return !1
          }
          const Kx = Hx.getValue(Ox);
          return void 0 !== Kx && Kx[jx] === xx
        }(xx, Kx, Ox)) return 0;
      Kx.flags & dO && tO(Kx);
      let hx = SO;
      if (Kx._isSchema) {
        void 0 !== Kx.encDescriptor.tags[Ox] || Kx.isFieldStream(Ox) || (Kx.isFiltered ? rx && (hx |= oO) : hx |= DO)
      } else if (Kx.isFiltered) {
        if (rx && !Kx.isStreamCollection) {
          const xx = Kx.parent?.[jx];
          (xx?._isSchema ? xx.encDescriptor.tags[Kx.parentIndex] : void 0) !== Ir && (hx |= oO)
        }
      } else hx |= DO;
      return hx
    }
    const IO = (xx, Hx, Ox) => {
      tO(Hx)
    };

    function jO(xx, Hx, Ox, rx) {
      if (xx.addParent(Hx, rx), !Ox) return;
      const Kx = Ox.add(xx);
      Ox !== xx.root && (xx.root = Ox, hO(xx, Hx, rx));
      const hx = Hx?.[jx];
      if (void 0 !== hx && void 0 !== hx.subscribedViews && void 0 !== Hx[Nx] && function(xx, Hx, Ox, rx) {
          const Kx = xx.subscribedViews;
          if (void 0 === Kx) return;
          const hx = xx.isStreamCollection,
            cx = hx ? xx.ref : void 0,
            Jx = hx ? void 0 : Ox[jx];
          for (let tx = 0, Sx = Kx.length; tx < Sx; tx++) {
            let xx = Kx[tx];
            for (; 0 !== xx;) {
              const Ox = xx & -xx;
              xx ^= Ox;
              const Sx = 32 * tx + (31 - Math.clz32(Ox)),
                Dx = rx.activeViews.get(Sx),
                ox = Dx?.deref();
              void 0 !== ox ? hx ? QH(cx, Sx, Hx) : void 0 !== Jx && ox.markVisible(Jx) : Kx[tx] &= ~Ox
            }
          }
        }(hx, rx, xx.ref, Ox), Kx) {
        let Hx = TO[aO];
        void 0 === Hx && (Hx = {
          parentRef: void 0,
          root: void 0
        }, TO[aO] = Hx), Hx.parentRef = xx.ref, Hx.root = Ox, aO++, AO(xx, Hx, PO), aO--
      }
    }

    function NO(xx, Hx, Ox) {
      xx(Hx, Ox)
    }

    function AO(xx, Hx, Ox) {
      const rx = xx.refTarget;
      if (rx[Nx]) {
        if ("string" !== typeof rx[Nx]) {
          const xx = rx.items;
          if (void 0 !== xx)
            for (let rx = 0, Kx = xx.length; rx < Kx; rx++) {
              const Kx = xx[rx];
              Kx && Ox(Hx, Kx[jx], rx)
            } else {
              const xx = rx.$items,
                Kx = rx._collectionIndexes;
              for (const rx of xx.keys()) {
                const hx = xx.get(rx);
                hx && Ox(Hx, hx[jx], Kx?.[rx] ?? rx)
              }
            }
        }
      } else {
        const Kx = xx.metadata,
          hx = Kx?.[dx];
        if (!hx) return;
        const cx = xx.encDescriptor.names;
        for (let xx = 0, Jx = hx.length; xx < Jx; xx++) {
          const Kx = hx[xx],
            Jx = rx[cx[Kx]];
          Jx && Ox(Hx, Jx[jx], Kx)
        }
      }
    }

    function fO(xx, Hx, Ox) {
      Hx.root !== xx ? Hx.setRoot(xx) : xx.add(Hx)
    }
    const TO = [];
    let aO = 0;

    function PO(xx, Hx, Ox) {
      if (Hx.root === xx.root) return xx.root.add(Hx), void xx.root.moveNextToParent(Hx);
      Hx.setParent(xx.parentRef, xx.root, Ox)
    }

    function zO(xx, Hx, Ox) {
      const rx = (3 & Ox) << 3;
      return Ox < 4 ? xx >>> rx & 255 : Hx >>> rx & 255
    }
    const WO = (xx, Hx, Ox) => xx(Hx, Ox);
    const YO = 16,
      FO = 32,
      uO = 128,
      dO = 256,
      GO = YO | FO;
    class bO {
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
        return 0 !== (this.flags & YO)
      }
      set isPatchOnly(xx) {
        this.flags = xx ? this.flags | YO : this.flags & ~YO
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & FO)
      }
      set isFullStateOnly(xx) {
        this.flags = xx ? this.flags | FO : this.flags & ~FO
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(xx) {
        this.flags = xx ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & uO)
      }
      set needsRestage(xx) {
        this.flags = xx ? this.flags | uO : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new CH(this.metadata?.[ux] ?? 0) : new kH), this.unreliableRecorder
      }
      isFieldUnreliable(xx) {
        const Hx = this.encDescriptor;
        return !!Hx.hasAnyUnreliable && (xx < 32 ? 0 !== (Hx.unreliableBitmask & 1 << xx) : ZH.hasUnreliableAtIndex(this.metadata, xx))
      }
      isFieldFullStateOnly(xx) {
        if (this.isFullStateOnly) return !0;
        const Hx = this.encDescriptor;
        return !!Hx.hasAnyFullStateOnly && (xx < 32 ? 0 !== (Hx.fullStateOnlyBitmask & 1 << xx) : ZH.hasFullStateOnlyAtIndex(this.metadata, xx))
      }
      isFieldStream(xx) {
        const Hx = this.encDescriptor;
        return !!Hx.hasAnyStream && (xx < 32 ? 0 !== (Hx.streamBitmask & 1 << xx) : ZH.hasStreamAtIndex(this.metadata, xx))
      }
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        this.ref = xx, this.refTarget = Hx;
        const Ox = xO(xx);
        this.encDescriptor = Ox, this.metadata = Ox.metadata;
        const rx = Ox.isSchema;
        if (this._isSchema = rx, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, rx) {
          const xx = this.metadata?.[ux] ?? 0;
          xx > 7 && (this.ops = new Uint8Array(xx + 1))
        } else this.collDirty = new Map
      }
      _opAt(xx) {
        const Hx = this.ops;
        if (void 0 !== Hx) return Hx[xx];
        const Ox = (3 & xx) << 3;
        return xx < 4 ? this.opsLow >>> Ox & 255 : this.opsHigh >>> Ox & 255
      }
      _opPut(xx, Hx) {
        const Ox = this.ops;
        if (void 0 !== Ox) return void(Ox[xx] = Hx);
        const rx = (3 & xx) << 3,
          Kx = ~(255 << rx);
        xx < 4 ? this.opsLow = this.opsLow & Kx | Hx << rx : this.opsHigh = this.opsHigh & Kx | Hx << rx
      }
      _markDirty(xx) {
        xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      record(xx, Hx) {
        if (this._isSchema) {
          const Ox = this._opAt(xx);
          0 === Ox ? this._opPut(xx, Hx) : (Ox === Kx.DELETE || Ox === Kx.ADD && Hx === Kx.DELETE_AND_ADD) && this._opPut(xx, Kx.DELETE_AND_ADD), this._markDirty(xx)
        } else {
          const Ox = this.collDirty,
            rx = Ox.get(xx);
          let hx;
          hx = void 0 === rx ? Hx : rx === Kx.DELETE || rx === Kx.ADD && Hx === Kx.DELETE_AND_ADD ? Kx.DELETE_AND_ADD : rx, Ox.set(xx, hx)
        }
      }
      recordDelete(xx, Hx) {
        this._isSchema ? (this._opPut(xx, Hx), this._markDirty(xx)) : this.collDirty.set(xx, Hx)
      }
      recordRaw(xx, Hx) {
        this._isSchema ? (this._opPut(xx, Hx), this._markDirty(xx)) : this.collDirty.set(xx, Hx)
      }
      recordPure(xx) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, xx])
      }
      operationAt(xx) {
        if (this._isSchema) {
          const Hx = this._opAt(xx);
          return 0 === Hx ? void 0 : Hx
        }
        return this.collDirty.get(xx)
      }
      setOperationAt(xx, Hx) {
        if (this._isSchema) this._opPut(xx, Hx);
        else {
          const Ox = this.collDirty;
          Ox.has(xx) && Ox.set(xx, Hx)
        }
      }
      forEach(xx) {
        this.forEachWithCtx(xx, WO)
      }
      forEachWithCtx(xx, Hx) {
        if (this._isSchema) {
          let Ox = this.dirtyLow,
            rx = this.dirtyHigh;
          const Kx = this.ops;
          if (void 0 !== Kx) {
            for (; 0 !== Ox;) {
              const rx = Ox & -Ox,
                hx = 31 - Math.clz32(rx);
              Ox ^= rx, Hx(xx, hx, Kx[hx])
            }
            for (; 0 !== rx;) {
              const Ox = rx & -rx,
                hx = 31 - Math.clz32(Ox) + 32;
              rx ^= Ox, Hx(xx, hx, Kx[hx])
            }
          } else {
            const rx = this.opsLow,
              Kx = this.opsHigh;
            for (; 0 !== Ox;) {
              const hx = Ox & -Ox,
                cx = 31 - Math.clz32(hx);
              Ox ^= hx, Hx(xx, cx, zO(rx, Kx, cx))
            }
          }
          return
        }
        const Ox = this.collDirty,
          rx = this.collPureOps;
        if (void 0 !== rx && rx.length > 0) {
          let Kx = 0,
            hx = 0;
          for (const [cx, Jx] of Ox) {
            for (; Kx < rx.length && rx[Kx][0] <= hx;) {
              const Ox = rx[Kx++][1];
              Hx(xx, -Ox, Ox)
            }
            Hx(xx, cx, Jx), hx++
          }
          for (; Kx < rx.length;) {
            const Ox = rx[Kx++][1];
            Hx(xx, -Ox, Ox)
          }
        } else
          for (const [Kx, hx] of Ox) Hx(xx, Kx, hx)
      }
      size() {
        return this._isSchema ? yH(this.dirtyLow) + yH(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(xx, Hx) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Ox = this.collDirty,
          rx = new Map,
          hx = !this.paused && !this.isFullStateOnly;
        if (xx > 0)
          for (const [Kx, cx] of Ox) Kx < xx && rx.set(Kx, cx);
        if (hx)
          for (let cx = 0; cx < Hx; cx++) rx.set(xx + cx, Kx.ADD);
        for (const [Kx, cx] of Ox) Kx >= xx && rx.set(Kx + Hx, cx);
        this.collDirty = rx, hx && this.root?.enqueueChangeTree(this)
      }
      removeAt(xx, Hx) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Ox = this.collDirty,
          rx = xx + Hx;
        let Kx = !1;
        for (const cx of Ox.keys())
          if (cx >= rx) {
            Kx = !0;
            break
          } if (!Kx) {
          for (let Hx = xx; Hx < rx; Hx++) Ox.delete(Hx);
          return
        }
        const hx = new Map;
        for (const [cx, Jx] of Ox) cx < xx ? hx.set(cx, Jx) : cx >= rx && hx.set(cx - Hx, Jx);
        this.collDirty = hx
      }
      unshift(xx) {
        this.insertAt(0, xx)
      }
      setRoot(xx) {
        ! function(xx, Hx) {
          xx.root = Hx;
          const Ox = Hx.add(xx);
          hO(xx, xx.parent, xx.parentIndex), Ox && AO(xx, Hx, fO)
        }(this, xx)
      }
      setParent(xx, Hx, Ox) {
        jO(this, xx, Hx, Ox)
      }
      forEachChild(xx) {
        AO(this, xx, NO)
      }
      forEachChildWithCtx(xx, Hx) {
        AO(this, xx, Hx)
      }
      forEachLive(xx) {
        KO(this, xx, rO)
      }
      forEachLiveWithCtx(xx, Hx) {
        KO(this, xx, Hx)
      }
      operation(xx) {
        this.paused || this.isFullStateOnly || (this.recordPure(xx), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(xx, Hx, Ox) {
        if (!this.paused && !this.isFieldFullStateOnly(xx)) {
          if (this.isFieldUnreliable(xx) && !this.isNew) {
            const rx = this.ensureUnreliableRecorder();
            return Ox ? rx.recordRaw(xx, Hx) : rx.record(xx, Hx), void this.root?.enqueueUnreliable(this)
          }
          Ox ? this.recordRaw(xx, Hx) : this.record(xx, Hx), this.root?.enqueueChangeTree(this)
        }
      }
      change(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.ADD;
        this._routeAndRecord(xx, Hx, !1)
      }
      indexedOperation(xx, Hx) {
        this._routeAndRecord(xx, Hx, !0)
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
        const Hx = this.paused;
        this.paused = !0;
        try {
          return xx()
        } finally {
          this.paused = Hx
        }
      }
      markDirty(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.ADD;
        const Ox = this.paused;
        this.paused = !1;
        try {
          this.change(xx, Hx)
        } finally {
          this.paused = Ox
        }
      }
      getValue(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[ix](xx, Hx)
      }
      delete(xx, Hx) {
        if (void 0 === xx) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${xx}'`)
          } catch (hK) {
            console.warn(hK)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(xx)) return this.getValue(xx);
        const Ox = this.isFieldUnreliable(xx) && !this.isNew;
        Ox ? this.ensureUnreliableRecorder().recordDelete(xx, Hx ?? Kx.DELETE) : this.recordDelete(xx, Hx ?? Kx.DELETE);
        const rx = this.getValue(xx);
        return rx && rx[jx] && this.root?.remove(rx[jx]), Ox ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), rx
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[fx]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[fx]?.()
      }
      discard() {
        this._isSchema || this.refTarget[fx]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const xx = xx => {
          if (xx < 0) return;
          const Hx = this.getValue(xx);
          Hx && Hx[jx] && Hx[jx].discardAll()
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
      addParent(xx, Hx) {
        ! function(xx, Hx, Ox) {
          if (xx.parentRef) {
            if (xx.parentRef[jx] === Hx[jx]) return void(xx._parentIndex = Ox);
            if (HO(xx, ((xx, Ox) => xx[jx] === Hx[jx]))) return void(xx._parentIndex = Ox)
          }
          void 0 === xx.parentRef ? (xx.parentRef = Hx, xx._parentIndex = Ox) : (xx.extraParents = {
            ref: xx.parentRef,
            index: xx._parentIndex,
            next: xx.extraParents
          }, xx.parentRef = Hx, xx._parentIndex = Ox)
        }(this, xx, Hx)
      }
      setParentIndex(xx, Hx) {
        ! function(xx, Hx, Ox) {
          if (void 0 !== xx.extraParents)
            if (xx.parentRef[jx] !== Hx[jx]) {
              for (let rx = xx.extraParents; void 0 !== rx; rx = rx.next)
                if (rx.ref[jx] === Hx[jx]) return void(rx.index = Ox)
            } else xx._parentIndex = Ox;
          else xx._parentIndex = Ox
        }(this, xx, Hx)
      }
      removeParent() {
        return function(xx, Hx) {
          if (xx.parentRef && xx.parentRef[jx] === Hx[jx]) return xx.extraParents ? (xx.parentRef = xx.extraParents.ref, xx._parentIndex = xx.extraParents.index, xx.extraParents = xx.extraParents.next) : (xx.parentRef = void 0, xx._parentIndex = void 0), !0;
          let Ox = xx.extraParents,
            rx = null;
          for (; Ox;) {
            if (Ox.ref[jx] === Hx[jx]) return rx ? rx.next = Ox.next : xx.extraParents = Ox.next, !0;
            rx = Ox, Ox = Ox.next
          }
          return void 0 === xx.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(xx) {
        return function(xx, Hx) {
          if (void 0 !== xx.parentRef && Hx(xx.parentRef, xx._parentIndex)) return {
            ref: xx.parentRef,
            index: xx._parentIndex
          };
          for (let Ox = xx.extraParents; void 0 !== Ox; Ox = Ox.next)
            if (Hx(Ox.ref, Ox.index)) return {
              ref: Ox.ref,
              index: Ox.index
            }
        }(this, xx)
      }
      hasParent(xx) {
        return HO(this, xx)
      }
      indexInParent(xx) {
        return function(xx, Hx) {
          if (xx.parentRef && xx.parentRef[jx] === Hx[jx]) return xx._parentIndex;
          for (let Ox = xx.extraParents; void 0 !== Ox; Ox = Ox.next)
            if (Ox.ref[jx] === Hx[jx]) return Ox.index
        }(this, xx)
      }
      getAllParents() {
        return function(xx) {
          const Hx = [];
          xx.parentRef && Hx.push({
            ref: xx.parentRef,
            index: xx._parentIndex
          });
          let Ox = xx.extraParents;
          for (; Ox;) Hx.push({
            ref: Ox.ref,
            index: Ox.index
          }), Ox = Ox.next;
          return Hx
        }(this)
      }
    }
    class MO {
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
        const Hx = this.ref;
        if (Hx[Nx]) {
          if ("string" !== typeof Hx[Nx])
            for (const [Ox, rx] of Hx.entries()) rx && xx(rx[jx], Hx._collectionIndexes?.[Ox] ?? Ox);
          return
        }
        const Ox = Hx.constructor,
          rx = Ox?.[Symbol.metadata];
        if (!rx) return;
        const Kx = rx[dx] ?? [];
        for (let hx = 0; hx < Kx.length; hx++) {
          const Ox = Kx[hx],
            cx = Hx[rx[Ox].name];
          cx && xx(cx[jx], Ox)
        }
      }
      forEachChildWithCtx(xx, Hx) {
        this.forEachChild(((Ox, rx) => Hx(xx, Ox, rx)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function QO(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
      var Ox;
      Object.defineProperty(xx, jx, {
        value: (Ox = Hx, new MO(Ox)),
        enumerable: !1,
        writable: !0
      })
    }

    function mO(xx, Hx, Ox, rx, hx, cx, tx) {
      void 0 !== tx ? tx(Hx, rx, cx) : "string" === typeof Ox ? HH[Ox]?.(Hx, rx, cx) : null != Ox[Symbol.metadata] ? (HH.number(Hx, rx[Jx], cx), (hx & Kx.ADD) === Kx.ADD && xx.tryEncodeTypeId(Hx, Ox, rx.constructor, cx)) : HH.number(Hx, rx[Jx], cx)
    }
    const sO = function(xx, Hx, Ox, rx, hx, cx, Jx, tx) {
        if (Hx[cx.offset++] = 255 & (rx | hx), hx === Kx.DELETE) return;
        const Sx = Ox.encDescriptor,
          Dx = Ox.ref,
          ox = Dx[Px][rx] ?? Dx[Sx.names[rx]];
        mO(xx, Hx, Sx.types[rx], ox, hx, cx, Sx.encoders[rx])
      },
      nO = function(xx, Hx, Ox, rx, hx, cx) {
        if (Hx[cx.offset++] = 255 & hx, HH.number(Hx, rx, cx), hx === Kx.DELETE) return;
        const Jx = Ox.ref;
        if ((hx & Kx.ADD) === Kx.ADD) {
          const xx = Jx.$indexes.get(rx);
          HH.string(Hx, xx, cx)
        }
        mO(xx, Hx, Jx[Nx], Jx[ix](rx), hx, cx)
      },
      lO = function(xx, Hx, Ox, rx, hx, cx) {
        if (Hx[cx.offset++] = 255 & hx, HH.number(Hx, rx, cx), hx === Kx.DELETE) return;
        const Jx = Ox.ref;
        mO(xx, Hx, Jx[Nx], Jx[ix](rx), hx, cx)
      },
      eO = function(xx, Hx, Ox, rx, hx, cx) {
        const Jx = Ox.ref;
        (hx & Kx.ADD) === Kx.ADD && "function" === typeof Jx.set ? nO(xx, Hx, Ox, rx, hx, cx) : lO(xx, Hx, Ox, rx, hx, cx)
      },
      pO = function(xx, Hx, Ox, rx, hx, cx, tx, Sx) {
        const Dx = Ox.refTarget,
          ox = Dx[Nx],
          Xx = "string" !== typeof ox;
        let Ix;
        if (Sx && Ox.isFiltered && Xx) {
          const xx = Dx.tmpItems[rx];
          if (!xx) return;
          if (Ix = xx[Jx], hx === Kx.DELETE) hx = Kx.DELETE_BY_REFID;
          else if ((hx & Kx.ADD) === Kx.ADD) hx = Kx.ADD_BY_REFID;
          else if ((hx & Kx.MOVE) === Kx.MOVE) return
        } else if (hx === Kx.DELETE && Xx) {
          const xx = Dx.tmpItems[rx];
          if (!xx) return;
          Ix = xx[Jx], hx = Kx.DELETE_BY_REFID
        } else Ix = rx;
        if (Hx[cx.offset++] = 255 & hx, HH.number(Hx, Ix, cx), hx === Kx.DELETE || hx === Kx.DELETE_BY_REFID) return;
        mO(xx, Hx, ox, Dx[ix](rx, tx), hx, cx)
      };

    function EO(xx, Hx, Ox, rx, hx, cx, tx) {
      const Sx = xx.resyncVisited;
      let Dx = Sx.get(xx.currentRefId);
      if (void 0 === Dx && Sx.set(xx.currentRefId, Dx = new Set), Dx.add(rx), void 0 !== hx && Ox === Kx.ADD && hx !== cx) {
        const Ox = hx[Jx];
        void 0 !== Ox && (xx.root.removeRef(Ox), tx?.push({
          ref: Hx,
          refId: xx.currentRefId,
          op: Kx.DELETE,
          dynamicIndex: rx,
          value: void 0,
          previousValue: hx
        }))
      }
    }

    function RO(xx, Hx, Ox, rx) {
      const Kx = Hx[Jx];
      if (void 0 === Kx || Ox.has(Kx)) return;
      Ox.add(Kx);
      const hx = Hx.constructor[Symbol.metadata],
        cx = hx?.[dx];
      if (void 0 === cx) return;
      const tx = hx[Qx];
      for (let Jx = 0; Jx < cx.length; Jx++) {
        const Kx = cx[Jx];
        if (void 0 !== tx && tx.includes(Kx)) continue;
        const Sx = hx[Kx],
          Dx = Hx[Sx.name];
        Dx && (Gr.is(Sx.type) ? RO(xx, Dx, Ox, rx) : UO(xx, Dx, Ox, rx))
      }
    }

    function UO(xx, Hx, Ox, rx) {
      const hx = Hx[Ax] ?? Hx,
        cx = hx[Jx];
      if (void 0 === cx || Ox.has(cx)) return;
      Ox.add(cx);
      const tx = xx.resyncVisited.get(cx);
      if (void 0 === tx) return;
      const Sx = xx.root;
      hx[Ix](tx, ((xx, Ox) => {
        rx?.push({
          ref: Hx,
          refId: cx,
          op: Kx.DELETE,
          dynamicIndex: Ox,
          value: void 0,
          previousValue: xx
        });
        const hx = xx?.[Jx];
        void 0 !== hx && Sx.removeRef(hx)
      }), (Hx => {
        Gr.isSchema(Hx) && RO(xx, Hx, Ox, rx)
      }))
    }
    const qO = 1,
      LO = 2,
      VO = 3,
      wO = 4,
      BO = 5;

    function ZO(xx, Hx, Ox, rx, hx, cx, tx, Sx, Dx) {
      const ox = xx.root;
      let ix;
      if ((Hx & Kx.DELETE) === Kx.DELETE) {
        const xx = hx?.[Jx];
        void 0 !== xx && ox.removeRef(xx), Hx !== Kx.DELETE_AND_ADD && Ox[Xx](rx), ix = void 0
      }
      if (Hx === Kx.DELETE);
      else if ("string" === typeof cx) ix = TH[cx](tx, Sx);
      else if (lH(cx)) ix = function(xx, Hx, Ox) {
        return pH(xx, (0, TH[xx.wire])(Hx, Ox))
      }(cx.quantized, tx, Sx);
      else if (Gr.is(cx)) {
        const Ox = TH.number(tx, Sx);
        if (ix = ox.refs.get(Ox), (Hx & Kx.ADD) === Kx.ADD) {
          const rx = xx.getInstanceType(tx, Sx, cx);
          ix || (ix = xx.createInstanceOfType(rx)), ox.addRef(Ox, ix, ix !== hx || Hx === Kx.DELETE_AND_ADD && ix === hx)
        }
      } else {
        const Ox = (Ix = Object.keys(cx)[0], aH[Ix]),
          rx = TH.number(tx, Sx);
        null !== xx.resyncVisited && function(xx, Hx) {
          const Ox = xx.resyncVisited;
          Ox.has(Hx) || Ox.set(Hx, new Set)
        }(xx, rx);
        const Xx = ox.refs.has(rx) ? hx || ox.refs.get(rx) : Ox.constructor.initializeForDecoder();
        if (ix = Xx.clone(!0), ix[Nx] = Object.values(cx)[0], hx) {
          let xx = hx[Jx];
          if (void 0 !== xx && rx !== xx) {
            (Hx & Kx.DELETE) !== Kx.DELETE && ox.removeRef(xx);
            const Ox = hx.entries();
            let rx;
            for (;
              (rx = Ox.next()) && !rx.done;) {
              const [Hx, Ox] = rx.value;
              "object" === typeof Ox && (xx = Ox[Jx]), Dx?.push({
                ref: hx,
                refId: xx,
                op: Kx.DELETE,
                field: Hx,
                value: void 0,
                previousValue: Ox
              })
            }
          }
        }
        ox.addRef(rx, ix, Xx !== hx || Hx === Kx.DELETE_AND_ADD && Xx === hx)
      }
      var Ix;
      return ix
    }
    const gO = function(xx, Hx, Ox, rx, Kx) {
        const hx = Hx[Ox.offset++],
          cx = rx.constructor[Symbol.metadata],
          Jx = hx >> 6 << 6,
          tx = hx % (Jx || 255),
          Sx = cx[tx];
        if (void 0 === Sx) return console.warn("@colyseus/schema: field not defined at", {
          index: tx,
          ref: rx.constructor.name,
          metadata: cx
        }), -1;
        const Dx = !0 === Sx.deprecated,
          ox = Dx ? void 0 : rx[ix](tx),
          Xx = ZO(xx, Jx, rx, tx, ox, Sx.type, Hx, Ox, Kx);
        Dx || (null !== Xx && void 0 !== Xx && (rx[Sx.name] = Xx), ox !== Xx && Kx?.push({
          ref: rx,
          refId: xx.currentRefId,
          op: Jx,
          field: Sx.name,
          value: Xx,
          previousValue: ox
        }))
      },
      CO = function(xx, Hx, Ox, rx, hx) {
        const cx = rx[Ax] ?? rx,
          Jx = Hx[Ox.offset++];
        if (Jx === Kx.CLEAR) return xx.removeChildRefs(cx, hx), void cx.clear();
        const tx = TH.number(Hx, Ox),
          Sx = cx[Nx],
          Dx = cx.constructor.COLLECTION_KIND;
        let ox;
        (Jx & Kx.ADD) === Kx.ADD ? Dx === qO ? (ox = TH.string(Hx, Ox), cx.setIndex(tx, ox)) : ox = tx : ox = cx.getIndex(tx);
        const Xx = cx[ix](tx),
          Ix = ZO(xx, Jx, rx, tx, Xx, Sx, Hx, Ox, hx);
        if (null !== xx.resyncVisited && EO(xx, rx, Jx, ox, Xx, Ix, hx), null !== Ix && void 0 !== Ix) switch (Dx) {
          case qO:
            cx.$items.set(ox, Ix);
            break;
          case LO:
            cx.$setAt(tx, Ix, null !== xx.resyncVisited && Jx === Kx.ADD ? Kx.REPLACE : Jx);
            break;
          case VO:
          case wO:
          case BO:
            cx.$items.has(tx) || (cx.$items.set(tx, Ix), "number" === typeof cx.$refId && tx >= cx.$refId && (cx.$refId = tx + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${cx.constructor?.name} \u2014 item at index ${tx} was not stored.`)
        }
        Xx !== Ix && hx?.push({
          ref: rx,
          refId: xx.currentRefId,
          op: Jx,
          dynamicIndex: ox,
          value: Ix,
          previousValue: Xx
        })
      },
      kO = function(xx, Hx, Ox, rx, hx) {
        const cx = rx[Ax] ?? rx;
        let Jx, tx = Hx[Ox.offset++];
        if (tx === Kx.CLEAR) return xx.removeChildRefs(cx, hx), void cx.clear();
        if (tx === Kx.REVERSE) return void cx.items.reverse();
        if (tx === Kx.DELETE_BY_REFID) {
          const tx = TH.number(Hx, Ox),
            Sx = xx.root.refs.get(tx);
          if (void 0 === Sx) return;
          if (xx.root.removeRef(tx), Jx = cx.findIndex((xx => xx === Sx)), -1 === Jx) return;
          return cx[Xx](Jx), void hx?.push({
            ref: rx,
            refId: xx.currentRefId,
            op: Kx.DELETE,
            dynamicIndex: Jx,
            value: void 0,
            previousValue: Sx
          })
        }
        if (tx === Kx.ADD_BY_REFID) {
          const rx = TH.number(Hx, Ox),
            Kx = xx.root.refs.get(rx);
          Kx && (Jx = cx.findIndex((xx => xx === Kx))), -1 !== Jx && void 0 !== Jx || (Jx = cx.length)
        } else Jx = TH.number(Hx, Ox);
        const Sx = cx[Nx];
        let Dx = Jx;
        const ox = cx.items[Jx],
          ix = ZO(xx, tx, rx, Jx, ox, Sx, Hx, Ox, hx);
        null !== xx.resyncVisited && EO(xx, rx, tx, Jx, ox, ix, hx), null !== ix && void 0 !== ix && ix !== ox && cx.$setAt(Jx, ix, null !== xx.resyncVisited && tx === Kx.ADD ? Kx.REPLACE : tx), ox !== ix && hx?.push({
          ref: rx,
          refId: xx.currentRefId,
          op: tx,
          dynamicIndex: Dx,
          value: ix,
          previousValue: ox
        })
      };
    class yO extends Error {}

    function vO(xx, Hx, Ox, rx) {
      if (!(xx instanceof Hx)) throw new yO(`a '${Hx.name}' was expected, but '${xx&&xx.constructor.name}' was provided in ${Ox.constructor.name}#${rx}`)
    }
    const xr = (xx, Hx) => {
        const Ox = xx.toString(),
          rx = Hx.toString();
        return Ox < rx ? -1 : Ox > rx ? 1 : 0
      },
      Hr = {
        get: (xx, Hx) => "symbol" === typeof Hx || isNaN(Hx) ? Reflect.get(xx, Hx) : xx.items[Hx],
        set: (xx, Hx, Ox) => {
          if ("symbol" !== typeof Hx && !isNaN(Hx)) {
            if (void 0 === Ox || null === Ox) xx.$deleteAt(Hx);
            else {
              let rx;
              if (Ox[jx]) {
                vO(Ox, xx[Nx], xx, Hx);
                const hx = xx.items[Hx];
                xx.isMovingItems ? (rx = xx.$wireIndex(Number(Hx)), void 0 !== hx ? Ox[jx].isNew ? xx[jx].indexedOperation(rx, Kx.MOVE_AND_ADD) : (xx[jx].getChange(rx) & Kx.DELETE) === Kx.DELETE ? xx[jx].indexedOperation(rx, Kx.DELETE_AND_MOVE) : xx[jx].indexedOperation(rx, Kx.MOVE) : Ox[jx].isNew && xx[jx].indexedOperation(rx, Kx.ADD), Ox[jx].setParent(xx, xx[jx].root, rx)) : rx = xx.$changeAt(Number(Hx), Ox), void 0 !== hx && hx[jx].root?.remove(hx[jx])
              } else rx = xx.$changeAt(Number(Hx), Ox);
              xx.items[Hx] = Ox, void 0 !== rx && (xx.tmpItems[rx] = Ox)
            }
            return !0
          }
          return Reflect.set(xx, Hx, Ox)
        },
        deleteProperty: (xx, Hx) => ("number" === typeof Hx ? xx.$deleteAt(Hx) : delete xx[Hx], !0),
        has: (xx, Hx) => "symbol" === typeof Hx || isNaN(Number(Hx)) ? Reflect.has(xx, Hx) : Reflect.has(xx.items, Hx)
      };
    class Or {
      [jx];
      [Jx];
      [Ax];
      [Nx];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Sx] = pO;
      static[Dx] = kO;
      static COLLECTION_KIND = LO;
      static[ox](xx, Hx, Ox) {
        if (!Ox) return !0;
        const rx = xx[Ax] ?? xx;
        return "string" === typeof rx[Nx] || Ox.isChangeTreeVisible(rx.tmpItems[Hx]?.[jx])
      }
      static is(xx) {
        return Array.isArray(xx) || void 0 !== xx.array
      }
      static from(xx) {
        return new Or(...Array.from(xx))
      }
      constructor() {
        this[Nx] = void 0, this[Ax] = this;
        const xx = new Proxy(this, Hr);
        return Object.defineProperty(this, jx, {
          value: new bO(xx, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), xx
      }
      static initializeForDecoder() {
        const xx = Object.create(Or.prototype);
        xx.items = [], xx.isMovingItems = !1, xx._needsCompaction = !1, xx[Nx] = void 0, xx[Ax] = xx;
        const Hx = new Proxy(xx, Hr);
        return QO(xx, Hx), Hx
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
        const xx = this[Ax],
          Hx = xx.items,
          Ox = xx.tmpItems,
          rx = xx[jx],
          hx = xx[Nx];
        let cx = Ox.length;
        for (let Jx = 0, tx = arguments.length; Jx < tx; Jx++, cx++) {
          const tx = Jx < 0 || arguments.length <= Jx ? void 0 : arguments[Jx];
          if (void 0 === tx || null === tx) return;
          "object" === typeof tx && hx && vO(tx, hx, xx, Jx), rx.indexedOperation(cx, Kx.ADD), Hx.push(tx), Ox.push(tx), tx[jx]?.setParent(this, rx.root, cx)
        }
        return cx
      }
      pop() {
        const xx = this[Ax],
          Hx = xx.tmpItems,
          Ox = xx.deletedIndexes;
        let rx = -1;
        for (let hx = Hx.length - 1; hx >= 0; hx--)
          if (!0 !== Ox[hx]) {
            rx = hx;
            break
          } if (rx < 0) return;
        const Kx = xx.$isUnsentAdd(rx);
        return xx[jx].delete(rx), Kx ? xx.$cancelAdd(rx) : Ox[rx] = !0, xx.items.pop()
      }
      at(xx) {
        return xx < 0 && (xx += this.length), this.items[xx]
      }
      $wireIndex(xx) {
        const Hx = this.deletedIndexes;
        if (0 === Hx.length) return xx;
        const Ox = this.tmpItems;
        let rx = 0;
        for (let Kx = 0; Kx < Ox.length; Kx++)
          if (!0 !== Hx[Kx]) {
            if (rx === xx) return Kx;
            rx++
          } return Ox.length + (xx - rx)
      }
      $isUnsentAdd(xx) {
        const Hx = this[jx];
        return 0 === (576 & Hx.flags) && !Hx.paused && "string" !== typeof this[Nx] && Hx.operationAt(xx) === Kx.ADD
      }
      $cancelAdd(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ox = this[jx],
          rx = this.tmpItems[xx];
        this.tmpItems.splice(xx, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(xx, 1), Ox.removeAt(xx, 1);
        const Kx = rx?.[jx];
        void 0 !== Kx && void 0 === Kx.root && Kx.removeParent(this), Hx && this.$reindexChildren(xx)
      }
      $reindexChildren(xx, Hx) {
        if (!this[jx].hasFilteredFields) return;
        if ("string" === typeof this[Nx]) return;
        const Ox = this.tmpItems,
          rx = Ox.length;
        if (void 0 !== Hx)
          for (; xx < rx && Ox[xx] === Hx[xx];) xx++;
        for (let Kx = xx; Kx < rx; Kx++) Ox[Kx]?.[jx]?.setParentIndex(this, Kx)
      }
      $changeAt(xx, Hx) {
        if (void 0 === Hx || null === Hx) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[xx] === Hx) return;
        const Ox = void 0 !== this.items[xx] ? "object" === typeof Hx ? Kx.DELETE_AND_ADD : Kx.REPLACE : Kx.ADD,
          rx = this.$wireIndex(xx),
          hx = this[jx];
        return hx.change(rx, Ox), Hx[jx]?.setParent(this, hx.root, rx), rx
      }
      $deleteAt(xx, Hx) {
        this[jx].delete(this.$wireIndex(xx), Hx)
      }
      $setAt(xx, Hx, Ox) {
        Ox === Kx.ADD && void 0 !== this.items[xx] ? this.items.splice(xx, 0, Hx) : Ox === Kx.DELETE_AND_MOVE ? (this.items.splice(xx, 1), this.items[xx] = Hx) : (xx > this.items.length && (this._needsCompaction = !0), this.items[xx] = Hx)
      }
      clear() {
        const xx = this[Ax];
        if (0 === xx.items.length) return;
        const Hx = xx[jx];
        Hx.forEachChild(((xx, Ox) => {
          Hx.root?.remove(xx)
        })), Hx.discard(), Hx.operation(Kx.CLEAR), xx.items.length = 0, xx.tmpItems.length = 0
      } [Tx]() {
        const xx = this[Ax] ?? this,
          Hx = xx[jx];
        if (Hx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Ox = xx.items;
        for (let rx = 0; rx < Ox.length; rx++) Ox[rx]?.[Tx]?.();
        xx.items.length = 0, xx.tmpItems.length = 0, xx.deletedIndexes.length = 0, Hx.recycle(), xx[Jx] = void 0
      }
      concat() {
        return new Or(...this.items.concat(...arguments))
      }
      join(xx) {
        return this.items.join(xx)
      }
      reverse() {
        const xx = this[Ax],
          Hx = xx[jx];
        if (Hx.has() || xx.deletedIndexes.length > 0) {
          const Hx = xx.items.slice().reverse();
          return this.clear(), this.push(...Hx), this
        }
        return Hx.operation(Kx.REVERSE), xx.items.reverse(), xx.tmpItems.reverse(), xx.$reindexChildren(0), this
      }
      shift() {
        const xx = this[Ax],
          Hx = xx.items;
        if (0 === Hx.length) return;
        const Ox = xx[jx],
          rx = xx.deletedIndexes;
        let hx = 0;
        for (; !0 === rx[hx];) hx++;
        const cx = xx.$isUnsentAdd(hx);
        return Ox.delete(hx, Kx.DELETE), cx ? xx.$cancelAdd(hx) : rx[hx] = !0, Hx.shift()
      }
      slice(xx, Hx) {
        const Ox = new Or;
        return Ox.push(...this.items.slice(xx, Hx)), Ox
      }
      sort() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xr;
        const Hx = this[Ax];
        Hx.isMovingItems = !0;
        const Ox = Hx[jx];
        return Hx.items.sort(xx).forEach(((xx, Hx) => Ox.change(Hx, Kx.REPLACE))), Hx.tmpItems.sort(xx), Hx.$reindexChildren(0), Hx.isMovingItems = !1, this
      }
      splice(xx, Hx) {
        const Ox = this[Ax],
          rx = Ox[jx],
          hx = Ox.items,
          cx = Ox.tmpItems,
          Jx = Ox.deletedIndexes,
          tx = hx.length,
          Sx = cx.length;
        for (var Dx = arguments.length, ox = new Array(Dx > 2 ? Dx - 2 : 0), ix = 2; ix < Dx; ix++) ox[ix - 2] = arguments[ix];
        const Xx = ox.length,
          Ix = [];
        for (let Kx = 0; Kx < Sx; Kx++) !0 !== Jx[Kx] && Ix.push(Kx);
        let Nx;
        if (tx > xx) {
          void 0 === Hx && (Hx = tx - xx);
          for (let hx = xx; hx < xx + Hx; hx++) {
            const xx = Ix[hx],
              Hx = Ox.$isUnsentAdd(xx);
            rx.delete(xx, Kx.DELETE), Hx ? (Nx ??= []).push(xx) : Jx[xx] = !0
          }
        } else Hx = 0;
        if (Xx > 0) {
          const hx = Ix[xx] ?? tx,
            Sx = Math.min(Xx, Hx);
          for (let xx = 0; xx < Sx; xx++) {
            const Hx = hx + xx;
            let Ox;
            const tx = void 0 !== Nx ? Nx.indexOf(Hx) : -1; - 1 !== tx ? (Nx.splice(tx, 1), Ox = Kx.ADD) : Ox = Jx[Hx] ? Kx.DELETE_AND_ADD : Kx.ADD, rx.indexedOperation(Hx, Ox), cx[Hx] = ox[xx], Jx[Hx] = !1, ox[xx][jx]?.setParent(this, rx.root, Hx)
          }
          const Dx = Xx - Sx;
          if (Dx > 0) {
            const xx = hx + Sx;
            rx.insertAt(xx, Dx);
            for (let Hx = 0; Hx < Dx; Hx++) ox[Sx + Hx][jx]?.setParent(this, rx.root, xx + Hx);
            Jx.length > 0 && Jx.splice(xx, 0, ...new Array(Dx).fill(!1)), cx.splice(xx, 0, ...ox.slice(Sx)), Ox.$reindexChildren(xx + Dx)
          }
        }
        if (void 0 !== Nx && Nx.length > 0) {
          for (let xx = Nx.length - 1; xx >= 0; xx--) Ox.$cancelAdd(Nx[xx], !1);
          Ox.$reindexChildren(Nx[0])
        }
        return rx.root?.enqueueChangeTree(rx), hx.splice(xx, Hx, ...ox)
      }
      unshift() {
        const xx = this[Ax],
          Hx = xx[jx];
        Hx.unshift(arguments.length);
        for (let rx = 0; rx < arguments.length; rx++)(rx < 0 || arguments.length <= rx ? void 0 : arguments[rx])?.[jx]?.setParent(this, Hx.root, rx);
        const Ox = xx.deletedIndexes;
        return Ox.length > 0 && Ox.unshift(...new Array(arguments.length).fill(!1)), xx.tmpItems.unshift(...arguments), xx.$reindexChildren(arguments.length), xx.items.unshift(...arguments)
      }
      indexOf(xx, Hx) {
        return this.items.indexOf(xx, Hx)
      }
      lastIndexOf(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(xx, Hx)
      }
      every(xx, Hx) {
        return this.items.every(xx, Hx)
      }
      some(xx, Hx) {
        return this.items.some(xx, Hx)
      }
      forEach(xx, Hx) {
        return this.items.forEach(xx, Hx)
      }
      map(xx, Hx) {
        return this.items.map(xx, Hx)
      }
      filter(xx, Hx) {
        return this.items.filter(xx, Hx)
      }
      reduce(xx, Hx) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(xx, Hx) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(xx, Hx) {
        return this.items.find(xx, Hx)
      }
      findIndex(xx, Hx) {
        return this.items.findIndex(xx, Hx)
      }
      fill(xx, Hx, Ox) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(xx, Hx, Ox) {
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
        return Or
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
      includes(xx, Hx) {
        return this.items.includes(xx, Hx)
      }
      flatMap(xx, Hx) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(xx) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(xx, Hx) {
        const Ox = this.items.slice();
        return xx < 0 && (xx += this.length), Ox[xx] = Hx, new Or(...Ox)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(xx) {
        return this.items.slice().sort(xx)
      }
      toSpliced(xx, Hx) {
        for (var Ox = arguments.length, rx = new Array(Ox > 2 ? Ox - 2 : 0), Kx = 2; Kx < Ox; Kx++) rx[Kx - 2] = arguments[Kx];
        const hx = this.items.slice();
        return hx.splice.apply(hx, arguments), hx
      }
      shuffle() {
        return this.move((xx => {
          let Hx = this.items.length;
          for (; 0 != Hx;) {
            let xx = Math.floor(Math.random() * Hx);
            Hx--, [this[Hx], this[xx]] = [this[xx], this[Hx]]
          }
        }))
      }
      move(xx) {
        return this.isMovingItems = !0, xx(this), this.isMovingItems = !1, this
      } [ix](xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this[Ax] ?? this;
        return Hx || Ox.deletedIndexes[xx] ? Ox.items[xx] : Ox.tmpItems[xx] || Ox.items[xx]
      } [Xx](xx) {
        const Hx = this[Ax] ?? this;
        Hx.items[xx] = void 0, Hx._needsCompaction = !0
      } [fx]() {
        const xx = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, xx), this.deletedIndexes.length = 0)
      } [ax]() {
        const xx = this[Ax] ?? this;
        xx._needsCompaction && (xx._needsCompaction = !1, xx.items = xx.items.filter((xx => void 0 !== xx)))
      } [Ix](xx, Hx, Ox) {
        const rx = this[Ax] ?? this,
          Kx = rx.items;
        let hx = !1;
        for (let cx = 0; cx < Kx.length; cx++) {
          const Jx = Kx[cx];
          xx.has(cx) ? Ox(Jx) : (hx = !0, Hx(Jx, cx), rx[Xx](cx))
        }
        hx && rx[ax]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((xx => "function" === typeof xx.toJSON ? xx.toJSON() : xx))
      }
      clone(xx) {
        let Hx;
        return xx ? (Hx = new Or, Hx.push(...this.items)) : Hx = new Or(...this.map((xx => xx[jx] ? xx.clone() : xx))), Hx
      }
    }
    zH("array", {
      constructor: Or
    });
    class rr {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(xx) {
        const Hx = this.indexByKey[xx];
        return void 0 === Hx ? void 0 : Hx
      }
      assign(xx) {
        const Hx = this.nextIndex++;
        return this.indexByKey[xx] = Hx, this.keyByIndex.set(Hx, xx), Hx
      }
      snapshot(xx, Hx) {
        (this.snapshots ??= new Map).set(xx, Hx)
      }
      forgetSnapshot(xx) {
        this.snapshots?.delete(xx)
      }
      snapshotAt(xx) {
        return this.snapshots?.get(xx)
      }
      setIndex(xx, Hx) {
        this.keyByIndex.set(xx, Hx), this.indexByKey[Hx] = xx
      }
      keyOf(xx) {
        return this.keyByIndex.get(xx)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [xx] of this.snapshots) {
            const Hx = this.keyByIndex.get(xx);
            void 0 !== Hx && (delete this.indexByKey[Hx], this.keyByIndex.delete(xx))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Kr {
      [jx];
      [Jx];
      childType;
      [Nx];
      $items = new Map;
      journal = new rr;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= FH()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= FH()).priority = xx
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Sx] = nO;
      static[Dx] = CO;
      static COLLECTION_KIND = qO;
      static[ox](xx, Hx, Ox) {
        if (!Ox || "string" === typeof xx[Nx]) return !0;
        const rx = xx[ix](Hx) ?? xx.journal.snapshotAt(Hx);
        return Ox.isChangeTreeVisible(rx[jx])
      }
      static is(xx) {
        return void 0 !== xx.map
      }
      constructor(xx) {
        if (Object.defineProperty(this, jx, {
            value: new bO(this),
            enumerable: !1,
            writable: !0
          }), this[Nx] = void 0, xx)
          if (xx instanceof Map || xx instanceof Kr) xx.forEach(((xx, Hx) => this.set(Hx, xx)));
          else
            for (const Hx in xx) this.set(Hx, xx[Hx])
      }
      static initializeForDecoder() {
        const xx = Object.create(Kr.prototype);
        return xx.$items = new Map, xx.journal = new rr, xx[Nx] = void 0, QO(xx), xx
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Kr
      }
      set(xx, Hx) {
        if (void 0 === Hx || null === Hx) throw new Error(`MapSchema#set('${xx}', ${Hx}): trying to set ${Hx} value on '${xx}'.`);
        "object" === typeof Hx && this[Nx] && vO(Hx, this[Nx], this, xx), xx = xx.toString();
        const Ox = this[jx],
          rx = void 0 !== Hx[jx],
          hx = this.journal;
        let cx, Jx = hx.indexOf(xx);
        if (void 0 !== Jx) {
          cx = Kx.REPLACE;
          const Ox = this.$items.get(xx);
          if (Ox === Hx) return;
          rx && (cx = Kx.DELETE_AND_ADD, void 0 !== Ox && Ox[jx].root?.remove(Ox[jx])), void 0 !== hx.snapshotAt(Jx) && hx.forgetSnapshot(Jx)
        } else Jx = hx.assign(xx), cx = Kx.ADD;
        return this.$items.set(xx, Hx), cx === Kx.ADD && Ox.isStreamCollection ? void 0 !== Ox.root && dH(this, Ox.root, Jx) : Ox.change(Jx, cx), rx && Hx[jx].setParent(this, Ox.root, Jx), this
      }
      get(xx) {
        return this.$items.get(xx)
      }
      getOrInsert(xx, Hx) {
        return this.$items.has(xx) ? this.$items.get(xx) : (this.set(xx, Hx), Hx)
      }
      getOrInsertComputed(xx, Hx) {
        if (this.$items.has(xx)) return this.$items.get(xx);
        const Ox = Hx(xx);
        return this.set(xx, Ox), Ox
      }
      delete(xx) {
        if (!this.$items.has(xx)) return !1;
        const Hx = this.journal.indexOf(xx),
          Ox = this.$items.get(xx),
          rx = this[jx];
        if (rx.isStreamCollection) {
          const Kx = rx.root;
          let hx = !1;
          return void 0 !== Kx && (hx = GH(this, Kx, this[Jx], Hx)), void 0 !== Ox?.[jx] && Kx?.remove(Ox[jx]), this.$items.delete(xx), hx || this.journal.snapshot(Hx, Ox), !0
        }
        return this.journal.snapshot(Hx, Ox), rx.delete(Hx), this.$items.delete(xx)
      }
      clear() {
        const xx = this[jx];
        xx.discard(), xx.forEachChild(((Hx, Ox) => {
          xx.root?.remove(Hx)
        })), this.journal.reset(), this.$items.clear(), xx.operation(Kx.CLEAR)
      } [Tx]() {
        const xx = this[jx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[Tx]?.())), this.$items.clear(), this.journal.reset(), xx.recycle(), this[Jx] = void 0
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
      setIndex(xx, Hx) {
        this.journal.setIndex(xx, Hx)
      }
      getIndex(xx) {
        return this.journal.keyOf(xx)
      } [ix](xx) {
        const Hx = this.journal.keyOf(xx);
        return void 0 !== Hx ? this.$items.get(Hx) : void 0
      } [Xx](xx) {
        const Hx = this.journal.keyOf(xx);
        void 0 !== Hx && (this.$items.delete(Hx), this.journal.keyByIndex.delete(xx))
      } [Ix](xx, Hx, Ox) {
        let rx = null;
        if (this.$items.forEach(((Kx, hx) => {
            xx.has(hx) ? Ox(Kx) : ((rx ??= new Set).add(hx), Hx(Kx, hx))
          })), null !== rx) {
          rx.forEach((xx => {
            this.$items.delete(xx), delete this.journal.indexByKey[xx]
          }));
          const xx = [];
          this.journal.keyByIndex.forEach(((Hx, Ox) => {
            rx.has(Hx) && xx.push(Ox)
          }));
          for (let Hx = 0; Hx < xx.length; Hx++) this.journal.keyByIndex.delete(xx[Hx])
        }
      } [fx]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(xx) {
        mH(this, xx)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (xx => {
          let [Hx, Ox] = xx;
          return [Hx, "function" === typeof Ox.toJSON ? Ox.toJSON() : Ox]
        })))
      }
      clone(xx) {
        let Hx;
        return xx ? Hx = Object.assign(new Kr, this) : (Hx = new Kr, this.forEach(((xx, Ox) => {
          xx[jx] ? Hx.set(Ox, xx.clone()) : Hx.set(Ox, xx)
        }))), Hx
      }
    }
    zH("map", {
      constructor: Kr
    });
    class hr {
      [jx];
      [Jx];
      [Nx];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= FH()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= FH()).priority = xx
      }
      static[Sx] = lO;
      static[Dx] = CO;
      static COLLECTION_KIND = wO;
      static[ox](xx, Hx, Ox) {
        return !Ox || "string" === typeof xx[Nx] || Ox.isChangeTreeVisible((xx[ix](Hx) ?? xx.deletedItems[Hx])[jx])
      }
      static is(xx) {
        return void 0 !== xx.collection
      }
      constructor(xx) {
        Object.defineProperty(this, jx, {
          value: new bO(this),
          enumerable: !1,
          writable: !0
        }), this[Nx] = void 0, xx && xx.forEach((xx => this.add(xx)))
      }
      static initializeForDecoder() {
        const xx = Object.create(hr.prototype);
        return xx.$items = new Map, xx.deletedItems = {}, xx.$refId = 0, xx[Nx] = void 0, QO(xx), xx
      }
      add(xx) {
        const Hx = this.$refId++,
          Ox = this[jx];
        return this.$items.set(Hx, xx), Ox.isStreamCollection ? void 0 !== Ox.root && dH(this, Ox.root, Hx) : Ox.change(Hx), void 0 !== xx[jx] && xx[jx].setParent(this, Ox.root, Hx), Hx
      }
      at(xx) {
        const Hx = Array.from(this.$items.keys())[xx];
        return this.$items.get(Hx)
      }
      entries() {
        return this.$items.entries()
      }
      delete(xx) {
        const Hx = this.$items.entries();
        let Ox, rx;
        for (;
          (rx = Hx.next()) && !rx.done;)
          if (xx === rx.value[1]) {
            Ox = rx.value[0];
            break
          } if (void 0 === Ox) return !1;
        const Kx = this[jx];
        if (Kx.isStreamCollection) {
          const xx = Kx.root,
            Hx = this.$items.get(Ox);
          return void 0 !== xx && GH(this, xx, this[Jx], Ox), void 0 !== Hx?.[jx] && xx?.remove(Hx[jx]), this.deletedItems[Ox] = Hx, this.$items.delete(Ox)
        }
        return this.deletedItems[Ox] = Kx.delete(Ox), this.$items.delete(Ox)
      }
      clear() {
        const xx = this[jx];
        xx.discard(), xx.forEachChild(((Hx, Ox) => {
          xx.root?.remove(Hx)
        })), this.$items.clear(), xx.operation(Kx.CLEAR)
      } [Tx]() {
        const xx = this[jx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[Tx]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, xx.recycle(), this[Jx] = void 0
      }
      has(xx) {
        return Array.from(this.$items.values()).some((Hx => Hx === xx))
      }
      forEach(xx) {
        this.$items.forEach(((Hx, Ox, rx) => xx(Hx, Ox, this)))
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
      setIndex(xx, Hx) {}
      getIndex(xx) {
        return xx
      } [ix](xx) {
        return this.$items.get(xx)
      } [Xx](xx) {
        this.$items.delete(xx)
      } [Ix](xx, Hx, Ox) {
        let rx = null;
        if (this.$items.forEach(((Kx, hx) => {
            xx.has(hx) ? Ox(Kx) : ((rx ??= []).push(hx), Hx(Kx, hx))
          })), null !== rx)
          for (let Kx = 0; Kx < rx.length; Kx++) this[Xx](rx[Kx])
      } [fx]() {
        for (const xx in this.deletedItems) delete this.deletedItems[xx]
      }
      _dropView(xx) {
        mH(this, xx)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach(((Hx, Ox) => {
          xx.push("function" === typeof Hx.toJSON ? Hx.toJSON() : Hx)
        })), xx
      }
      clone(xx) {
        let Hx;
        return xx ? Hx = Object.assign(new hr, this) : (Hx = new hr, this.forEach((xx => {
          xx[jx] ? Hx.add(xx.clone()) : Hx.add(xx)
        }))), Hx
      }
    }
    zH("collection", {
      constructor: hr
    });
    class cr {
      [jx];
      [Jx];
      [Nx];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= FH()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= FH()).priority = xx
      }
      static[Sx] = lO;
      static[Dx] = CO;
      static COLLECTION_KIND = VO;
      static[ox](xx, Hx, Ox) {
        return !Ox || "string" === typeof xx[Nx] || Ox.isVisible((xx[ix](Hx) ?? xx.deletedItems[Hx])[jx])
      }
      static is(xx) {
        return void 0 !== xx.set
      }
      constructor(xx) {
        Object.defineProperty(this, jx, {
          value: new bO(this),
          enumerable: !1,
          writable: !0
        }), this[Nx] = void 0, xx && xx.forEach((xx => this.add(xx)))
      }
      static initializeForDecoder() {
        const xx = Object.create(cr.prototype);
        return xx.$items = new Map, xx.deletedItems = {}, xx.$refId = 0, xx[Nx] = void 0, QO(xx), xx
      }
      add(xx) {
        if (this.has(xx)) return !1;
        const Hx = this.$refId++,
          Ox = this[jx];
        return this.$items.set(Hx, xx), Ox.isStreamCollection ? void 0 !== Ox.root && dH(this, Ox.root, Hx) : Ox.change(Hx, Kx.ADD), void 0 !== xx[jx] && xx[jx].setParent(this, Ox.root, Hx), Hx
      }
      entries() {
        return this.$items.entries()
      }
      delete(xx) {
        const Hx = this.$items.entries();
        let Ox, rx;
        for (;
          (rx = Hx.next()) && !rx.done;)
          if (xx === rx.value[1]) {
            Ox = rx.value[0];
            break
          } if (void 0 === Ox) return !1;
        const Kx = this[jx];
        if (Kx.isStreamCollection) {
          const xx = Kx.root,
            Hx = this.$items.get(Ox);
          return void 0 !== xx && GH(this, xx, this[Jx], Ox), void 0 !== Hx?.[jx] && xx?.remove(Hx[jx]), this.deletedItems[Ox] = Hx, this.$items.delete(Ox)
        }
        return this.deletedItems[Ox] = Kx.delete(Ox), this.$items.delete(Ox)
      }
      clear() {
        const xx = this[jx];
        xx.discard(), this.$items.clear(), xx.operation(Kx.CLEAR)
      } [Tx]() {
        const xx = this[jx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[Tx]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, xx.recycle(), this[Jx] = void 0
      }
      has(xx) {
        const Hx = this.$items.values();
        let Ox, rx = !1;
        for (;
          (Ox = Hx.next()) && !Ox.done;)
          if (xx === Ox.value) {
            rx = !0;
            break
          } return rx
      }
      forEach(xx) {
        this.$items.forEach(((Hx, Ox, rx) => xx(Hx, Ox, this)))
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
      setIndex(xx, Hx) {}
      getIndex(xx) {
        return xx
      } [ix](xx) {
        return this.$items.get(xx)
      } [Xx](xx) {
        this.$items.delete(xx)
      } [Ix](xx, Hx, Ox) {
        let rx = null;
        if (this.$items.forEach(((Kx, hx) => {
            xx.has(hx) ? Ox(Kx) : ((rx ??= []).push(hx), Hx(Kx, hx))
          })), null !== rx)
          for (let Kx = 0; Kx < rx.length; Kx++) this[Xx](rx[Kx])
      } [fx]() {
        for (const xx in this.deletedItems) delete this.deletedItems[xx]
      }
      _dropView(xx) {
        mH(this, xx)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach(((Hx, Ox) => {
          xx.push("function" === typeof Hx.toJSON ? Hx.toJSON() : Hx)
        })), xx
      }
      clone(xx) {
        let Hx;
        return xx ? Hx = Object.assign(new cr, this) : (Hx = new cr, this.forEach((xx => {
          xx[jx] ? Hx.add(xx.clone()) : Hx.add(xx)
        }))), Hx
      }
    }
    zH("set", {
      constructor: cr
    });
    class Jr {
      [jx];
      [Jx];
      [Nx];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= FH()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= FH()).priority = xx
      }
      static $isStream = !0;
      static[Sx] = lO;
      static[Dx] = CO;
      static COLLECTION_KIND = BO;
      static[ox](xx, Hx, Ox) {
        if (!Ox) return !0;
        const rx = xx[ix](Hx);
        return void 0 !== rx && Ox.isVisible(rx[jx])
      }
      static is(xx) {
        return xx && void 0 !== xx.stream
      }
      constructor() {
        Object.defineProperty(this, jx, {
          value: new bO(this),
          enumerable: !1,
          writable: !0
        }), this[Nx] = void 0
      }
      static initializeForDecoder() {
        const xx = Object.create(Jr.prototype);
        return xx.$items = new Map, xx.$nextPosition = 0, xx._itemIndex = new Map, xx[Nx] = void 0, QO(xx), xx
      }
      add(xx) {
        if (this._itemIndex.has(xx)) return -1;
        const Hx = this.$nextPosition++;
        this.$items.set(Hx, xx), this._itemIndex.set(xx, Hx);
        const Ox = this[jx].root;
        return void 0 !== xx[jx] && xx[jx].setParent(this, Ox, Hx), void 0 !== Ox && dH(this, Ox, Hx), Hx
      }
      remove(xx) {
        const Hx = this._itemIndex.get(xx);
        if (void 0 === Hx) return !1;
        this._itemIndex.delete(xx), this.$items.delete(Hx);
        const Ox = this[jx].root;
        return void 0 !== Ox && (GH(this, Ox, this[Jx], Hx), void 0 !== xx[jx] && Ox.remove(xx[jx])), !0
      }
      has(xx) {
        return this._itemIndex.has(xx)
      }
      clear() {
        const xx = this[jx].root;
        if (void 0 !== xx) {
          ! function(xx, Hx, Ox) {
            const rx = xx._stream;
            if (void 0 !== rx) {
              rx.broadcastPending.clear();
              for (const xx of rx.sentBroadcast) rx.broadcastDeletes.add(xx);
              rx.sentBroadcast.clear(), Hx.forEachActiveView((xx => {
                rx.pendingByView.get(xx.id)?.clear();
                const Hx = rx.sentByView.get(xx.id);
                if (void 0 !== Hx && Hx.size > 0) {
                  let rx = xx.changes.get(Ox);
                  void 0 === rx && (rx = new Map, xx.changes.set(Ox, rx));
                  for (const xx of Hx) rx.set(xx, Kx.DELETE);
                  Hx.clear()
                }
              }))
            }
          }(this, xx, this[Jx]);
          for (const Hx of this.$items.values()) void 0 !== Hx[jx] && xx.remove(Hx[jx])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(xx) {
        for (const [Hx, Ox] of this.$items) xx(Ox, Hx, this)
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
      setIndex(xx, Hx) {}
      getIndex(xx) {
        return xx
      } [ix](xx) {
        return this.$items.get(xx)
      } [Xx](xx) {
        const Hx = this.$items.get(xx);
        void 0 !== Hx && (this._itemIndex.delete(Hx), this.$items.delete(xx))
      } [Ix]() {} [fx]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach((Hx => {
          xx.push("function" === typeof Hx?.toJSON ? Hx.toJSON() : Hx)
        })), xx
      }
      clone(xx) {
        if (xx) {
          return Object.assign(new Jr, this)
        }
        const Hx = new Jr;
        return Hx.maxPerTick = this.maxPerTick, this.forEach((xx => {
          Hx.add("function" === typeof xx?.clone ? xx.clone() : xx)
        })), Hx
      }
      _dropView(xx) {
        mH(this, xx)
      }
      _unregister() {}
    }
    zH("stream", {
      constructor: Jr
    });
    class tr {
      [zx] = !0;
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
        if (xx && "object" === typeof xx && void 0 !== xx.array) throw new Error(YH);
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

    function Sr(xx) {
      return null != xx && !0 === xx[zx]
    }

    function Dr(xx) {
      return () => new tr(xx)
    }

    function or(xx) {
      if (Sr(xx)) {
        const Hx = xx._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Hx?`use the type name instead: t.array("${Hx}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return xx
    }

    function ir(xx) {
      return new tr({
        quantized: nH(xx)
      })
    }
    const Xr = Object.freeze({
        string: Dr("string"),
        number: Dr("number"),
        boolean: Dr("boolean"),
        int8: Dr("int8"),
        uint8: Dr("uint8"),
        int16: Dr("int16"),
        uint16: Dr("uint16"),
        int32: Dr("int32"),
        uint32: Dr("uint32"),
        int64: Dr("int64"),
        uint64: Dr("uint64"),
        float32: Dr("float32"),
        float64: Dr("float64"),
        bigint64: Dr("bigint64"),
        biguint64: Dr("biguint64"),
        ref: xx => new tr(xx),
        array: xx => new tr({
          array: or(xx)
        }),
        map: xx => new tr({
          map: or(xx)
        }),
        set: xx => new tr({
          set: or(xx)
        }),
        collection: xx => new tr({
          collection: or(xx)
        }),
        stream: xx => {
          const Hx = new tr({
            stream: or(xx)
          });
          return Hx._stream = !0, Hx
        },
        quantized: ir,
        angle: xx => ir({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: xx?.bits ?? 16
        })
      }),
      Ir = -1;

    function jr(xx) {
      return RH.register(xx), xx
    }

    function Nr() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ir;
      return function(Hx, Ox) {
        const rx = ZH.initialize(Hx.constructor);
        ZH.setTag(rx, Ox, xx)
      }
    }

    function Ar(xx, Hx) {
      const Ox = ZH.initialize(xx.constructor);
      ZH.setUnreliable(Ox, Hx)
    }

    function fr(xx, Hx) {
      const Ox = ZH.initialize(xx.constructor);
      ZH.setPatchOnly(Ox, Hx)
    }

    function Tr(xx, Hx) {
      const Ox = ZH.initialize(xx.constructor);
      ZH.setFullStateOnly(Ox, Hx)
    }

    function ar(xx, Hx) {
      return function(Ox, rx) {
        const Kx = Ox.constructor;
        if (!xx) throw new Error(`${Kx.name}: @type() reference provided for "${rx}" is undefined. Make sure you don't have any circular dependencies.`);
        xx = qH(xx, `${Kx.name}.${rx}`), RH.register(Kx);
        const hx = Object.getPrototypeOf(Kx)[Symbol.metadata],
          cx = ZH.initialize(Kx);
        let Jx = cx[rx];
        if (void 0 !== cx[Jx]) {
          if (cx[Jx].deprecated) return;
          if (void 0 !== cx[Jx].type) {
            const xx = new Error(`@colyseus/schema: Duplicate '${rx}' definition on '${Kx.name}'.\nCheck @type() annotation`);
            throw new Error(`${xx.message} ${xx.stack.split("\n")[4].trim()}`)
          }
        } else Jx = cx[ux] ?? (hx && hx[ux]) ?? -1, Jx++;
        if (Hx && Hx.manual) ZH.addField(cx, Jx, rx, xx, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Hx,
            childType: Ox
          } = UH(xx);
          ZH.addField(cx, Jx, rx, xx, zr(rx, Jx, Ox, Hx))
        }
        cx[Wx][rx] && Object.defineProperty(Ox, rx, cx[Wx][rx]), ("string" === typeof xx || lH(xx)) && (cx[Fx] || Object.defineProperty(cx, Fx, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), cx[Fx][Jx] = "string" === typeof xx ? HH[xx] : EH(xx.quantized))
      }
    }
    const Pr = {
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

    function zr(xx, Hx, Ox, rx) {
      let hx;
      return hx = rx ? function(xx, Hx, Ox, rx) {
        const hx = rx.constructor === Or,
          cx = rx.constructor === Kr;
        return function(xx) {
          const rx = this[Px],
            Jx = rx[Hx];
          if (xx !== Jx) {
            if (void 0 !== xx && null !== xx) {
              if (!hx || xx instanceof Or)
                if (!cx || xx instanceof Kr) xx[Nx] = Ox;
                else {
                  const Hx = new Kr;
                  if (Hx[Nx] = Ox, xx instanceof Map) xx.forEach(((xx, Ox) => Hx.set(Ox, xx)));
                  else
                    for (const Ox in xx) Hx.set(Ox, xx[Ox]);
                  xx = Hx
                }
              else {
                const Hx = new Or;
                Hx[Nx] = Ox, Hx.push(...xx), xx = Hx
              }
              const rx = this[jx],
                Sx = this.constructor;
              void 0 !== Jx && null !== Jx && Jx[jx] ? (rx.root?.remove(Jx[jx]), Sx[tx](rx, Hx, Kx.DELETE_AND_ADD)) : Sx[tx](rx, Hx, Kx.ADD), xx[jx]?.setParent(this, rx.root, Hx)
            } else void 0 !== Jx && null !== Jx && this[jx].delete(Hx);
            rx[Hx] = xx
          }
        }
      }(0, Hx, Ox, rx) : "string" === typeof Ox ? function(xx, Hx, Ox) {
        const rx = Pr[Ox],
          hx = "string" === Ox,
          cx = "boolean" === Ox;
        return function(Ox) {
          const Jx = this[Px],
            Sx = Jx[Hx];
          if (Ox !== Sx) {
            if (void 0 !== Ox && null !== Ox) {
              if (!cx && void 0 !== rx && typeof Ox !== rx && (!hx || null !== Ox)) {
                const Hx = Ox && Ox.constructor ? ` (${Ox.constructor.name})` : "";
                throw new yO(`a '${rx}' was expected, but '${JSON.stringify(Ox)}'${Hx} was provided in ${this.constructor.name}#${xx}`)
              }
              this.constructor[tx](this[jx], Hx, Kx.ADD)
            } else void 0 !== Sx && null !== Sx && this[jx].delete(Hx);
            Jx[Hx] = Ox
          }
        }
      }(xx, Hx, Ox) : lH(Ox) ? function(xx, Hx, Ox) {
        return function(rx) {
          const hx = this[Px],
            cx = hx[Hx];
          if (void 0 !== rx && null !== rx) {
            if ("number" !== typeof rx) throw new yO(`a 'number' was expected, but '${JSON.stringify(rx)}' was provided in ${this.constructor.name}#${xx}`);
            if ((rx = pH(Ox, eH(Ox, rx))) === cx) return;
            this.constructor[tx](this[jx], Hx, Kx.ADD)
          } else {
            if (rx === cx) return;
            void 0 !== cx && null !== cx && this[jx].delete(Hx)
          }
          hx[Hx] = rx
        }
      }(xx, Hx, Ox.quantized) : function(xx, Hx, Ox) {
        return function(rx) {
          const hx = this[Px],
            cx = hx[Hx];
          if (rx !== cx) {
            if (void 0 !== rx && null !== rx) {
              vO(rx, Ox, this, xx);
              const hx = this[jx],
                Jx = this.constructor;
              void 0 !== cx && null !== cx && cx[jx] ? (hx.root?.remove(cx[jx]), Jx[tx](hx, Hx, Kx.DELETE_AND_ADD)) : Jx[tx](hx, Hx, Kx.ADD), rx[jx]?.setParent(this, hx.root, Hx)
            } else void 0 !== cx && null !== cx && this[jx].delete(Hx);
            hx[Hx] = rx
          }
        }
      }(xx, Hx, Ox), {
        get: function() {
          return this[Px][Hx]
        },
        set: hx,
        enumerable: !0,
        configurable: !0
      }
    }

    function Wr() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Hx, Ox) {
        const rx = ZH.initialize(Hx.constructor);
        ZH.setDeprecated(rx, Ox), xx && (rx[Wx] ??= {}, rx[Wx][Ox] = {
          get: function() {
            throw new Error(`${Ox} is deprecated.`)
          },
          set: function(xx) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Hx, Ox, rx[Wx][Ox]))
      }
    }
    let Yr = !1;

    function Fr(xx, Hx, Ox) {
      Yr || (Yr = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let rx in Hx) ar(Hx[rx], Ox)(xx.prototype, rx);
      return xx
    }

    function ur(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gr;
      if (null == xx || "object" !== typeof xx) throw new Error(`schema(): first argument must be a fields object (got ${typeof xx}).`);
      const rx = {},
        Kx = {},
        hx = {},
        cx = {},
        Jx = (xx, Hx) => {
          if (Hx.hasDefault)((xx, Hx) => {
            "function" === typeof Hx ? cx[xx] = Hx : Hx && "function" === typeof Hx.clone ? cx[xx] = () => Hx.clone() : hx[xx] = Hx
          })(xx, Hx.default);
          else if (!Hx.optional) {
            const Ox = function(xx) {
              if (xx && "object" === typeof xx) {
                if (void 0 !== xx.array) return () => new Or;
                if (void 0 !== xx.map) return () => new Kr;
                if (void 0 !== xx.set) return () => new cr;
                if (void 0 !== xx.collection) return () => new hr;
                if (void 0 !== xx.stream) return () => new Jr
              } else if ("function" === typeof xx && Gr.is(xx) && (!xx.prototype.initialize || 0 === xx.prototype.initialize.length)) return () => new xx
            }(Hx.type);
            Ox && (cx[xx] = Ox)
          }
        },
        tx = {},
        Sx = [],
        Dx = [],
        ox = {},
        ix = [],
        Xx = [],
        Ix = {},
        jx = [];
      for (const Px in xx) {
        const Ox = xx[Px],
          hx = `schema(${Hx?`'${Hx}'`:""}): field '${Px}'`;
        if (Sr(Ox)) {
          const xx = Ox.toDefinition();
          if (xx.noSync) {
            if (void 0 !== xx.view || xx.unreliable || xx.patchOnly || xx.fullStateOnly || xx.stream) throw new Error(`${hx} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Jx(Px, xx);
            continue
          }
          if (xx.patchOnly && xx.fullStateOnly) throw new Error(`${hx} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Hx = qH(xx.type, hx);
          if ("function" === typeof Hx && !Gr.is(Hx)) throw new Error(`${hx} is a synced ref to non-Schema class '${Hx.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          rx[Px] = Hx, void 0 !== xx.view && (tx[Px] = xx.view), xx.unreliable && Sx.push(Px), xx.patchOnly && Dx.push(Px), xx.deprecated && (ox[Px] = xx.deprecatedThrows), xx.fullStateOnly && ix.push(Px), xx.stream && Xx.push(Px), void 0 !== xx.streamPriority && (Ix[Px] = xx.streamPriority), xx.optional && jx.push(Px), Jx(Px, xx)
        } else {
          if ("function" !== typeof Ox) throw new Error(`${hx} must be a t.* builder, Schema subclass, or method (got ${typeof Ox}).`);
          Gr.is(Ox) ? (rx[Px] = Ox, Ox.prototype.initialize && 0 !== Ox.prototype.initialize.length || (cx[Px] = () => new Ox)) : Kx[Px] = Ox
        }
      }
      const Nx = xx => {
          for (const Hx in hx) xx[Hx] = hx[Hx];
          for (const Hx in cx) xx[Hx] = cx[Hx]()
        },
        Ax = () => {
          const xx = {};
          return Nx(xx), xx
        },
        fx = "function" === typeof Kx.initialize,
        Tx = Kx.initialize ?? Ox._initialize,
        ax = class extends Ox {
          constructor() {
            for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
            const Kx = Hx[0];
            void 0 === Kx ? (super(), Nx(this)) : super(Object.assign(Ax(), fx ? (xx => {
              const Hx = Object.keys(rx),
                Ox = {};
              for (const rx in xx) Hx.includes(rx) || (Ox[rx] = xx[rx]);
              return Ox
            })(Kx) : Kx)), Tx && new.target === ax && Tx.apply(this, Hx)
          }
        };
      Hx && Object.defineProperty(ax, "name", {
        value: Hx
      }), ZH.setFields(ax, rx), ax._getDefaultValues = Ax, ax._initialize = Tx, Object.assign(ax.prototype, Kx);
      for (const Px in tx) Nr(tx[Px])(ax.prototype, Px);
      for (const Px of Sx) Ar(ax.prototype, Px);
      for (const Px of Dx) fr(ax.prototype, Px);
      for (const Px in ox) Wr(ox[Px])(ax.prototype, Px);
      if (ix.length > 0 || Xx.length > 0) {
        const xx = ax[Symbol.metadata];
        for (const Hx of ix) ZH.setFullStateOnly(xx, Hx);
        for (const Hx of Xx) ZH.setStream(xx, Hx);
        for (const Hx in Ix) ZH.setStreamPriority(xx, Hx, Ix[Hx])
      }
      if (jx.length > 0) {
        const xx = ax[Symbol.metadata];
        for (const Hx of jx) xx[xx[Hx]].optional = !0
      }
      return ax.extend = (xx, Hx) => ur(xx, Hx, ax), ax
    }

    function dr(xx) {
      const Hx = xx[jx].root,
        Ox = {
          ops: {},
          refs: []
        };
      let rx = Hx.changes.next;
      for (; rx;) {
        const xx = rx.changeTree;
        void 0 !== xx ? (Ox.refs.push(`refId#${xx.ref[Jx]}`), xx.forEach(((xx, Hx) => {
          if (xx < 0 || !Hx) return;
          const rx = Kx[Hx];
          Ox.ops[rx] || (Ox.ops[rx] = 0), Ox.ops[rx]++
        })), rx = rx.next) : rx = rx.next
      }
      return Ox
    }
    class Gr {
      static[Sx] = sO;
      static[Dx] = gO;
      [Jx];
      [Px];
      static initialize(xx) {
        Object.defineProperty(xx, jx, {
          value: new bO(xx),
          enumerable: !1,
          writable: !0
        }), xx[Px] = []
      }
      static initializeForDecoder() {
        const xx = Object.create(this.prototype);
        return QO(xx), xx[Px] = [], xx
      }
      static reset(xx) {
        const Hx = xx?.[jx];
        if (void 0 === Hx || "function" !== typeof Hx.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Hx.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${xx.constructor.name}) with multiple parents.`);
        xx[Tx]()
      } [Tx]() {
        const xx = this.constructor[Symbol.metadata],
          Hx = xx?.[dx] ?? [],
          Ox = this[Px];
        for (let rx = 0; rx < Hx.length; rx++) {
          const xx = Ox[Hx[rx]];
          xx?.[Tx]?.()
        }
        this[jx].recycle(), this[Jx] = void 0
      }
      static is(xx) {
        const Hx = xx[Symbol.metadata];
        return "object" === typeof Hx && null !== Hx
      }
      static isSchema(xx) {
        return "function" === typeof xx?.assign
      }
      static[tx](xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.ADD;
        xx.change(Hx, Ox)
      }
      static[ox](xx, Hx, Ox) {
        const rx = xx.constructor[Symbol.metadata],
          Kx = rx[Hx]?.tag;
        return void 0 === Ox ? void 0 === Kx : void 0 === Kx || (Kx === Ir ? Ox.isChangeTreeVisible(xx[jx]) : Ox.hasTagOnTree(xx[jx], Kx))
      }
      constructor(xx) {
        Gr.initialize(this), xx && Gr.assignProps(this, xx)
      }
      assign(xx) {
        return Gr.assignProps(this, xx), this
      }
      static assignProps(xx, Hx) {
        const Ox = xx.constructor[Symbol.metadata];
        if (Ox && void 0 !== Ox[ux])
          for (let Kx = 0; Kx <= Ox[ux]; Kx++) {
            const rx = Ox[Kx];
            if (!rx) continue;
            const hx = Hx[rx.name];
            void 0 !== hx && (xx[rx.name] = hx)
          }
        const rx = Object.keys(Hx);
        for (let Kx = 0; Kx < rx.length; Kx++) {
          const hx = rx[Kx];
          Ox && void 0 !== Ox[hx] || (xx[hx] = Hx[hx])
        }
      }
      restore(xx) {
        const Hx = this.constructor[Symbol.metadata];
        for (const Ox in Hx) {
          const rx = Hx[Ox],
            Kx = rx.name,
            hx = rx.type,
            cx = xx[Kx];
          if (void 0 !== cx && null !== cx)
            if ("string" === typeof hx) this[Kx] = cx;
            else if (Gr.is(hx)) {
            const xx = new hx;
            xx.restore(cx), this[Kx] = xx
          } else if ("object" === typeof hx) {
            const xx = Object.keys(hx)[0],
              Hx = hx[xx];
            if ("map" === xx) {
              const xx = this[Kx];
              for (const Ox in cx)
                if (Gr.is(Hx)) {
                  const rx = new Hx;
                  rx.restore(cx[Ox]), xx.set(Ox, rx)
                } else xx.set(Ox, cx[Ox])
            } else if ("array" === xx) {
              const xx = this[Kx];
              for (let Ox = 0; Ox < cx.length; Ox++)
                if (Gr.is(Hx)) {
                  const rx = new Hx;
                  rx.restore(cx[Ox]), xx.push(rx)
                } else xx.push(cx[Ox])
            }
          }
        }
        return this
      }
      setDirty(xx, Hx) {
        const Ox = this.constructor[Symbol.metadata];
        this[jx].change(Ox[Ox[xx]].index, Hx)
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
        Gr.initialize(xx);
        const Hx = this.constructor[Symbol.metadata];
        for (const Ox in Hx) {
          const rx = Hx[Ox].name;
          "object" === typeof this[rx] && "function" === typeof this[rx]?.clone ? xx[rx] = this[rx].clone() : xx[rx] = this[rx]
        }
        return xx
      }
      toJSON() {
        const xx = {},
          Hx = this.constructor[Symbol.metadata];
        for (const Ox in Hx) {
          const rx = Hx[Ox],
            Kx = rx.name;
          rx.deprecated || null === this[Kx] || "undefined" === typeof this[Kx] || (xx[Kx] = "function" === typeof this[Kx].toJSON ? this[Kx].toJSON() : this[Kx])
        }
        return xx
      }
      discardAllChanges() {
        this[jx].discardAll()
      } [ix](xx) {
        return this[this.constructor[Symbol.metadata][xx].name]
      } [Xx](xx) {
        this[this.constructor[Symbol.metadata][xx].name] = void 0
      }
      static debugRefIds(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const hx = Hx ? ` - ${JSON.stringify(xx.toJSON())}` : "",
          cx = xx[jx],
          tx = xx[Jx],
          Sx = rx ? rx.root.refCount[tx] : cx.refCount,
          Dx = Sx > 1 ? ` [\xd7${Sx}]` : "";
        let ox = `${function(xx){return new Array(xx).fill(0).map(((Hx,Ox)=>Ox===xx-1?"\u2514\u2500 ":"   ")).join("")}(Ox)}${Kx}${xx.constructor.name} (refId: ${tx})${Dx}${hx}\n`;
        return cx.forEachChild(((Kx, hx) => {
          let cx = hx;
          "number" === typeof hx && xx.$indexes && (cx = xx.$indexes.get(hx) ?? hx);
          const Jx = void 0 !== xx.forEach && void 0 !== cx ? `["${cx}"]: ` : "";
          ox += this.debugRefIds(Kx.ref, Hx, Ox + 1, rx, Jx)
        })), ox
      }
      static debugRefIdEncodingOrder(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Ox = [],
          rx = xx[jx];
        if ("changes" === Hx) {
          let xx = rx.root.changes?.next;
          for (; xx;) xx.changeTree && Ox.push(xx.changeTree.ref[Jx]), xx = xx.next;
          return Ox
        }
        const Kx = "allFilteredChanges" === Hx,
          hx = new Set,
          cx = xx => {
            hx.has(xx) || (hx.add(xx), xx.isFiltered === Kx && Ox.push(xx.ref[Jx]), xx.forEachChild(((xx, Hx) => cx(xx))))
          };
        return cx(rx), Ox
      }
      static debugRefIdsFromDecoder(xx) {
        return this.debugRefIds(xx.state, !1, 0, xx)
      }
      static debugChanges(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = xx[jx],
          rx = Hx ? "allChanges" : "changes";
        let hx = `${xx.constructor.name} (${xx[Jx]}) -> .${rx}:\n`;
        return Hx ? Ox.forEachLive((xx => {
          hx += `- [${xx}]: ADD (${JSON.stringify(Ox.getValue(Number(xx),!0))})\n`
        })) : Ox.forEach(((xx, Hx) => {
          xx < 0 || !Hx || (hx += `- [${xx}]: ${Kx[Hx]} (${JSON.stringify(Ox.getValue(Number(xx),!1))})\n`)
        })), hx
      }
    }
    hx(Gr);
    const br = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Mr {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const xx = {};
        for (const Hx in this.changeTrees) xx[Hx] = this.changeTrees[Hx].refCount;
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
        this.types.hasFilters && (xx.flags & dO || (xx.flags |= dO, this.pendingFilterRefresh.push(xx)))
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
        const Hx = xx.id;
        for (const Ox of this.streamTrees) Ox._dropView(Hx)
      }
      forEachActiveView(xx) {
        for (const [Hx, Ox] of this.activeViews) {
          const rx = Ox.deref();
          if (void 0 !== rx) xx(rx);
          else {
            this.activeViews.delete(Hx);
            for (const xx of this.streamTrees) xx._dropView(Hx)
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
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = xx, this.nextUniqueId = Hx
      }
      add(xx) {
        const Hx = xx.ref;
        void 0 === Hx[Jx] && (br.value = this.nextUniqueId++, Object.defineProperty(Hx, Jx, br));
        const Ox = Hx[Jx],
          rx = void 0 === this.changeTrees[Ox];
        rx && (this.changeTrees[Ox] = xx), xx.needsRestage && (xx.needsRestage = !1, xx.forEachLiveWithCtx(xx, OO));
        const Kx = rx ? 0 : xx.refCount;
        return xx.refCount = Kx + 1, Kx > 0 && this.enqueueFilterRefresh(xx), rx
      }
      remove(xx) {
        const Hx = xx.refCount - 1;
        if (Hx <= 0) {
          if (xx.root = void 0, delete this.changeTrees[xx.ref[Jx]], xx.isStreamCollection) {
            const Hx = xx.ref;
            Hx._unregister?.(), this.unregisterStream(Hx)
          }
          this.removeFromQueue(xx), this.removeFromUnreliableQueue(xx), xx.refCount = 0, xx.needsRestage = !0, xx.forEachChild(((Hx, Ox) => {
            Hx.removeParent(xx.ref) && (void 0 === Hx.parentRef || Hx.refCount > 0 ? this.remove(Hx) : this.moveNextToParent(Hx))
          }))
        } else xx.refCount = Hx, this.enqueueFilterRefresh(xx), this.recursivelyMoveNextToParent(xx);
        return Hx
      }
      recursivelyMoveNextToParent(xx) {
        this.moveNextToParent(xx), xx.forEachChild(((xx, Hx) => this.recursivelyMoveNextToParent(xx)))
      }
      moveNextToParent(xx) {
        xx.changesNode && this._moveNextToParentInList(this.changes, xx, xx.changesNode, "changesNode"), xx.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, xx, xx.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(xx, Hx, Ox, rx) {
        const Kx = Hx.parent;
        if (!Kx || !Kx[jx]) return;
        const hx = Kx[jx][rx];
        hx && hx !== Ox && (Ox.position > hx.position || (Ox.prev ? Ox.prev.next = Ox.next : xx.next = Ox.next, Ox.next ? Ox.next.prev = Ox.prev : xx.tail = Ox.prev, Ox.prev = xx.tail, Ox.next = void 0, xx.tail.next = Ox, xx.tail = Ox, Ox.position = xx.nextPosition++))
      }
      enqueueChangeTree(xx) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.changesNode) || (xx.changesNode = this._appendToList(this.changes, xx))
      }
      enqueueUnreliable(xx) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.unreliableChangesNode) || (xx.unreliableChangesNode = this._appendToList(this.unreliableChanges, xx))
      }
      _appendToList(xx, Hx) {
        const Ox = this._nodePool;
        let rx;
        return Ox.length > 0 ? (rx = Ox.pop(), rx.changeTree = Hx, rx.next = void 0, rx.prev = void 0) : rx = {
          changeTree: Hx,
          next: void 0,
          prev: void 0,
          position: 0
        }, xx.next ? (rx.prev = xx.tail, xx.tail.next = rx, xx.tail = rx) : (xx.nextPosition = 0, xx.next = rx, xx.tail = rx), rx.position = xx.nextPosition++, rx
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
      _removeNode(xx, Hx, Ox, rx) {
        return !(!Ox || Ox.changeTree !== Hx) && (Ox.prev ? Ox.prev.next = Ox.next : xx.next = Ox.next, Ox.next ? Ox.next.prev = Ox.prev : xx.tail = Ox.prev, Hx[rx] = void 0, this.releaseNode(Ox), !0)
      }
    }

    function Qr(xx, Hx) {
      if (-1 === Hx || Hx >= xx.length) return !1;
      const Ox = xx.length - 1;
      for (let rx = Hx; rx < Ox; rx++) xx[rx] = xx[rx + 1];
      return xx.length = Ox, !0
    }

    function mr(xx, Hx, Ox) {
      const rx = ~Ox,
        Kx = xx.changeTrees;
      for (const hx in Kx) {
        const xx = Kx[hx],
          Ox = xx.visibleViews;
        void 0 !== Ox && Hx < Ox.length && (Ox[Hx] &= rx);
        const cx = xx.subscribedViews;
        void 0 !== cx && Hx < cx.length && (cx[Hx] &= rx);
        const Jx = xx.tagViews;
        void 0 !== Jx && Jx.forEach((xx => {
          Hx < xx.length && (xx[Hx] &= rx)
        }))
      }
    }
    const sr = new FinalizationRegistry((xx => {
      let {
        root: Hx,
        id: Ox,
        slot: rx,
        bit: Kx
      } = xx;
      mr(Hx, rx, Kx), Hx.activeViews.delete(Ox);
      for (const hx of Hx.streamTrees) hx._dropView(Ox);
      Hx.releaseViewId(Ox)
    }));

    function nr(xx) {
      if (void 0 === xx) return "undefined";
      if (null === xx) return "null";
      const Hx = typeof xx;
      return "string" === Hx ? JSON.stringify(xx.length > 30 ? `${xx.slice(0,30)}\u2026` : xx) : "object" !== Hx && "function" !== Hx ? `${Hx} ${String(xx)}` : Array.isArray(xx) ? `Array(${xx.length})` : xx.constructor?.name ?? "Object"
    }
    class lr {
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
        void 0 === this._root && (this._root = xx, this.id = xx.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), xx.registerView(this), sr.register(this, {
          root: xx,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), mr(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), sr.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(xx) {
        const Hx = xx.visibleViews,
          Ox = this._slot;
        return void 0 !== Hx && Ox < Hx.length && 0 !== (Hx[Ox] & this._bit)
      }
      markVisible(xx) {
        const Hx = this._slot;
        let Ox = xx.visibleViews;
        for (void 0 === Ox && (Ox = xx.visibleViews = []); Ox.length <= Hx;) Ox.push(0);
        Ox[Hx] |= this._bit
      }
      unmarkVisible(xx) {
        const Hx = xx.visibleViews;
        if (void 0 === Hx) return;
        const Ox = this._slot;
        Ox < Hx.length && (Hx[Ox] &= ~this._bit)
      }
      isSubscribed(xx) {
        const Hx = xx.subscribedViews,
          Ox = this._slot;
        return void 0 !== Hx && Ox < Hx.length && 0 !== (Hx[Ox] & this._bit)
      }
      _setSubscribed(xx) {
        const Hx = this._slot;
        let Ox = xx.subscribedViews;
        for (void 0 === Ox && (Ox = xx.subscribedViews = []); Ox.length <= Hx;) Ox.push(0);
        Ox[Hx] |= this._bit
      }
      _clearSubscribed(xx) {
        const Hx = xx.subscribedViews;
        if (void 0 === Hx) return;
        const Ox = this._slot;
        Ox < Hx.length && (Hx[Ox] &= ~this._bit)
      }
      hasTagOnTree(xx, Hx) {
        const Ox = xx.tagViews;
        if (void 0 === Ox) return !1;
        const rx = this._slot,
          Kx = this._bit;
        for (let hx = Hx; 0 !== hx; hx &= hx - 1) {
          const xx = Ox.get(hx & -hx);
          if (void 0 !== xx && rx < xx.length && 0 !== (xx[rx] & Kx)) return !0
        }
        return !1
      }
      addTag(xx, Hx) {
        if (Hx === Ir) return;
        let Ox = xx.tagViews;
        void 0 === Ox && (Ox = xx.tagViews = new Map);
        const rx = this._slot,
          Kx = this._bit;
        for (let hx = Hx; hx > 0; hx &= hx - 1) {
          const xx = hx & -hx;
          let Hx = Ox.get(xx);
          for (void 0 === Hx && (Hx = [], Ox.set(xx, Hx)); Hx.length <= rx;) Hx.push(0);
          Hx[rx] |= Kx
        }
      }
      removeTag(xx, Hx) {
        if (Hx === Ir) return;
        const Ox = xx.tagViews;
        if (void 0 === Ox) return;
        const rx = this._slot,
          Kx = ~this._bit;
        for (let hx = Hx; hx > 0; hx &= hx - 1) {
          const xx = Ox.get(hx & -hx);
          void 0 !== xx && rx < xx.length && (xx[rx] &= Kx)
        }
      }
      removeAllTagsOnTree(xx) {
        const Hx = xx.tagViews;
        if (void 0 === Hx) return;
        const Ox = this._slot,
          rx = ~this._bit;
        Hx.forEach((xx => {
          Ox < xx.length && (xx[Ox] &= rx)
        }))
      }
      add(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ir,
          Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(xx, Hx, Ox, !1)
      }
      _addImmediate(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ir;
        this._add(xx, Hx, !0, !0)
      }
      _add(xx, Hx, Ox, rx) {
        const hx = xx?.[jx];
        if (!hx) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${nr(xx)}`), !1;
        const cx = hx.parent;
        if (!cx && 0 !== xx[Jx]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${hx.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== hx.root && this._bindRoot(hx.root);
        const tx = cx?.[jx];
        if (!rx && tx?.isStreamCollection) return QH(cx, this.id, hx.parentIndex), !0;
        const Sx = xx.constructor[Symbol.metadata],
          Dx = this.isVisible(hx);
        if (!this.iterable || !Ox || Dx && -1 !== this.items.indexOf(xx) || this.items.push(xx), this.markVisible(hx), Ox && cx && this.addParentOf(hx, Hx), !rx && hx.isStreamCollection) return !0;
        if (Hx === Ir && hx.isNew) return this._markSubtreeVisible(hx, Hx), !1;
        let ox = this.changes.get(xx[Jx]);
        void 0 === ox && (ox = new Map, this.changes.set(xx[Jx], ox));
        let ix = !1;
        const Xx = hx.encDescriptor.tags;
        if (hx.forEachChild(((xx, Ox) => {
            const rx = Xx[Ox];
            if (void 0 !== rx) {
              if (!(rx === Ir || Hx !== Ir && 0 !== (rx & Hx))) return
            }
            this.add(xx.ref, Hx, !1) && (ix = !0)
          })), Hx !== Ir) {
          this.addTag(hx, Hx);
          const xx = Sx?.[bx];
          if (void 0 !== xx)
            for (let Ox = Hx; Ox > 0; Ox &= Ox - 1) xx[Ox & -Ox]?.forEach((xx => {
              hx.getChange(xx) !== Kx.DELETE && ox.set(xx, Kx.ADD)
            }))
        }
        if ((Hx === Ir || !Dx) && (!hx.isNew || ix))
          if (hx.isArray && "string" !== typeof hx.refTarget[Nx]) hx.refTarget.items.length > 0 && (ox.set(-1, Kx.ADD), ix = !0);
          else {
            const xx = hx.encDescriptor.tags;
            hx.forEachLive((Ox => {
              const rx = xx[Ox];
              (void 0 === rx || rx === Ir || Hx !== Ir && 0 !== (rx & Hx)) && (ox.set(Ox, Kx.ADD), ix = !0)
            }))
          } return ix
      }
      _markSubtreeVisible(xx, Hx) {
        const Ox = xx.encDescriptor.tags;
        xx.forEachChild(((xx, rx) => {
          const Kx = Ox[rx];
          if (void 0 !== Kx) {
            if (!(Kx === Ir || Hx !== Ir && 0 !== (Kx & Hx))) return
          }
          xx.isNew ? (this.markVisible(xx), this._markSubtreeVisible(xx, Hx)) : this._add(xx.ref, Hx, !1, !1)
        }))
      }
      addParentOf(xx, Hx) {
        const Ox = xx.parent[jx],
          rx = xx.parentIndex;
        this.isVisible(Ox) || this.markVisible(Ox);
        const hx = Ox.parent?.[jx];
        if (hx && this.addParentOf(Ox, Hx), Ox.hasFilteredFields && Ox.getChange(rx) !== Kx.DELETE) {
          let hx = this.changes.get(Ox.ref[Jx]);
          void 0 === hx && (hx = new Map, this.changes.set(Ox.ref[Jx], hx));
          const cx = Ox.encDescriptor.tags[rx];
          void 0 !== cx && cx !== Ir && 0 !== (cx & Hx) && this.addTag(Ox, Hx), hx.set(Ox.isArray ? xx : rx, Kx.ADD)
        }
      }
      _touchAncestorsOf(xx) {
        let Hx = xx.parent?.[jx];
        if (void 0 === Hx) return;
        const Ox = [];
        for (; void 0 !== Hx;) {
          if (Hx.hasFilteredFields) {
            const xx = Hx.ref[Jx];
            if (this.changes.has(xx)) break;
            Ox.push(Hx)
          }
          Hx = Hx.parent?.[jx]
        }
        for (let rx = Ox.length - 1; rx >= 0; rx--) this.changes.set(Ox[rx].ref[Jx], new Map)
      }
      remove(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ir,
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = xx?.[jx];
        if (!rx) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${nr(xx)}`), this;
        const hx = rx.parent?.[jx];
        if (hx?.isStreamCollection) return this.unmarkVisible(rx), this.iterable && !Ox && Qr(this.items, this.items.indexOf(xx)),
          function(xx, Hx, Ox, rx, hx) {
            const cx = xx._stream;
            if (void 0 === cx) return !1;
            const Jx = cx.pendingByView.get(Hx);
            if (Jx?.has(rx)) return Jx.delete(rx), !1;
            const tx = cx.sentByView.get(Hx);
            if (tx?.has(rx)) {
              tx.delete(rx);
              let xx = hx.get(Ox);
              return void 0 === xx && (xx = new Map, hx.set(Ox, xx)), xx.set(rx, Kx.DELETE), !0
            }
          }(rx.parent, this.id, rx.parent[Jx], rx.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(rx), this;
        if (rx.isStreamCollection) {
          this.unmarkVisible(rx), this.iterable && !Ox && Qr(this.items, this.items.indexOf(xx));
          const Hx = rx.ref,
            hx = Hx._stream;
          if (void 0 !== hx) {
            hx.pendingByView.get(this.id)?.clear();
            const xx = hx.sentByView.get(this.id);
            if (void 0 !== xx && xx.size > 0) {
              const Ox = Hx[Jx];
              let rx = this.changes.get(Ox);
              void 0 === rx && (rx = new Map, this.changes.set(Ox, rx));
              for (const Hx of xx) rx.set(Hx, Kx.DELETE);
              xx.clear()
            }
          }
          return this
        }
        this.unmarkVisible(rx), this.iterable && !Ox && Qr(this.items, this.items.indexOf(xx));
        const cx = rx.ref,
          tx = cx.constructor[Symbol.metadata],
          Sx = cx[Jx];
        this._touchAncestorsOf(rx);
        let Dx = this.changes.get(Sx);
        if (void 0 === Dx && (Dx = new Map, this.changes.set(Sx, Dx)), Hx === Ir) {
          const xx = rx.parent;
          if (xx && !ZH.isValidInstance(xx) && rx.isFiltered) {
            const Hx = hx.isArray ? rx : rx.parentIndex,
              Ox = xx[Jx];
            let cx = this.changes.get(Ox);
            void 0 === cx ? (cx = new Map, this.changes.set(Ox, cx)) : cx.get(Hx) === Kx.ADD && this._dropPendingEntries(rx), cx.set(Hx, Kx.DELETE), this._recursiveDeleteVisibleChangeTree(rx)
          } else tx?.[Gx]?.forEach((xx => this._removeViewField(rx, Dx, xx)))
        } else {
          const xx = tx?.[bx];
          if (void 0 !== xx)
            for (let Ox = Hx; Ox > 0; Ox &= Ox - 1) xx[Ox & -Ox]?.forEach((xx => this._removeViewField(rx, Dx, xx)))
        }
        return void 0 === Hx ? this.removeAllTagsOnTree(rx) : this.removeTag(rx, Hx), this
      }
      has(xx) {
        return this.isVisible(xx[jx])
      }
      hasTag(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ir;
        return this.hasTagOnTree(xx[jx], Hx)
      }
      subscribe(xx, Hx) {
        const Ox = xx?.[jx];
        if (!Ox) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${nr(xx)}`), this;
        if (void 0 === this._root && void 0 !== Ox.root && this._bindRoot(Ox.root), void 0 !== Hx)
          if (Ox.isStreamCollection) {
            const Ox = uH(xx);
            null === Hx ? Ox.priorityByView?.delete(this.id) : (Ox.priorityByView ??= new Map).set(this.id, Hx)
          } else {
            const Hx = xx?.constructor?.name ?? "collection",
              rx = Ox.parent;
            if (void 0 === rx) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Hx} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const xx = rx?.constructor?.[Symbol.metadata]?.[Ox.parentIndex]?.name,
                Kx = xx ? `${rx.constructor.name}#${xx}` : Hx;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Kx} is a ${Hx}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Ox)) return this;
        const rx = void 0 !== Ox.parent && !this.isVisible(Ox);
        if (rx ? (this.addParentOf(Ox, Ir), this._add(xx, Ir, !1, !1)) : this.markVisible(Ox), this._setSubscribed(Ox), Ox.isStreamCollection) {
          const Hx = xx;
          Ox.forEachChild(((xx, Ox) => {
            QH(Hx, this.id, Ox)
          }))
        } else rx || Ox.forEachChild((xx => {
          this.markVisible(xx)
        }));
        return this
      }
      unsubscribe(xx) {
        const Hx = xx?.[jx];
        if (!Hx) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${nr(xx)}`), this;
        if (!this.isSubscribed(Hx)) return this;
        this._clearSubscribed(Hx);
        const Ox = Hx.ref[Jx];
        if (Hx.isStreamCollection) {
          const Hx = xx._stream;
          if (void 0 !== Hx) {
            Hx.pendingByView.get(this.id)?.clear();
            const xx = Hx.sentByView.get(this.id);
            if (void 0 !== xx && xx.size > 0) {
              let Hx = this.changes.get(Ox);
              void 0 === Hx && (Hx = new Map, this.changes.set(Ox, Hx));
              for (const Ox of xx) Hx.set(Ox, Kx.DELETE);
              xx.clear()
            }
          }
        } else {
          const xx = Hx.isArray;
          let rx = this.changes.get(Ox);
          Hx.forEachChild(((Hx, hx) => {
            void 0 === rx && (rx = new Map, this.changes.set(Ox, rx)), rx.set(xx ? Hx : hx, Kx.DELETE), this.unmarkVisible(Hx)
          }))
        }
        return this.unmarkVisible(Hx), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let xx = 0, Hx = this.items.length; xx < Hx; xx++) this.remove(this.items[xx], Ir, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(xx) {
        let Hx = this.isVisible(xx);
        if (!Hx && xx.isVisibilitySharedWithParent)
          if (this.isVisible(xx.parent[jx])) this.markVisible(xx), Hx = !0;
          else
            for (let Ox = xx.extraParents; void 0 !== Ox; Ox = Ox.next) {
              const rx = Ox.ref[jx];
              if (rx.isFiltered && this.isVisible(rx)) {
                this.markVisible(xx), Hx = !0;
                break
              }
            }
        return Hx
      }
      _recursiveDeleteVisibleChangeTree(xx) {
        xx.forEachChild((xx => {
          this.unmarkVisible(xx), this._recursiveDeleteVisibleChangeTree(xx)
        }))
      }
      _dropPendingEntries(xx) {
        this.changes.delete(xx.ref[Jx]), xx.forEachChild((xx => this._dropPendingEntries(xx)))
      }
      _removeViewField(xx, Hx, Ox) {
        const rx = Hx.get(Ox) === Kx.ADD;
        Hx.set(Ox, Kx.DELETE);
        const hx = xx.ref[xx.encDescriptor.names[Ox]],
          cx = hx?.[jx];
        cx && (this.unmarkVisible(cx), this._recursiveDeleteVisibleChangeTree(cx), rx && this._dropPendingEntries(cx))
      }
    }

    function er(xx) {
      xx.structSwitchEmitted || (xx.shouldEmitSwitch && (xx.buffer[xx.it.offset++] = 255, HH.number(xx.buffer, xx.ref[Jx], xx.it)), xx.structSwitchEmitted = !0)
    }

    function pr(xx, Hx) {
      Ur(xx, Hx, Kx.ADD)
    }

    function Er(xx, Hx) {
      if (Hx._fullSyncGen === xx.gen) return;
      Hx._fullSyncGen = xx.gen;
      if (!xx.hasView || xx.view.isChangeTreeVisible(Hx)) {
        const Ox = Hx.encDescriptor;
        xx.changeTree = Hx, xx.ref = Hx.ref, xx.encoder = Ox.encoder, xx.filter = Ox.filter, xx.metadata = Ox.metadata, xx.treeIsFiltered = Hx.isFiltered, xx.isSchema = Ox.isSchema, xx.filterBitmask = Ox.filterBitmask, xx.tags = Ox.tags, xx.structSwitchEmitted = !1, xx.shouldEmitSwitch = xx.hasView || xx.it.offset > xx.initialOffset || Hx !== xx.rootChangeTree, Hx.isArray && Hx.collDirty.size > 0 && (Hx.flags |= 512), KO(Hx, xx, pr)
      }
      AO(Hx, xx, Rr)
    }

    function Rr(xx, Hx, Ox) {
      Er(xx, Hx)
    }

    function Ur(xx, Hx, Ox) {
      if (Hx < 0) {
        if (xx.treeIsFiltered !== xx.emitFiltered) return;
        return er(xx), void(xx.buffer[xx.it.offset++] = 255 & Math.abs(Hx))
      }
      if ((xx.isSchema ? xx.treeIsFiltered || (Hx < 32 ? 0 !== (xx.filterBitmask & 1 << Hx) : void 0 !== xx.tags[Hx]) : xx.treeIsFiltered) !== xx.emitFiltered) return;
      const rx = xx.isEncodeAll ? Kx.ADD : Ox;
      void 0 !== rx && (void 0 === xx.filter || xx.filter(xx.ref, Hx, xx.view)) && (er(xx), xx.encoder(xx.self, xx.buffer, xx.changeTree, Hx, rx, xx.it, xx.isEncodeAll, xx.hasView, xx.metadata))
    }

    function qr(xx, Hx) {
      const Ox = new Uint8Array(xx.length + Hx.length);
      return Ox.set(xx, 0), Ox.set(Hx, xx.length), Ox
    }
    class Lr {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Lr.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(xx, Hx) {
        this.context = RH.cache(xx.constructor), this.root = Hx ?? new Mr(this.context), this.setState(xx)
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
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.offset;
        return this._encodeChannel(xx, Hx, Ox, rx, !1)
      }
      encodeUnreliable() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.offset;
        return this._encodeChannel(xx, Hx, Ox, rx, !0)
      }
      _encodeChannel(xx, Hx, Ox, rx, Kx) {
        this.root.pendingFilterRefresh.length > 0 && cO(this.root);
        const hx = void 0 !== Hx,
          cx = this.state[jx],
          Jx = this._encodeCtx;
        Jx.self = this, Jx.buffer = Ox, Jx.it = xx, Jx.view = Hx, Jx.isEncodeAll = !1, Jx.hasView = hx, Jx.emitFiltered = hx;
        let tx = Kx ? this.root.unreliableChanges : this.root.changes;
        for (; tx = tx.next;) {
          const Ox = tx.changeTree;
          if (hx && !Hx.isChangeTreeVisible(Ox)) continue;
          const Sx = Kx ? Ox.unreliableRecorder : Ox;
          if (!Sx || !Sx.has()) continue;
          const Dx = Ox.encDescriptor;
          Jx.changeTree = Ox, Jx.ref = Ox.ref, Jx.encoder = Dx.encoder, Jx.filter = Dx.filter, Jx.metadata = Dx.metadata, Jx.treeIsFiltered = Ox.isFiltered, Jx.isSchema = Dx.isSchema, Jx.filterBitmask = Dx.filterBitmask, Jx.tags = Dx.tags, Jx.structSwitchEmitted = !1, Jx.isRootTree = Ox === cx, Jx.shouldEmitSwitch = hx || xx.offset > rx || !Jx.isRootTree, Sx.forEachWithCtx(Jx, Ur)
        }
        return Kx || hx || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Ox, xx), xx.offset > Ox.byteLength ? (Ox = this._resizeBuffer(Ox, xx.offset), xx.offset = rx, this._encodeChannel(xx, Hx, Ox, rx, Kx)) : Ox.subarray(0, xx.offset)
      }
      encodeFullSync(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.offset;
        this.root.pendingFilterRefresh.length > 0 && cO(this.root);
        const hx = void 0 !== rx,
          cx = this.state[jx],
          Jx = this._encodeCtx;
        return Jx.self = this, Jx.buffer = Hx, Jx.it = xx, Jx.view = rx, Jx.isEncodeAll = !0, Jx.hasView = hx, Jx.emitFiltered = Ox, Jx.gen = ++this._fullSyncGen, Jx.initialOffset = Kx, Jx.rootChangeTree = cx, Er(Jx, cx), xx.offset > Hx.byteLength ? (Hx = this._resizeBuffer(Hx, xx.offset), xx.offset = Kx, this.encodeFullSync(xx, Hx, Ox, rx, Kx)) : Hx.subarray(0, xx.offset)
      }
      _resizeBuffer(xx, Hx) {
        const Ox = Math.ceil(Hx / Lr.BUFFER_SIZE) * Lr.BUFFER_SIZE,
          rx = new Uint8Array(Ox);
        return rx.set(xx), xx === this.sharedBuffer && (this.sharedBuffer = rx), rx
      }
      encodeAll() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(xx, Hx, !1)
      }
      encodeAllView(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Kx = Ox.offset;
        return rx = this.encodeFullSync(Ox, rx, !0, xx, Kx), qr(rx.subarray(0, Hx), rx.subarray(Kx, Ox.offset))
      }
      ensureCapacity(xx, Hx) {
        if (Hx + Lr.BUFFER_SIZE <= xx.byteLength) return xx;
        const Ox = Math.ceil((Hx + Lr.BUFFER_SIZE) / Lr.BUFFER_SIZE) * Lr.BUFFER_SIZE,
          rx = new Uint8Array(Ox);
        return rx.set(xx.subarray(0, Hx)), xx === this.sharedBuffer && (this.sharedBuffer = rx), rx
      }
      encodeView(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          hx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const cx = Ox.offset;
        this._emitStreamPriority(xx);
        for (const tx of xx.changes.keys()) {
          const Hx = xx.changes.get(tx),
            hx = this.root.changeTrees[tx];
          if (void 0 === hx) {
            xx.changes.delete(tx);
            continue
          }
          if (0 === Hx.size) continue;
          const cx = hx.encDescriptor,
            Sx = cx.encoder,
            Dx = cx.metadata,
            ox = hx.ref,
            Xx = hx.refTarget;
          rx = this.ensureCapacity(rx, Ox.offset), rx[Ox.offset++] = 255, HH.number(rx, ox[Jx], Ox);
          for (const [tx, Ix] of Hx) {
            let Hx;
            if (-1 === tx) {
              const xx = Xx.tmpItems,
                Hx = Xx.deletedIndexes;
              for (let cx = 0; cx < xx.length; cx++) void 0 !== xx[cx] && !0 !== Hx[cx] && Sx(this, rx, hx, cx, Kx.ADD, Ox, !1, !0, Dx);
              continue
            }
            if ("number" === typeof tx) Hx = tx;
            else {
              const Ox = tx.indexInParent(ox);
              if (void 0 === Ox) continue;
              if (Hx = Ox, Ix === Kx.ADD && hx.getChange(Hx) === Kx.DELETE) {
                xx.changes.delete(tx.ref[Jx]);
                continue
              }
            }
            Sx(this, rx, hx, Hx, void 0 !== Xx[ix](Hx) && Ix || Kx.DELETE, Ox, !1, !0, Dx)
          }
        }
        return xx.changes.clear(), rx = this.encode(Ox, xx, rx), hx ? qr(rx.subarray(0, Hx), rx.subarray(cx, Ox.offset)) : rx.subarray(cx, Ox.offset)
      }
      encodeUnreliableView(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Kx = Ox.offset;
        return rx = this.encodeUnreliable(Ox, xx, rx, Kx), qr(rx.subarray(0, Hx), rx.subarray(Kx, Ox.offset))
      }
      _emitStreamBroadcast(xx, Hx) {
        const Ox = this.root.streamTrees;
        for (const rx of Ox) {
          const Ox = rx,
            hx = Ox[jx],
            cx = Ox[Jx];
          if (void 0 === cx) continue;
          const tx = Ox._stream,
            Sx = tx.broadcastDeletes,
            Dx = tx.broadcastPending,
            ox = tx.sentBroadcast,
            Xx = Sx.size > 0,
            Ix = Dx.size > 0,
            Nx = hx.encDescriptor,
            Ax = Nx.encoder,
            fx = Nx.metadata;
          if (Xx || Ix) {
            if (xx[Hx.offset++] = 255, HH.number(xx, cx, Hx), Xx) {
              for (const Ox of Sx) Ax(this, xx, hx, Ox, Kx.DELETE, Hx, !1, !1, fx);
              Sx.clear()
            }
            const rx = tx.maxPerTick,
              Ix = [];
            let Nx = 0;
            const Tx = [];
            for (const cx of Dx) {
              if (Nx >= rx) break;
              const Jx = Ox[ix](cx);
              void 0 !== Jx ? (Ax(this, xx, hx, cx, Kx.ADD, Hx, !1, !1, fx), ox.add(cx), Ix.push(Jx), Tx.push(cx), Nx++) : Tx.push(cx)
            }
            for (const xx of Tx) Dx.delete(xx);
            for (const Ox of Ix) {
              const rx = Ox[jx];
              if (void 0 === rx) continue;
              const hx = Ox[Jx];
              if (void 0 === hx) continue;
              xx[Hx.offset++] = 255, HH.number(xx, hx, Hx);
              const cx = rx.encDescriptor,
                tx = cx.encoder,
                Sx = cx.metadata;
              rx.forEachLive((Ox => {
                ZH.hasUnreliableAtIndex(Sx, Ox) || tx(this, xx, rx, Ox, Kx.ADD, Hx, !1, !1, Sx)
              }))
            }
          }
          for (const rx of ox) {
            const Kx = Ox[ix](rx);
            if (void 0 === Kx) continue;
            const hx = Kx[jx];
            if (void 0 === hx || !hx.has()) continue;
            const cx = Kx[Jx];
            if (void 0 === cx) continue;
            xx[Hx.offset++] = 255, HH.number(xx, cx, Hx);
            const tx = hx.encDescriptor,
              Sx = tx.encoder,
              Dx = tx.metadata;
            hx.forEach(((Ox, rx) => {
              Ox < 0 || ZH.hasUnreliableAtIndex(Dx, Ox) || Sx(this, xx, hx, Ox, rx, Hx, !1, !1, Dx)
            }))
          }
        }
      }
      _emitStreamPriority(xx) {
        const Hx = this.root.streamTrees;
        if (0 === Hx.size) return;
        const Ox = xx.id;
        for (const rx of Hx) {
          const Hx = rx,
            hx = Hx._stream,
            cx = hx.pendingByView.get(Ox);
          if (void 0 === cx || 0 === cx.size) continue;
          const tx = hx.priorityByView?.get(Ox),
            Sx = void 0 !== tx,
            Dx = hx.priority,
            ox = hx.maxPerTick,
            Xx = [],
            Ix = [];
          if (Sx || void 0 !== Dx) {
            const Ox = [],
              rx = [];
            let Kx = 0;
            for (const hx of cx) {
              const cx = Hx[ix](hx);
              if (void 0 === cx) {
                Ix.push(hx);
                continue
              }
              const Jx = Sx ? tx(cx) : Dx(xx, cx);
              if (Kx < ox) {
                let xx = Kx++;
                for (; xx > 0 && rx[xx - 1] < Jx;) rx[xx] = rx[xx - 1], Ox[xx] = Ox[xx - 1], xx--;
                rx[xx] = Jx, Ox[xx] = hx
              } else if (Jx > rx[ox - 1]) {
                let xx = ox - 1;
                for (; xx > 0 && rx[xx - 1] < Jx;) rx[xx] = rx[xx - 1], Ox[xx] = Ox[xx - 1], xx--;
                rx[xx] = Jx, Ox[xx] = hx
              }
            }
            for (let xx = 0; xx < Kx; xx++) Xx.push(Ox[xx])
          } else
            for (const xx of cx) {
              if (Xx.length >= ox) break;
              Xx.push(xx)
            }
          for (const xx of Ix) cx.delete(xx);
          const Nx = Xx.length;
          let Ax = hx.sentByView.get(Ox);
          void 0 === Ax && (Ax = new Set, hx.sentByView.set(Ox, Ax));
          for (let Ox = 0; Ox < Nx; Ox++) {
            const rx = Xx[Ox],
              hx = Hx[ix](rx);
            if (void 0 === hx) {
              cx.delete(rx);
              continue
            }
            xx._addImmediate(hx);
            const tx = hx[jx];
            if (void 0 !== tx) {
              const Hx = hx[Jx];
              let Ox = xx.changes.get(Hx);
              void 0 === Ox && (Ox = new Map, xx.changes.set(Hx, Ox));
              const rx = tx.metadata;
              tx.forEachLive((xx => {
                ZH.hasUnreliableAtIndex(rx, xx) || Ox.set(xx, Kx.ADD)
              }))
            }
            cx.delete(rx), Ax.add(rx)
          }
        }
      }
      discardChanges() {
        const xx = this.root.changes;
        let Hx = xx.next;
        const Ox = this.root;
        for (; Hx;) {
          const xx = Hx.next;
          Hx.changeTree.endEncode(), Ox.releaseNode(Hx), Hx = xx
        }
        xx.next = void 0, xx.tail = void 0
      }
      discardUnreliableChanges() {
        const xx = this.root.unreliableChanges;
        let Hx = xx.next;
        const Ox = this.root;
        for (; Hx;) {
          const xx = Hx.next;
          Hx.changeTree.endEncodeUnreliable(), Ox.releaseNode(Hx), Hx = xx
        }
        xx.next = void 0, xx.tail = void 0
      }
      tryEncodeTypeId(xx, Hx, Ox, rx) {
        const Kx = this.context.getTypeId(Hx),
          hx = this.context.getTypeId(Ox);
        void 0 !== hx ? Kx !== hx && (xx[rx.offset++] = 213, HH.number(xx, hx, rx)) : console.warn(`@colyseus/schema WARNING: Class "${Ox.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const Hx = 0 === xx.activeViews.size;
        for (const Ox of xx.streamTrees)
          if (Hx ? MH(Ox) : bH(Ox, xx)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Vr extends Error {
      constructor(xx) {
        super(xx), this.name = "DecodingWarning"
      }
    }
    const wr = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Br {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(xx, Hx), void 0 === Hx[Jx] ? (wr.value = xx, Object.defineProperty(Hx, Jx, wr)) : Hx[Jx] !== xx && (Hx[Jx] = xx), Ox && (this.refCount[xx] = (this.refCount[xx] || 0) + 1), this.deletedRefs.has(xx) && this.deletedRefs.delete(xx)
      }
      removeRef(xx) {
        const Hx = this.refCount[xx];
        if (void 0 !== Hx)
          if (0 !== Hx)(this.refCount[xx] = Hx - 1) <= 0 && this.deletedRefs.add(xx);
          else try {
            const Hx = this.refs.get(xx);
            throw new Vr(`trying to remove refId '${xx}' with 0 refCount (${Hx.constructor.name}: ${JSON.stringify(Hx)})`)
          } catch (hK) {
            console.warn(hK)
          } else try {
            throw new Vr("trying to remove refId that doesn't exist: " + xx)
          } catch (hK) {
            console.warn(hK)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((xx => {
          if (this.refCount[xx] > 0) return;
          const Hx = this.refs.get(xx),
            Ox = Hx.constructor[Symbol.metadata];
          if (null != Ox)
            for (const rx in Ox) {
              const xx = Hx[Ox[rx].name];
              if ("object" === typeof xx && xx) {
                const Hx = xx[Jx];
                void 0 === Hx || this.deletedRefs.has(Hx) || this.removeRef(Hx)
              }
            } else "function" === typeof Hx[Nx] && Array.from(Hx.values()).forEach((xx => {
              const Hx = xx[Jx];
              void 0 === Hx || this.deletedRefs.has(Hx) || this.removeRef(Hx)
            }));
          this.refs.delete(xx), delete this.refCount[xx], delete this.callbacks[xx]
        })), this.deletedRefs.clear()
      }
      addCallback(xx, Hx, Ox) {
        if (void 0 === xx) {
          const xx = "number" === typeof Hx ? Kx[Hx] : Hx;
          throw new Error(`Can't addCallback on '${xx}' (refId is undefined)`)
        }
        return this.callbacks[xx] || (this.callbacks[xx] = {}), this.callbacks[xx][Hx] || (this.callbacks[xx][Hx] = []), this.callbacks[xx][Hx].push(Ox), () => this.removeCallback(xx, Hx, Ox)
      }
      removeCallback(xx, Hx, Ox) {
        const rx = this.callbacks?.[xx]?.[Hx]?.indexOf(Ox);
        void 0 !== rx && -1 !== rx && Qr(this.callbacks[xx][Hx], rx)
      }
    }
    class Zr {
      context;
      state;
      root;
      currentRefId = 0;
      Aq;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(xx, Hx) {
        this.setState(xx), this.context = Hx || new RH(xx.constructor)
      }
      setState(xx) {
        this.state = xx, this.root = new Br, this.root.addRef(0, xx)
      }
      decode(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Kx = void 0 !== this.Aq ? [] : null,
          hx = this.root,
          cx = xx.byteLength;
        let Jx = Ox.constructor[Dx];
        for (this.currentRefId = 0; Hx.offset < cx;) {
          if (xx[Hx.offset] == rx) {
            Hx.offset++, Ox[ax]?.();
            const rx = TH.number(xx, Hx),
              Kx = hx.refs.get(rx);
            Kx ? (Ox = Kx, Jx = Ox.constructor[Dx], this.currentRefId = rx) : (console.error(`"refId" not found: ${rx}`, {
              previousRef: Ox,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(xx, Hx, cx));
            continue
          } - 1 !== Jx(this, xx, Hx, Ox, Kx) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(xx, Hx, cx))
        }
        return Ox[ax]?.(), null !== this.resyncVisited && function(xx, Hx) {
          xx.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : RO(xx, xx.state, new Set, Hx)
        }(this, Kx), null !== Kx && this.Aq?.(Kx), hx.garbageCollectDeletedRefs(), Kx
      }
      decodeResync(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(xx, Hx)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(xx, Hx, Ox) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Kx = {
          offset: Hx.offset
        };
        for (; Hx.offset < Ox && (xx[Hx.offset] !== rx || (Kx.offset = Hx.offset + 1, !this.root.refs.has(TH.number(xx, Kx))));) Hx.offset++
      }
      getInstanceType(xx, Hx, Ox) {
        let rx;
        if (213 === xx[Hx.offset]) {
          Hx.offset++;
          const Ox = TH.number(xx, Hx);
          rx = this.context.get(Ox)
        }
        return rx || Ox
      }
      createInstanceOfType(xx) {
        return xx.initializeForDecoder()
      }
      removeChildRefs(xx, Hx) {
        const Ox = "string" !== typeof xx[Nx],
          rx = xx[Jx];
        xx.forEach(((hx, cx) => {
          Hx?.push({
            ref: xx,
            refId: rx,
            op: Kx.DELETE,
            field: cx,
            value: void 0,
            previousValue: hx
          }), Ox && this.root.removeRef(hx[Jx])
        }))
      }
    }
    const gr = ur({
        min: Xr.float64(),
        max: Xr.float64(),
        bits: Xr.uint8(),
        mode: Xr.uint8()
      }, "QuantizedDescriptor"),
      Cr = ur({
        name: Xr.string(),
        type: Xr.string(),
        referencedType: Xr.number(),
        childPrimitive: Xr.string(),
        quantized: Xr.ref(gr).optional()
      }, "ReflectionField"),
      kr = ur({
        id: Xr.number(),
        extendsId: Xr.number(),
        fields: Xr.array(Cr)
      }, "ReflectionType"),
      yr = ur({
        types: Xr.array(kr),
        rootType: Xr.number()
      }, "Reflection");

    function vr(xx) {
      const Hx = xx.root,
        Ox = Hx.callbacks,
        rx = new WeakMap;
      let hx;

      function cx(xx, Ox) {
        let Sx = Ox.instance?.constructor[Symbol.metadata] || xx,
          Dx = Ox.instance && "function" === typeof Ox.instance.forEach || xx && !Gr.is(xx);
        if (Sx && !Dx) {
          const xx = function(xx, Kx, cx, tx) {
            return tx && void 0 !== Ox.instance[Kx] && !rx.has(hx) && cx(Ox.instance[Kx], void 0), Hx.addCallback(xx[Jx], Kx, cx)
          };
          return new Proxy({
            listen: function(Hx, Kx) {
              let cx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Ox.instance) return xx(Ox.instance, Hx, Kx, cx);
              {
                let Jx = () => {};
                return Ox.onInstanceAvailable(((Ox, tx) => {
                  Jx = xx(Ox, Hx, Kx, cx && tx && !rx.has(hx))
                })), () => Jx()
              }
            },
            onChange: function(xx) {
              return Hx.addCallback(Ox.instance[Jx], Kx.REPLACE, xx)
            },
            bindTo: function(xx, rx) {
              return rx || (rx = Object.keys(Sx).map((xx => Sx[xx].name))), Hx.addCallback(Ox.instance[Jx], Kx.REPLACE, (() => {
                rx.forEach((Hx => xx[Hx] = Ox.instance[Hx]))
              }))
            }
          }, {
            get(xx, Hx) {
              const rx = Sx[Sx[Hx]];
              if (rx) {
                const xx = Ox.instance?.[Hx],
                  Kx = rx => {
                    const Kx = tx(Ox.instance).listen(Hx, ((xx, Hx) => {
                      rx(xx, !1), Kx?.()
                    }), !1);
                    void 0 !== xx?.[Jx] && rx(xx, !0)
                  };
                return cx(rx.type, {
                  instance: void 0 !== xx?.[Jx] && xx,
                  parentInstance: Ox.instance,
                  onInstanceAvailable: Kx
                })
              }
              return xx[Hx]
            },
            has: (xx, Hx) => void 0 !== Sx[Hx],
            set(xx, Hx, Ox) {
              throw new Error("not allowed")
            },
            deleteProperty(xx, Hx) {
              throw new Error("not allowed")
            }
          })
        } {
          const xx = function(xx, Ox, cx) {
              return cx && xx.forEach(((xx, Hx) => Ox(xx, Hx))), Hx.addCallback(xx[Jx], Kx.ADD, ((xx, Hx) => {
                rx.set(Ox, !0), hx = Ox, Ox(xx, Hx), rx.delete(Ox), hx = void 0
              }))
            },
            cx = function(xx, Ox) {
              return Hx.addCallback(xx[Jx], Kx.DELETE, Ox)
            },
            tx = function(xx, Ox) {
              return Hx.addCallback(xx[Jx], Kx.REPLACE, Ox)
            };
          return new Proxy({
            lF: function(Hx) {
              let Kx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Ox.instance) return xx(Ox.instance, Hx, Kx && !rx.has(hx));
              if (Ox.onInstanceAvailable) {
                let cx = () => {};
                return Ox.onInstanceAvailable(((Ox, Jx) => {
                  cx = xx(Ox, Hx, Kx && Jx && !rx.has(hx))
                })), () => cx()
              }
            },
            aU: function(xx) {
              if (Ox.instance) return cx(Ox.instance, xx);
              if (Ox.onInstanceAvailable) {
                let Hx = () => {};
                return Ox.onInstanceAvailable((Ox => {
                  Hx = cx(Ox, xx)
                })), () => Hx()
              }
            },
            onChange: function(xx) {
              if (Ox.instance) return tx(Ox.instance, xx);
              if (Ox.onInstanceAvailable) {
                let Hx = () => {};
                return Ox.onInstanceAvailable((Ox => {
                  Hx = tx(Ox, xx)
                })), () => Hx()
              }
            }
          }, {
            get(xx, Hx) {
              if (!xx[Hx]) throw new Error(`Can't access '${Hx}' through callback proxy. access the instance directly.`);
              return xx[Hx]
            },
            has: (xx, Hx) => void 0 !== xx[Hx],
            set(xx, Hx, Ox) {
              throw new Error("not allowed")
            },
            deleteProperty(xx, Hx) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function tx(xx) {
        return cx(void 0, {
          instance: xx
        })
      }
      return xx.Aq = function(xx) {
        const Hx = new Set;
        for (let rx = 0, hx = xx.length; rx < hx; rx++) {
          const hx = xx[rx],
            cx = hx.refId,
            tx = hx.ref,
            Sx = Ox[cx];
          if (Sx) {
            if ((hx.op & Kx.DELETE) === Kx.DELETE && Gr.isSchema(hx.previousValue)) {
              const xx = Ox[hx.previousValue[Jx]]?.[Kx.DELETE];
              for (let Hx = xx?.length - 1; Hx >= 0; Hx--) xx[Hx]()
            }
            if (Gr.isSchema(tx)) {
              if (!Hx.has(cx)) {
                const xx = Sx?.[Kx.REPLACE];
                for (let Hx = xx?.length - 1; Hx >= 0; Hx--) xx[Hx]()
              }
              if (Sx.hasOwnProperty(hx.field)) {
                const xx = Sx[hx.field];
                for (let Hx = xx?.length - 1; Hx >= 0; Hx--) xx[Hx](hx.value, hx.previousValue)
              }
            } else {
              if ((hx.op & Kx.DELETE) === Kx.DELETE) {
                if (void 0 !== hx.previousValue) {
                  const xx = Sx[Kx.DELETE];
                  for (let Hx = xx?.length - 1; Hx >= 0; Hx--) xx[Hx](hx.previousValue, hx.dynamicIndex ?? hx.field)
                }
                if ((hx.op & Kx.ADD) === Kx.ADD) {
                  const xx = Sx[Kx.ADD];
                  for (let Hx = xx?.length - 1; Hx >= 0; Hx--) xx[Hx](hx.value, hx.dynamicIndex ?? hx.field)
                }
              } else if ((hx.op & Kx.ADD) === Kx.ADD && hx.previousValue !== hx.value) {
                const xx = Sx[Kx.ADD];
                for (let Hx = xx?.length - 1; Hx >= 0; Hx--) xx[Hx](hx.value, hx.dynamicIndex ?? hx.field)
              }
              if (hx.value !== hx.previousValue && (void 0 !== hx.value || void 0 !== hx.previousValue)) {
                const xx = Sx[Kx.REPLACE];
                for (let Hx = xx?.length - 1; Hx >= 0; Hx--) xx[Hx](hx.value, hx.dynamicIndex ?? hx.field)
              }
            }
            Hx.add(cx)
          }
        }
      }, tx
    }

    function xK(xx, Hx) {
      xx.Aq = Hx
    }
    yr.encode = function(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Ox = xx.context,
        rx = new yr,
        Kx = new Lr(rx),
        hx = Ox.schemas.get(xx.state.constructor);
      hx > 0 && (rx.rootType = hx);
      const cx = new Set,
        Jx = {},
        tx = xx => {
          if (void 0 === xx.extendsId || cx.has(xx.extendsId)) {
            cx.add(xx.id), rx.types.push(xx);
            const Hx = Jx[xx.id];
            void 0 !== Hx && (delete Jx[xx.id], Hx.forEach((xx => tx(xx))))
          } else void 0 === Jx[xx.extendsId] && (Jx[xx.extendsId] = []), Jx[xx.extendsId].push(xx)
        };
      Ox.schemas.forEach(((xx, Hx) => {
        const rx = new kr;
        rx.id = Number(xx);
        const Kx = Object.getPrototypeOf(Hx);
        Kx !== Gr && (rx.extendsId = Ox.schemas.get(Kx));
        const hx = Hx[Symbol.metadata];
        if (hx !== Kx[Symbol.metadata]) {
          const xx = hx[ux] ?? -1;
          for (let Hx = 0; Hx <= xx; Hx++) {
            const xx = hx[Hx];
            if (void 0 === xx) continue;
            const Kx = xx.name;
            if (!Object.prototype.hasOwnProperty.call(hx, Kx)) continue;
            const cx = new Cr;
            let Jx;
            if (cx.name = Kx, "string" === typeof xx.type) Jx = xx.type;
            else if (lH(xx.type)) {
              const Hx = xx.type.quantized;
              Jx = "quantized";
              const Ox = new gr;
              Ox.min = Hx.min, Ox.max = Hx.max, Ox.bits = Hx.bits, Ox.mode = Hx.wrap ? 1 : 0, cx.quantized = Ox
            } else {
              let Hx;
              Gr.is(xx.type) ? (Jx = "ref", Hx = xx.type) : (Jx = Object.keys(xx.type)[0], "string" === typeof xx.type[Jx] ? cx.childPrimitive = xx.type[Jx] : Hx = xx.type[Jx]), cx.referencedType = Hx ? Ox.getTypeId(Hx) : -1
            }
            cx.type = Jx, rx.fields.push(cx)
          }
        }
        tx(rx)
      }));
      for (const Sx in Jx) Jx[Sx].forEach((xx => rx.types.push(xx)));
      return Kx.encodeAll(Hx).slice(0, Hx.offset)
    }, yr.decode = function(xx, Hx) {
      const Ox = new yr;
      new Zr(Ox).decode(xx, Hx);
      const rx = new RH;
      Ox.types.forEach((xx => {
        const Hx = rx.get(xx.extendsId) ?? Gr,
          Ox = class extends Hx {};
        RH.register(Ox), rx.add(Ox, xx.id)
      }), {});
      Ox.types.forEach((xx => {
        const Hx = rx.get(xx.id),
          Kx = ZH.initialize(Hx),
          hx = [];
        let cx = xx;
        do {
          hx.push(cx), cx = Ox.types.find((xx => xx.id === cx.extendsId))
        } while (cx);
        let Jx = 0;
        hx.reverse().forEach((xx => {
          ((xx, Hx, Ox) => {
            Hx.fields.forEach(((Hx, Kx) => {
              const hx = Ox + Kx;
              if (void 0 !== Hx.quantized) {
                const Ox = Hx.quantized;
                ZH.addField(xx, hx, Hx.name, {
                  quantized: nH({
                    min: Ox.min,
                    max: Ox.max,
                    bits: Ox.bits,
                    mode: 1 === Ox.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Hx.referencedType) {
                const Ox = Hx.type,
                  Kx = rx.get(Hx.referencedType) ?? Hx.childPrimitive;
                "ref" === Ox ? ZH.addField(xx, hx, Hx.name, Kx) : ZH.addField(xx, hx, Hx.name, {
                  [Ox]: Kx
                })
              } else ZH.addField(xx, hx, Hx.name, Hx.type)
            }))
          })(Kx, xx, Jx), Jx += xx.fields.length
        }))
      }));
      const Kx = new(rx.get(Ox.rootType || 0));
      return new Zr(Kx, rx)
    }, yr.makeEncodable = function(xx) {
      const Hx = xx[Symbol.metadata];
      if (!Hx) return xx;
      const Ox = Hx[ux];
      if (void 0 === Ox) return xx;
      for (let rx = 0; rx <= Ox; rx++) {
        const Ox = Hx[rx];
        Ox && ZH.defineField(xx, Hx, rx, Ox.name, Ox.type)
      }
      return Object.prototype.hasOwnProperty.call(xx, Yx) && delete xx[Yx], xx
    };
    class HK {
      Mo;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(xx) {
        this.Mo = xx, this.Mo.Aq = this.Aq.bind(this)
      }
      get callbacks() {
        return this.Mo.root.callbacks
      }
      get state() {
        return this.Mo.state
      }
      addCallback(xx, Hx, Ox) {
        return this.Mo.root.addCallback(xx, Hx, Ox)
      }
      addCallbackOrWaitCollectionAvailable(xx, Hx, Ox, rx) {
        let hx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cx = () => {};
        const tx = () => cx(),
          Sx = xx[Hx];
        if (Sx && void 0 !== Sx[Jx]) return hx = hx && !1 === this.isTriggering, Ox === Kx.ADD && hx && Sx.forEach(((xx, Hx) => {
          rx(xx, Hx)
        })), this.addCallback(Sx[Jx], Ox, rx);
        {
          let Kx;
          return Kx = this.addCallback(xx[Jx], Hx, ((xx, Hx) => {
            null !== xx && void 0 !== xx && (Kx(), cx = this.addCallback(xx[Jx], Ox, rx))
          })), cx = Kx, tx
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(xx, Hx, Ox) {
        let rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        rx = rx && !1 === this.isTriggering;
        const Kx = xx[Hx];
        return rx && null !== Kx && void 0 !== Kx && Ox(Kx, void 0), this.addCallback(xx[Jx], Hx, Ox)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const xx = arguments.length <= 0 ? void 0 : arguments[0],
            Hx = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(xx[Jx], Kx.REPLACE, Hx)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Kx.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Kx.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      lF() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Kx.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Kx.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      aU() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Kx.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Kx.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(xx, Hx, Ox) {
        let rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const hx = xx.constructor[Symbol.metadata];
        Ox || (Ox = Object.keys(hx).filter((xx => !isNaN(Number(xx)))).map((xx => hx[xx].name)));
        const cx = () => {
          for (const rx of Ox) {
            const Ox = xx[rx];
            void 0 !== Ox && (Hx[rx] = Ox)
          }
        };
        return rx && cx(), this.addCallback(xx[Jx], Kx.REPLACE, cx)
      }
      Aq(xx) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Hx = 0, Ox = xx.length; Hx < Ox; Hx++) {
          const Ox = xx[Hx],
            rx = Ox.refId,
            hx = Ox.ref,
            cx = this.callbacks[rx];
          if (cx) {
            if ((Ox.op & Kx.DELETE) === Kx.DELETE && Gr.isSchema(Ox.previousValue)) {
              const xx = Ox.previousValue[Jx],
                Hx = this.callbacks[xx]?.[Kx.DELETE];
              if (Hx)
                for (let Ox = Hx.length - 1; Ox >= 0; Ox--) try {
                  Hx[Ox]()
                } catch (hK) {
                  console.error(hK)
                }
            }
            if (Gr.isSchema(hx)) {
              if (!this.uniqueRefIds.has(rx)) {
                const xx = cx[Kx.REPLACE];
                if (xx)
                  for (let Hx = xx.length - 1; Hx >= 0; Hx--) try {
                    xx[Hx]()
                  } catch (hK) {
                    console.error(hK)
                  }
              }
              const xx = cx[Ox.field];
              if (xx)
                for (let Hx = xx.length - 1; Hx >= 0; Hx--) try {
                  xx[Hx](Ox.value, Ox.previousValue)
                } catch (hK) {
                  console.error(hK)
                }
            } else {
              const xx = Ox.dynamicIndex ?? Ox.field;
              if ((Ox.op & Kx.DELETE) === Kx.DELETE) {
                if (void 0 !== Ox.previousValue) {
                  const Hx = cx[Kx.DELETE];
                  if (Hx)
                    for (let rx = Hx.length - 1; rx >= 0; rx--) try {
                      Hx[rx](Ox.previousValue, xx)
                    } catch (hK) {
                      console.error(hK)
                    }
                }
                if ((Ox.op & Kx.ADD) === Kx.ADD) {
                  const Hx = cx[Kx.ADD];
                  if (Hx)
                    for (let rx = Hx.length - 1; rx >= 0; rx--) try {
                      Hx[rx](Ox.value, xx)
                    } catch (hK) {
                      console.error(hK)
                    }
                }
              } else if ((Ox.op & Kx.ADD) === Kx.ADD && Ox.previousValue !== Ox.value) {
                const Hx = cx[Kx.ADD];
                if (Hx)
                  for (let rx = Hx.length - 1; rx >= 0; rx--) try {
                    Hx[rx](Ox.value, xx)
                  } catch (hK) {
                    console.error(hK)
                  }
              }
              if (Ox.value !== Ox.previousValue) {
                const Hx = cx[Kx.REPLACE];
                if (Hx)
                  for (let rx = Hx.length - 1; rx >= 0; rx--) try {
                    Hx[rx](xx, Ox.value)
                  } catch (hK) {
                    console.error(hK)
                  }
              }
            }
            this.uniqueRefIds.add(rx)
          }
        }
        this.isTriggering = !1
      }
    }
    const OK = {
      get(xx) {
        if (xx instanceof Zr) return new HK(xx);
        if ("Mo" in xx.RP) return new HK(xx.RP.Mo);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(xx) {
        if (xx instanceof Zr) return vr(xx);
        if ("Mo" in xx.RP) return vr(xx.RP.Mo);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (xx, Hx) => xK(xx, Hx)
    };
    class rK {
      _free = [];
      _factory;
      _maxSize;
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = xx, this._maxSize = Hx.maxSize ?? 1 / 0;
        const Ox = Hx.preallocate ?? 0;
        for (let rx = 0; rx < Ox; rx++) this._free.push(xx())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(xx) {
        Gr.reset(xx), this._free.length < this._maxSize && this._free.push(xx)
      }
      get size() {
        return this._free.length
      }
    }

    function KK(xx) {
      return new rK((() => new xx), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    zH("map", {
      constructor: Kr
    }), zH("array", {
      constructor: Or
    }), zH("set", {
      constructor: cr
    }), zH("collection", {
      constructor: hr
    })
  },
  10651: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      __addDisposableResource: () => lx,
      __assign: () => hx,
      __asyncDelegator: () => Fx,
      __asyncGenerator: () => Yx,
      __asyncValues: () => ux,
      __await: () => Wx,
      __awaiter: () => Ix,
      __classPrivateFieldGet: () => mx,
      __classPrivateFieldIn: () => nx,
      __classPrivateFieldSet: () => sx,
      __createBinding: () => Nx,
      __decorate: () => Jx,
      __disposeResources: () => px,
      __esDecorate: () => Sx,
      __exportStar: () => Ax,
      __extends: () => Kx,
      __generator: () => jx,
      __importDefault: () => Qx,
      __importStar: () => Mx,
      __makeTemplateObject: () => dx,
      __metadata: () => Xx,
      __param: () => tx,
      __propKey: () => ox,
      __read: () => Tx,
      __rest: () => cx,
      __rewriteRelativeImportExtension: () => Ex,
      __runInitializers: () => Dx,
      __setFunctionName: () => ix,
      __spread: () => ax,
      __spreadArray: () => zx,
      __spreadArrays: () => Px,
      __values: () => fx,
      default: () => Rx
    });
    var rx = function(xx, Hx) {
      return rx = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(xx, Hx) {
        xx.__proto__ = Hx
      } || function(xx, Hx) {
        for (var Ox in Hx) Object.prototype.hasOwnProperty.call(Hx, Ox) && (xx[Ox] = Hx[Ox])
      }, rx(xx, Hx)
    };

    function Kx(xx, Hx) {
      if ("function" !== typeof Hx && null !== Hx) throw new TypeError("Class extends value " + String(Hx) + " is not a constructor or null");

      function Ox() {
        this.constructor = xx
      }
      rx(xx, Hx), xx.prototype = null === Hx ? Object.create(Hx) : (Ox.prototype = Hx.prototype, new Ox)
    }
    var hx = function() {
      return hx = Object.assign || function(xx) {
        for (var Hx, Ox = 1, rx = arguments.length; Ox < rx; Ox++)
          for (var Kx in Hx = arguments[Ox]) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx]);
        return xx
      }, hx.apply(this, arguments)
    };

    function cx(xx, Hx) {
      var Ox = {};
      for (var rx in xx) Object.prototype.hasOwnProperty.call(xx, rx) && Hx.indexOf(rx) < 0 && (Ox[rx] = xx[rx]);
      if (null != xx && "function" === typeof Object.getOwnPropertySymbols) {
        var Kx = 0;
        for (rx = Object.getOwnPropertySymbols(xx); Kx < rx.length; Kx++) Hx.indexOf(rx[Kx]) < 0 && Object.prototype.propertyIsEnumerable.call(xx, rx[Kx]) && (Ox[rx[Kx]] = xx[rx[Kx]])
      }
      return Ox
    }

    function Jx(xx, Hx, Ox, rx) {
      var Kx, hx = arguments.length,
        cx = hx < 3 ? Hx : null === rx ? rx = Object.getOwnPropertyDescriptor(Hx, Ox) : rx;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) cx = Reflect.decorate(xx, Hx, Ox, rx);
      else
        for (var Jx = xx.length - 1; Jx >= 0; Jx--)(Kx = xx[Jx]) && (cx = (hx < 3 ? Kx(cx) : hx > 3 ? Kx(Hx, Ox, cx) : Kx(Hx, Ox)) || cx);
      return hx > 3 && cx && Object.defineProperty(Hx, Ox, cx), cx
    }

    function tx(xx, Hx) {
      return function(Ox, rx) {
        Hx(Ox, rx, xx)
      }
    }

    function Sx(xx, Hx, Ox, rx, Kx, hx) {
      function cx(xx) {
        if (void 0 !== xx && "function" !== typeof xx) throw new TypeError("Function expected");
        return xx
      }
      for (var Jx, tx = rx.kind, Sx = "getter" === tx ? "get" : "setter" === tx ? "set" : "value", Dx = !Hx && xx ? rx.static ? xx : xx.prototype : null, ox = Hx || (Dx ? Object.getOwnPropertyDescriptor(Dx, rx.name) : {}), ix = !1, Xx = Ox.length - 1; Xx >= 0; Xx--) {
        var Ix = {};
        for (var jx in rx) Ix[jx] = "access" === jx ? {} : rx[jx];
        for (var jx in rx.access) Ix.access[jx] = rx.access[jx];
        Ix.addInitializer = function(xx) {
          if (ix) throw new TypeError("Cannot add initializers after decoration has completed");
          hx.push(cx(xx || null))
        };
        var Nx = (0, Ox[Xx])("accessor" === tx ? {
          get: ox.get,
          set: ox.set
        } : ox[Sx], Ix);
        if ("accessor" === tx) {
          if (void 0 === Nx) continue;
          if (null === Nx || "object" !== typeof Nx) throw new TypeError("Object expected");
          (Jx = cx(Nx.get)) && (ox.get = Jx), (Jx = cx(Nx.set)) && (ox.set = Jx), (Jx = cx(Nx.init)) && Kx.unshift(Jx)
        } else(Jx = cx(Nx)) && ("field" === tx ? Kx.unshift(Jx) : ox[Sx] = Jx)
      }
      Dx && Object.defineProperty(Dx, rx.name, ox), ix = !0
    }

    function Dx(xx, Hx, Ox) {
      for (var rx = arguments.length > 2, Kx = 0; Kx < Hx.length; Kx++) Ox = rx ? Hx[Kx].call(xx, Ox) : Hx[Kx].call(xx);
      return rx ? Ox : void 0
    }

    function ox(xx) {
      return "symbol" === typeof xx ? xx : "".concat(xx)
    }

    function ix(xx, Hx, Ox) {
      return "symbol" === typeof Hx && (Hx = Hx.description ? "[".concat(Hx.description, "]") : ""), Object.defineProperty(xx, "name", {
        configurable: !0,
        value: Ox ? "".concat(Ox, " ", Hx) : Hx
      })
    }

    function Xx(xx, Hx) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(xx, Hx)
    }

    function Ix(xx, Hx, Ox, rx) {
      return new(Ox || (Ox = Promise))((function(Kx, hx) {
        function cx(xx) {
          try {
            tx(rx.next(xx))
          } catch (Hx) {
            hx(Hx)
          }
        }

        function Jx(xx) {
          try {
            tx(rx.throw(xx))
          } catch (Hx) {
            hx(Hx)
          }
        }

        function tx(xx) {
          var Hx;
          xx.done ? Kx(xx.value) : (Hx = xx.value, Hx instanceof Ox ? Hx : new Ox((function(xx) {
            xx(Hx)
          }))).then(cx, Jx)
        }
        tx((rx = rx.apply(xx, Hx || [])).next())
      }))
    }

    function jx(xx, Hx) {
      var Ox, rx, Kx, hx = {
          label: 0,
          sent: function() {
            if (1 & Kx[0]) throw Kx[1];
            return Kx[1]
          },
          trys: [],
          ops: []
        },
        cx = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return cx.next = Jx(0), cx.throw = Jx(1), cx.return = Jx(2), "function" === typeof Symbol && (cx[Symbol.iterator] = function() {
        return this
      }), cx;

      function Jx(Jx) {
        return function(tx) {
          return function(Jx) {
            if (Ox) throw new TypeError("Generator is already executing.");
            for (; cx && (cx = 0, Jx[0] && (hx = 0)), hx;) try {
              if (Ox = 1, rx && (Kx = 2 & Jx[0] ? rx.return : Jx[0] ? rx.throw || ((Kx = rx.return) && Kx.call(rx), 0) : rx.next) && !(Kx = Kx.call(rx, Jx[1])).done) return Kx;
              switch (rx = 0, Kx && (Jx = [2 & Jx[0], Kx.value]), Jx[0]) {
                case 0:
                case 1:
                  Kx = Jx;
                  break;
                case 4:
                  return hx.label++, {
                    value: Jx[1],
                    done: !1
                  };
                case 5:
                  hx.label++, rx = Jx[1], Jx = [0];
                  continue;
                case 7:
                  Jx = hx.ops.pop(), hx.trys.pop();
                  continue;
                default:
                  if (!(Kx = (Kx = hx.trys).length > 0 && Kx[Kx.length - 1]) && (6 === Jx[0] || 2 === Jx[0])) {
                    hx = 0;
                    continue
                  }
                  if (3 === Jx[0] && (!Kx || Jx[1] > Kx[0] && Jx[1] < Kx[3])) {
                    hx.label = Jx[1];
                    break
                  }
                  if (6 === Jx[0] && hx.label < Kx[1]) {
                    hx.label = Kx[1], Kx = Jx;
                    break
                  }
                  if (Kx && hx.label < Kx[2]) {
                    hx.label = Kx[2], hx.ops.push(Jx);
                    break
                  }
                  Kx[2] && hx.ops.pop(), hx.trys.pop();
                  continue
              }
              Jx = Hx.call(xx, hx)
            } catch (tx) {
              Jx = [6, tx], rx = 0
            } finally {
              Ox = Kx = 0
            }
            if (5 & Jx[0]) throw Jx[1];
            return {
              value: Jx[0] ? Jx[1] : void 0,
              done: !0
            }
          }([Jx, tx])
        }
      }
    }
    var Nx = Object.create ? function(xx, Hx, Ox, rx) {
      void 0 === rx && (rx = Ox);
      var Kx = Object.getOwnPropertyDescriptor(Hx, Ox);
      Kx && !("get" in Kx ? !Hx.__esModule : Kx.writable || Kx.configurable) || (Kx = {
        enumerable: !0,
        get: function() {
          return Hx[Ox]
        }
      }), Object.defineProperty(xx, rx, Kx)
    } : function(xx, Hx, Ox, rx) {
      void 0 === rx && (rx = Ox), xx[rx] = Hx[Ox]
    };

    function Ax(xx, Hx) {
      for (var Ox in xx) "default" === Ox || Object.prototype.hasOwnProperty.call(Hx, Ox) || Nx(Hx, xx, Ox)
    }

    function fx(xx) {
      var Hx = "function" === typeof Symbol && Symbol.iterator,
        Ox = Hx && xx[Hx],
        rx = 0;
      if (Ox) return Ox.call(xx);
      if (xx && "number" === typeof xx.length) return {
        next: function() {
          return xx && rx >= xx.length && (xx = void 0), {
            value: xx && xx[rx++],
            done: !xx
          }
        }
      };
      throw new TypeError(Hx ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Tx(xx, Hx) {
      var Ox = "function" === typeof Symbol && xx[Symbol.iterator];
      if (!Ox) return xx;
      var rx, Kx, hx = Ox.call(xx),
        cx = [];
      try {
        for (;
          (void 0 === Hx || Hx-- > 0) && !(rx = hx.next()).done;) cx.push(rx.value)
      } catch (Jx) {
        Kx = {
          error: Jx
        }
      } finally {
        try {
          rx && !rx.done && (Ox = hx.return) && Ox.call(hx)
        } finally {
          if (Kx) throw Kx.error
        }
      }
      return cx
    }

    function ax() {
      for (var xx = [], Hx = 0; Hx < arguments.length; Hx++) xx = xx.concat(Tx(arguments[Hx]));
      return xx
    }

    function Px() {
      for (var xx = 0, Hx = 0, Ox = arguments.length; Hx < Ox; Hx++) xx += arguments[Hx].length;
      var rx = Array(xx),
        Kx = 0;
      for (Hx = 0; Hx < Ox; Hx++)
        for (var hx = arguments[Hx], cx = 0, Jx = hx.length; cx < Jx; cx++, Kx++) rx[Kx] = hx[cx];
      return rx
    }

    function zx(xx, Hx, Ox) {
      if (Ox || 2 === arguments.length)
        for (var rx, Kx = 0, hx = Hx.length; Kx < hx; Kx++) !rx && Kx in Hx || (rx || (rx = Array.prototype.slice.call(Hx, 0, Kx)), rx[Kx] = Hx[Kx]);
      return xx.concat(rx || Array.prototype.slice.call(Hx))
    }

    function Wx(xx) {
      return this instanceof Wx ? (this.v = xx, this) : new Wx(xx)
    }

    function Yx(xx, Hx, Ox) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var rx, Kx = Ox.apply(xx, Hx || []),
        hx = [];
      return rx = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), cx("next"), cx("throw"), cx("return", (function(xx) {
        return function(Hx) {
          return Promise.resolve(Hx).then(xx, Sx)
        }
      })), rx[Symbol.asyncIterator] = function() {
        return this
      }, rx;

      function cx(xx, Hx) {
        Kx[xx] && (rx[xx] = function(Hx) {
          return new Promise((function(Ox, rx) {
            hx.push([xx, Hx, Ox, rx]) > 1 || Jx(xx, Hx)
          }))
        }, Hx && (rx[xx] = Hx(rx[xx])))
      }

      function Jx(xx, Hx) {
        try {
          (Ox = Kx[xx](Hx)).value instanceof Wx ? Promise.resolve(Ox.value.v).then(tx, Sx) : Dx(hx[0][2], Ox)
        } catch (rx) {
          Dx(hx[0][3], rx)
        }
        var Ox
      }

      function tx(xx) {
        Jx("next", xx)
      }

      function Sx(xx) {
        Jx("throw", xx)
      }

      function Dx(xx, Hx) {
        xx(Hx), hx.shift(), hx.length && Jx(hx[0][0], hx[0][1])
      }
    }

    function Fx(xx) {
      var Hx, Ox;
      return Hx = {}, rx("next"), rx("throw", (function(xx) {
        throw xx
      })), rx("return"), Hx[Symbol.iterator] = function() {
        return this
      }, Hx;

      function rx(rx, Kx) {
        Hx[rx] = xx[rx] ? function(Hx) {
          return (Ox = !Ox) ? {
            value: Wx(xx[rx](Hx)),
            done: !1
          } : Kx ? Kx(Hx) : Hx
        } : Kx
      }
    }

    function ux(xx) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Hx, Ox = xx[Symbol.asyncIterator];
      return Ox ? Ox.call(xx) : (xx = fx(xx), Hx = {}, rx("next"), rx("throw"), rx("return"), Hx[Symbol.asyncIterator] = function() {
        return this
      }, Hx);

      function rx(Ox) {
        Hx[Ox] = xx[Ox] && function(Hx) {
          return new Promise((function(rx, Kx) {
            (function(xx, Hx, Ox, rx) {
              Promise.resolve(rx).then((function(Hx) {
                xx({
                  value: Hx,
                  done: Ox
                })
              }), Hx)
            })(rx, Kx, (Hx = xx[Ox](Hx)).done, Hx.value)
          }))
        }
      }
    }

    function dx(xx, Hx) {
      return Object.defineProperty ? Object.defineProperty(xx, "raw", {
        value: Hx
      }) : xx.raw = Hx, xx
    }
    var Gx = Object.create ? function(xx, Hx) {
        Object.defineProperty(xx, "default", {
          enumerable: !0,
          value: Hx
        })
      } : function(xx, Hx) {
        xx.default = Hx
      },
      bx = function(xx) {
        return bx = Object.getOwnPropertyNames || function(xx) {
          var Hx = [];
          for (var Ox in xx) Object.prototype.hasOwnProperty.call(xx, Ox) && (Hx[Hx.length] = Ox);
          return Hx
        }, bx(xx)
      };

    function Mx(xx) {
      if (xx && xx.__esModule) return xx;
      var Hx = {};
      if (null != xx)
        for (var Ox = bx(xx), rx = 0; rx < Ox.length; rx++) "default" !== Ox[rx] && Nx(Hx, xx, Ox[rx]);
      return Gx(Hx, xx), Hx
    }

    function Qx(xx) {
      return xx && xx.__esModule ? xx : {
        default: xx
      }
    }

    function mx(xx, Hx, Ox, rx) {
      if ("a" === Ox && !rx) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Hx ? xx !== Hx || !rx : !Hx.has(xx)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Ox ? rx : "a" === Ox ? rx.call(xx) : rx ? rx.value : Hx.get(xx)
    }

    function sx(xx, Hx, Ox, rx, Kx) {
      if ("m" === rx) throw new TypeError("Private method is not writable");
      if ("a" === rx && !Kx) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Hx ? xx !== Hx || !Kx : !Hx.has(xx)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === rx ? Kx.call(xx, Ox) : Kx ? Kx.value = Ox : Hx.set(xx, Ox), Ox
    }

    function nx(xx, Hx) {
      if (null === Hx || "object" !== typeof Hx && "function" !== typeof Hx) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof xx ? Hx === xx : xx.has(Hx)
    }

    function lx(xx, Hx, Ox) {
      if (null !== Hx && void 0 !== Hx) {
        if ("object" !== typeof Hx && "function" !== typeof Hx) throw new TypeError("Object expected.");
        var rx, Kx;
        if (Ox) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          rx = Hx[Symbol.asyncDispose]
        }
        if (void 0 === rx) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          rx = Hx[Symbol.dispose], Ox && (Kx = rx)
        }
        if ("function" !== typeof rx) throw new TypeError("Object not disposable.");
        Kx && (rx = function() {
          try {
            Kx.call(this)
          } catch (xx) {
            return Promise.reject(xx)
          }
        }), xx.stack.push({
          value: Hx,
          dispose: rx,
          async: Ox
        })
      } else Ox && xx.stack.push({
        async: !0
      });
      return Hx
    }
    var ex = "function" === typeof SuppressedError ? SuppressedError : function(xx, Hx, Ox) {
      var rx = new Error(Ox);
      return rx.name = "SuppressedError", rx.error = xx, rx.suppressed = Hx, rx
    };

    function px(xx) {
      function Hx(Hx) {
        xx.error = xx.hasError ? new ex(Hx, xx.error, "An error was suppressed during disposal.") : Hx, xx.hasError = !0
      }
      var Ox, rx = 0;
      return function Kx() {
        for (; Ox = xx.stack.pop();) try {
          if (!Ox.async && 1 === rx) return rx = 0, xx.stack.push(Ox), Promise.resolve().then(Kx);
          if (Ox.dispose) {
            var hx = Ox.dispose.call(Ox.value);
            if (Ox.async) return rx |= 2, Promise.resolve(hx).then(Kx, (function(xx) {
              return Hx(xx), Kx()
            }))
          } else rx |= 1
        } catch (cx) {
          Hx(cx)
        }
        if (1 === rx) return xx.hasError ? Promise.reject(xx.error) : Promise.resolve();
        if (xx.hasError) throw xx.error
      }()
    }

    function Ex(xx, Hx) {
      return "string" === typeof xx && /^\.\.?\//.test(xx) ? xx.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(xx, Ox, rx, Kx, hx) {
        return Ox ? Hx ? ".jsx" : ".js" : !rx || Kx && hx ? rx + Kx + "." + hx.toLowerCase() + "js" : xx
      })) : xx
    }
    const Rx = {
      __extends: Kx,
      __assign: hx,
      __rest: cx,
      __decorate: Jx,
      __param: tx,
      __esDecorate: Sx,
      __runInitializers: Dx,
      __propKey: ox,
      __setFunctionName: ix,
      __metadata: Xx,
      __awaiter: Ix,
      __generator: jx,
      __createBinding: Nx,
      __exportStar: Ax,
      __values: fx,
      __read: Tx,
      __spread: ax,
      __spreadArrays: Px,
      __spreadArray: zx,
      __await: Wx,
      __asyncGenerator: Yx,
      __asyncDelegator: Fx,
      __asyncValues: ux,
      __makeTemplateObject: dx,
      __importStar: Mx,
      __importDefault: Qx,
      __classPrivateFieldGet: mx,
      __classPrivateFieldSet: sx,
      __classPrivateFieldIn: nx,
      __addDisposableResource: lx,
      __disposeResources: px,
      __rewriteRelativeImportExtension: Ex
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);