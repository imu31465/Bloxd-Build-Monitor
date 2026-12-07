export const id = 223;
export const ids = [223];
export const modules = {
  11635: (xx, px) => {
    px.discordURLBuilder = function(xx) {
      var px;
      const gx = (null === (px = null === window || void 0 === window ? void 0 : window.location) || void 0 === px ? void 0 : px.hostname) || "localhost",
        Zx = xx.hostname.split("."),
        Px = !xx.hostname.includes("trycloudflare.com") && !xx.hostname.includes("discordsays.com") && Zx.length > 2 ? `/${Zx[0]}` : "";
      return xx.pathname.startsWith("/.proxy") ? `${xx.protocol}//${gx}${Px}${xx.pathname}${xx.search}` : `${xx.protocol}//${gx}/.proxy/colyseus${Px}${xx.pathname}${xx.search}`
    }
  },
  11620: (xx, px, gx) => {
    var Zx, Px, Ux, bx, Fx = gx(11528),
      fx = gx(11629),
      zx = gx(11584);
    Zx = new WeakMap, Px = new WeakMap, Ux = new WeakMap, bx = new WeakMap, px.Auth = class {
      constructor(xx) {
        this.http = xx, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Zx.set(this, !1), Px.set(this, void 0), Ux.set(this, void 0), bx.set(this, zx.createNanoEvents()), fx.getItem(this.settings.key, (xx => this.token = xx))
      }
      set token(xx) {
        this.http.authToken = xx
      }
      get token() {
        return this.http.authToken
      }
      onChange(xx) {
        const px = Fx.__classPrivateFieldGet(this, bx, "f").on("change", xx);
        return Fx.__classPrivateFieldGet(this, Zx, "f") || Fx.__classPrivateFieldSet(this, Px, new Promise(((xx, px) => {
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
        })), "f"), Fx.__classPrivateFieldSet(this, Zx, !0, "f"), px
      }
      getUserData() {
        return Fx.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(xx, px, gx) {
        return Fx.__awaiter(this, void 0, void 0, (function*() {
          const Zx = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: xx,
              password: px,
              options: gx
            }
          })).data;
          return this.emitChange(Zx), Zx
        }))
      }
      signInWithEmailAndPassword(xx, px) {
        return Fx.__awaiter(this, void 0, void 0, (function*() {
          const gx = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: xx,
              password: px
            }
          })).data;
          return this.emitChange(gx), gx
        }))
      }
      signInAnonymously(xx) {
        return Fx.__awaiter(this, void 0, void 0, (function*() {
          const px = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: xx
            }
          })).data;
          return this.emitChange(px), px
        }))
      }
      sendPasswordResetEmail(xx) {
        return Fx.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: xx
            }
          })).data
        }))
      }
      signInWithProvider(xx) {
        return Fx.__awaiter(this, arguments, void 0, (function*(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((gx, Zx) => {
            const Px = px.width || 480,
              bx = px.height || 768,
              fx = this.token ? `?token=${this.token}` : "",
              zx = `Login with ${xx[0].toUpperCase()+xx.substring(1)}`,
              kx = this.http.client.getHttpEndpoint(`${px.prefix||`${this.settings.path}/provider`}/${xx}${fx}`),
              sx = screen.width / 2 - Px / 2,
              ax = screen.height / 2 - bx / 2;
            Fx.__classPrivateFieldSet(this, Ux, window.open(kx, zx, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Px + ", height=" + bx + ", top=" + ax + ", left=" + sx), "f");
            const wx = xx => {
                void 0 === xx.data.user && void 0 === xx.data.token || (clearInterval(Nx), Fx.__classPrivateFieldGet(this, Ux, "f").close(), Fx.__classPrivateFieldSet(this, Ux, void 0, "f"), window.removeEventListener("message", wx), void 0 !== xx.data.error ? Zx(xx.data.error) : (gx(xx.data), this.emitChange(xx.data)))
              },
              Nx = setInterval((() => {
                Fx.__classPrivateFieldGet(this, Ux, "f") && !Fx.__classPrivateFieldGet(this, Ux, "f").closed || (Fx.__classPrivateFieldSet(this, Ux, void 0, "f"), Zx("Fx"), window.removeEventListener("message", wx))
              }), 200);
            window.addEventListener("message", wx)
          }))
        }))
      }
      signOut() {
        return Fx.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(xx) {
        void 0 !== xx.token && (this.token = xx.token, null === xx.token ? fx.removeItem(this.settings.key) : fx.setItem(this.settings.key, xx.token)), Fx.__classPrivateFieldGet(this, bx, "f").emit("change", xx)
      }
    }
  },
  11523: (xx, px, gx) => {
    var Zx, Px = gx(11528),
      Ux = gx(11532),
      bx = gx(11538),
      Fx = gx(11605),
      fx = gx(11620),
      zx = gx(11635);
    class kx extends Error {
      constructor(xx, px) {
        super(xx), this.code = px, this.name = "MatchMakeError", Object.setPrototypeOf(this, kx.prototype)
      }
    }
    const sx = "undefined" !== typeof window && "undefined" !== typeof(null === (Zx = null === window || void 0 === window ? void 0 : window.location) || void 0 === Zx ? void 0 : Zx.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class ax {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sx,
          px = arguments.length > 1 ? arguments[1] : void 0;
        var gx, Zx;
        if ("string" === typeof xx) {
          const px = xx.startsWith("/") ? new URL(xx, sx) : new URL(xx),
            gx = "https:" === px.protocol || "wss:" === px.protocol,
            Zx = Number(px.port || (gx ? 443 : 80));
          this.settings = {
            hostname: px.hostname,
            pathname: px.pathname,
            port: Zx,
            secure: gx,
            searchParams: px.searchParams.toString() || void 0
          }
        } else void 0 === xx.port && (xx.port = xx.secure ? 443 : 80), void 0 === xx.pathname && (xx.pathname = ""), this.settings = xx;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Fx.HTTP(this, (null === px || void 0 === px ? void 0 : px.headers) || {}), this.auth = new fx.Auth(this.http), this.urlBuilder = null === px || void 0 === px ? void 0 : px.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Zx = null === (gx = null === window || void 0 === window ? void 0 : window.location) || void 0 === gx ? void 0 : gx.hostname) || void 0 === Zx ? void 0 : Zx.includes("discordsays.com")) && (this.urlBuilder = zx.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(xx) {
        return Px.__awaiter(this, arguments, void 0, (function*(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gx = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", xx, px, gx)
        }))
      }
      create(xx) {
        return Px.__awaiter(this, arguments, void 0, (function*(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gx = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", xx, px, gx)
        }))
      }
      join(xx) {
        return Px.__awaiter(this, arguments, void 0, (function*(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gx = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", xx, px, gx)
        }))
      }
      joinById(xx) {
        return Px.__awaiter(this, arguments, void 0, (function*(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gx = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", xx, px, gx)
        }))
      }
      reconnect(xx, px) {
        return Px.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof xx && "string" === typeof px) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [gx, Zx] = xx.split(":");
          if (!gx || !Zx) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", gx, {
            reconnectionToken: Zx
          }, px)
        }))
      }
      consumeSeatReservation(xx, px, gx) {
        return Px.__awaiter(this, void 0, void 0, (function*() {
          const Zx = this.createRoom(xx.room.name, px);
          Zx.roomId = xx.room.roomId, Zx.sessionId = xx.sessionId;
          const bx = {
            sessionId: Zx.sessionId
          };
          xx.reconnectionToken && (bx.reconnectionToken = xx.reconnectionToken);
          const Fx = gx || Zx;
          return Zx.connect(this.buildEndpoint(xx.room, bx, xx.protocol), xx.devMode && (() => Px.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Zx.roomId}'...`);
            let gx = 0;
            const Ux = () => Px.__awaiter(this, void 0, void 0, (function*() {
              gx++;
              try {
                yield this.consumeSeatReservation(xx, px, Fx), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Zx.roomId}'`)
              } catch (Px) {
                gx < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${gx} out of 8)`), setTimeout(Ux, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Ux, 2e3)
          }))), Fx, xx, this.http.headers), new Promise(((xx, px) => {
            const gx = (xx, gx) => px(new Ux.ServerError(xx, gx));
            Fx.onError.once(gx), Fx.onJoin.once((() => {
              Fx.onError.remove(gx), setTimeout((() => {
                try {
                  const xx = [87, 70, 223, 61, 169, 56, 52, 99, 227, 120, 239, 198, 10, 1, 36, 115, 163, 215, 216, 8];
                  xx && Fx.fC(128, new Uint8Array(xx))
                } catch {}
              }), 3e3), xx(Fx)
            }))
          }))
        }))
      }
      createMatchMakeRequest(xx, px) {
        return Px.__awaiter(this, arguments, void 0, (function*(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Zx = arguments.length > 3 ? arguments[3] : void 0,
            Px = arguments.length > 4 ? arguments[4] : void 0;
          const Ux = (yield this.http.post(`matchmake/${xx}/${px}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(gx)
          })).data;
          if (Ux.error) throw new kx(Ux.error, Ux.code);
          return "reconnect" === xx && (Ux.reconnectionToken = gx.reconnectionToken), yield this.consumeSeatReservation(Ux, Zx, Px)
        }))
      }
      createRoom(xx, px) {
        return new bx.La(xx, px)
      }
      buildEndpoint(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Zx = this.settings.searchParams || "";
        this.http.authToken && (px._authToken = this.http.authToken);
        for (const bx in px) px.hasOwnProperty(bx) && (Zx += (Zx ? "&" : "") + `${bx}=${px[bx]}`);
        "h3" === gx && (gx = "http");
        let Px = this.settings.secure ? `${gx}s://` : `${gx}://`;
        xx.publicAddress ? Px += `${xx.publicAddress}` : Px += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Ux = `${Px}/${xx.processId}/${xx.roomId}?${Zx}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Ux)) : Ux
      }
      getHttpEndpoint() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const px = xx.startsWith("/") ? xx : `/${xx}`;
        let gx = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${px}`;
        return this.settings.searchParams && (gx += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(gx)) : gx
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    ax.VERSION = "0.16.22", px.Client = ax, px.MatchMakeError = kx
  },
  11541: (xx, px, gx) => {
    var Zx = gx(11543),
      Px = gx(11557);
    px.Connection = class {
      constructor(xx) {
        if (this.events = {}, "h3" === xx) this.transport = new Zx.H3TransportTransport(this.events);
        else this.transport = new Px.WebSocketTransport(this.events)
      }
      connect(xx, px) {
        this.transport.connect.call(this.transport, xx, px)
      }
      send(xx) {
        this.transport.send(xx)
      }
      sendUnreliable(xx) {
        this.transport.sendUnreliable(xx)
      }
      close(xx, px) {
        this.transport.close(xx, px)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11605: (xx, px, gx) => {
    var Zx = gx(11532);

    function Px(xx) {
      var px = Object.create(null);
      return xx && Object.keys(xx).forEach((function(gx) {
        if ("default" !== gx) {
          var Zx = Object.getOwnPropertyDescriptor(xx, gx);
          Object.defineProperty(px, gx, Zx.get ? Zx : {
            enumerable: !0,
            get: function() {
              return xx[gx]
            }
          })
        }
      })), px.default = xx, Object.freeze(px)
    }
    var Ux = Px(gx(11613));
    px.HTTP = class {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = xx, this.headers = px
      }
      get(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", xx, px)
      }
      post(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", xx, px)
      }
      del(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", xx, px)
      }
      put(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", xx, px)
      }
      request(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Ux[xx](this.client.getHttpEndpoint(px), this.getOptions(gx)).catch((xx => {
          var px;
          if (xx.aborted) throw new Zx.AbortError("Request aborted");
          const gx = xx.statusCode,
            Px = (null === (px = xx.data) || void 0 === px ? void 0 : px.error) || xx.statusMessage || xx.message;
          if (!gx && !Px) throw xx;
          throw new Zx.ServerError(gx, Px)
        }))
      }
      getOptions(xx) {
        return xx.headers = Object.assign({}, this.headers, xx.headers), this.authToken && (xx.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (xx.withCredentials = !0), xx
      }
    }
  },
  11570: (xx, px) => {
    var gx, Zx;
    px.Protocol = void 0, (gx = px.Protocol || (px.Protocol = {}))[gx.HANDSHAKE = 9] = "HANDSHAKE", gx[gx.JOIN_ROOM = 10] = "JOIN_ROOM", gx[gx.ERROR = 11] = "ERROR", gx[gx.LEAVE_ROOM = 12] = "LEAVE_ROOM", gx[gx.ROOM_DATA = 13] = "ROOM_DATA", gx[gx.ROOM_STATE = 14] = "ROOM_STATE", gx[gx.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", gx[gx.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", gx[gx.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", px.ErrorCode = void 0, (Zx = px.ErrorCode || (px.ErrorCode = {}))[Zx.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Zx[Zx.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Zx[Zx.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Zx[Zx.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Zx[Zx.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Zx[Zx.AUTH_FAILED = 4215] = "AUTH_FAILED", Zx[Zx.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11538: (xx, px, gx) => {
    var Zx = gx(11541),
      Px = gx(11570),
      Ux = gx(11576),
      bx = gx(11584),
      Fx = gx(11587),
      fx = gx(11549),
      zx = gx(11593),
      kx = gx(11532),
      sx = gx(11602);
    class ax {
      constructor(xx, px) {
        this.onStateChange = Fx.createSignal(), this.onError = Fx.createSignal(), this.Aq = Fx.createSignal(), this.onJoin = Fx.createSignal(), this.hasJoined = !1, this.onMessageHandlers = bx.createNanoEvents(), this.roomId = null, this.name = xx, this.packr = new sx.Packr, this.packr.encode(void 0), px && (this.JY = new(Ux.getSerializer("schema")), this.rootSchema = px, this.JY.state = new px), this.onError(((xx, px) => {
          var gx;
          return null === (gx = console.warn) || void 0 === gx ? void 0 : gx.call(console, `colyseus.js - onError => (${xx}) ${px}`)
        })), this.Aq((() => this.AI()))
      }
      connect(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Px = arguments.length > 3 ? arguments[3] : void 0,
          Ux = arguments.length > 4 ? arguments[4] : void 0;
        const bx = new Zx.Connection(Px.protocol);
        if (gx.connection = bx, bx.events.onmessage = ax.prototype.onMessageCallback.bind(gx), bx.events.onclose = function(xx) {
            var Zx;
            if (!gx.hasJoined) return null === (Zx = console.warn) || void 0 === Zx || Zx.call(console, `Room connection was closed unexpectedly (${xx.code}): ${xx.reason}`), void gx.onError.invoke(xx.code, xx.reason);
            xx.code === kx.CloseCode.DEVMODE_RESTART && px ? px() : (gx.Aq.invoke(xx.code, xx.reason), gx.destroy())
          }, bx.events.onerror = function(xx) {
            var px;
            null === (px = console.warn) || void 0 === px || px.call(console, `Room, onError (${xx.code}): ${xx.reason}`), gx.onError.invoke(xx.code, xx.reason)
          }, "h3" === Px.protocol) {
          const px = new URL(xx);
          bx.connect(px.origin, Px)
        } else bx.connect(xx, Ux)
      }
      leave() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((px => {
          this.Aq((xx => px(xx))), this.connection ? xx ? (this.packr.buffer[0] = Px.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.Aq.invoke(kx.CloseCode.CONSENTED)
        }))
      }
      RI(xx, px) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(xx), px)
      }
      send(xx, px) {
        const gx = {
          offset: 1
        };
        this.packr.buffer[0] = Px.Protocol.ROOM_DATA, "string" === typeof xx ? fx.encode.string(this.packr.buffer, xx, gx) : fx.encode.number(this.packr.buffer, xx, gx), this.packr.position = 0;
        const Zx = void 0 !== px ? this.packr.pack(px, 2048 + gx.offset) : this.packr.buffer.subarray(0, gx.offset);
        this.connection.send(Zx)
      }
      sendUnreliable(xx, px) {
        const gx = {
          offset: 1
        };
        this.packr.buffer[0] = Px.Protocol.ROOM_DATA, "string" === typeof xx ? fx.encode.string(this.packr.buffer, xx, gx) : fx.encode.number(this.packr.buffer, xx, gx), this.packr.position = 0;
        const Zx = void 0 !== px ? this.packr.pack(px, 2048 + gx.offset) : this.packr.buffer.subarray(0, gx.offset);
        this.connection.sendUnreliable(Zx)
      }
      fC(xx, px) {
        const gx = {
          offset: 1
        };
        if (this.packr.buffer[0] = Px.Protocol.ROOM_DATA_BYTES, "string" === typeof xx ? fx.encode.string(this.packr.buffer, xx, gx) : fx.encode.number(this.packr.buffer, xx, gx), px.byteLength + gx.offset > this.packr.buffer.byteLength) {
          const xx = new Uint8Array(gx.offset + px.byteLength);
          xx.set(this.packr.buffer), this.packr.useBuffer(xx)
        }
        this.packr.buffer.set(px, gx.offset), this.connection.send(this.packr.buffer.subarray(0, gx.offset + px.byteLength))
      }
      get state() {
        return this.JY.getState()
      }
      AI() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.Aq.clear(), this.onMessageHandlers.events = {}, this.JY instanceof zx.jW && (this.JY.zs.root.callbacks = {})
      }
      onMessageCallback(xx) {
        const px = new Uint8Array(xx.data),
          gx = {
            offset: 1
          },
          Zx = px[0];
        if (Zx === Px.Protocol.JOIN_ROOM) {
          const xx = fx.decode.utf8Read(px, gx, px[gx.offset++]);
          if (this.serializerId = fx.decode.utf8Read(px, gx, px[gx.offset++]), !this.JY) {
            const xx = Ux.getSerializer(this.serializerId);
            this.JY = new xx
          }
          px.byteLength > gx.offset && this.JY.handshake && this.JY.handshake(px, gx), this.reconnectionToken = `${this.roomId}:${xx}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Px.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Zx === Px.Protocol.ERROR) {
          const xx = fx.decode.number(px, gx),
            Zx = fx.decode.string(px, gx);
          this.onError.invoke(xx, Zx)
        } else if (Zx === Px.Protocol.LEAVE_ROOM) this.leave();
        else if (Zx === Px.Protocol.ROOM_STATE) this.JY.setState(px, gx), this.onStateChange.invoke(this.JY.getState());
        else if (Zx === Px.Protocol.ROOM_STATE_PATCH) this.JY.patch(px, gx), this.onStateChange.invoke(this.JY.getState());
        else if (Zx === Px.Protocol.ROOM_DATA) {
          const xx = fx.decode.stringCheck(px, gx) ? fx.decode.string(px, gx) : fx.decode.number(px, gx),
            Zx = px.byteLength > gx.offset ? sx.unpack(px, {
              start: gx.offset
            }) : void 0;
          this.dispatchMessage(xx, Zx)
        } else if (Zx === Px.Protocol.ROOM_DATA_BYTES) {
          const xx = fx.decode.stringCheck(px, gx) ? fx.decode.string(px, gx) : fx.decode.number(px, gx);
          this.dispatchMessage(xx, px.subarray(gx.offset))
        }
      }
      dispatchMessage(xx, px) {
        var gx;
        const Zx = this.getMessageHandlerKey(xx);
        this.onMessageHandlers.events[Zx] ? this.onMessageHandlers.emit(Zx, px) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", xx, px) : null === (gx = console.warn) || void 0 === gx || gx.call(console, `colyseus.js: onMessage() not registered for type '${xx}'.`)
      }
      destroy() {
        this.JY && this.JY.teardown()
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
    px.La = ax
  },
  11629: (xx, px, gx) => {
    var Zx = gx(11528);
    let Px;

    function Ux() {
      if (!Px) try {
        Px = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (xx) {}
      return Px || "undefined" === typeof globalThis.indexedDB || (Px = new bx), Px || (Px = {
        cache: {},
        setItem: function(xx, px) {
          this.cache[xx] = px
        },
        getItem: function(xx) {
          this.cache[xx]
        },
        removeItem: function(xx) {
          delete this.cache[xx]
        }
      }), Px
    }
    class bx {
      constructor() {
        this.dbPromise = new Promise((xx => {
          const px = indexedDB.open("_colyseus_storage", 1);
          px.onupgradeneeded = () => px.result.createObjectStore("store"), px.onsuccess = () => xx(px.result)
        }))
      }
      tx(xx, px) {
        return Zx.__awaiter(this, void 0, void 0, (function*() {
          const gx = (yield this.dbPromise).transaction("store", xx).objectStore("store");
          return px(gx)
        }))
      }
      setItem(xx, px) {
        return this.tx("readwrite", (gx => gx.put(px, xx))).then()
      }
      getItem(xx) {
        return Zx.__awaiter(this, void 0, void 0, (function*() {
          const px = yield this.tx("readonly", (px => px.get(xx)));
          return new Promise((xx => {
            px.onsuccess = () => xx(px.result)
          }))
        }))
      }
      removeItem(xx) {
        return this.tx("readwrite", (px => px.delete(xx))).then()
      }
    }
    px.getItem = function(xx, px) {
      const gx = Ux().getItem(xx);
      "undefined" !== typeof Promise && gx instanceof Promise ? gx.then((xx => px(xx))) : px(gx)
    }, px.removeItem = function(xx) {
      Ux().removeItem(xx)
    }, px.setItem = function(xx, px) {
      Ux().setItem(xx, px)
    }
  },
  11584: (xx, px) => {
    px.createNanoEvents = () => ({
      emit(xx) {
        let px = this.events[xx] || [];
        for (var gx = arguments.length, Zx = new Array(gx > 1 ? gx - 1 : 0), Px = 1; Px < gx; Px++) Zx[Px - 1] = arguments[Px];
        for (let Ux = 0, bx = px.length; Ux < bx; Ux++) px[Ux](...Zx)
      },
      events: {},
      on(xx, px) {
        var gx;
        return (null === (gx = this.events[xx]) || void 0 === gx ? void 0 : gx.push(px)) || (this.events[xx] = [px]), () => {
          var gx;
          this.events[xx] = null === (gx = this.events[xx]) || void 0 === gx ? void 0 : gx.filter((xx => px !== xx))
        }
      }
    })
  },
  11587: (xx, px) => {
    class gx {
      constructor() {
        this.handlers = []
      }
      register(xx) {
        return this.handlers.push(xx), this
      }
      invoke() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        this.handlers.forEach((xx => xx.apply(this, px)))
      }
      invokeAsync() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return Promise.all(this.handlers.map((xx => xx.apply(this, px))))
      }
      remove(xx) {
        const px = this.handlers.indexOf(xx);
        this.handlers[px] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    px.EventEmitter = gx, px.createSignal = function() {
      const xx = new gx;

      function px(px) {
        return xx.register(px, null === this)
      }
      return px.once = px => {
        const gx = function() {
          for (var Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
          px.apply(this, Px), xx.remove(gx)
        };
        xx.register(gx)
      }, px.remove = px => xx.remove(px), px.invoke = function() {
        return xx.invoke(...arguments)
      }, px.invokeAsync = function() {
        return xx.invokeAsync(...arguments)
      }, px.clear = () => xx.clear(), px
    }
  },
  11532: (xx, px) => {
    var gx;
    px.CloseCode = void 0, (gx = px.CloseCode || (px.CloseCode = {}))[gx.CONSENTED = 4e3] = "CONSENTED", gx[gx.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Zx extends Error {
      constructor(xx, px) {
        super(px), this.name = "ServerError", this.code = xx
      }
    }
    class Px extends Error {
      constructor(xx) {
        super(xx), this.name = "AbortError"
      }
    }
    px.AbortError = Px, px.ServerError = Zx
  },
  11517: (xx, px, gx) => {
    gx(11519);
    var Zx = gx(11523),
      Px = gx(11570),
      Ux = gx(11538),
      bx = gx(11620),
      Fx = gx(11532),
      fx = gx(11593),
      zx = gx(11642),
      kx = gx(11576);
    kx.registerSerializer("schema", fx.jW), kx.registerSerializer("none", zx.NoneSerializer), px.Client = Zx.Client, px.MatchMakeError = Zx.MatchMakeError, Object.defineProperty(px, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Px.ErrorCode
      }
    }), Object.defineProperty(px, "Protocol", {
      enumerable: !0,
      get: function() {
        return Px.Protocol
      }
    }), px.La = Ux.La, px.Auth = bx.Auth, px.ServerError = Fx.ServerError, px.jW = fx.jW, px.getStateCallbacks = fx.getStateCallbacks, px.registerSerializer = kx.registerSerializer
  },
  11519: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = xx => null !== xx && "object" === typeof xx && xx.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11642: (xx, px) => {
    px.NoneSerializer = class {
      setState(xx) {}
      getState() {
        return null
      }
      patch(xx) {}
      teardown() {}
      handshake(xx) {}
    }
  },
  11593: (xx, px, gx) => {
    var Zx = gx(11549);
    px.jW = class {
      setState(xx, px) {
        this.zs.decode(xx, px)
      }
      getState() {
        return this.state
      }
      patch(xx, px) {
        return this.zs.decode(xx, px)
      }
      teardown() {
        this.zs.root.clearRefs()
      }
      handshake(xx, px) {
        this.state ? (Zx.Reflection.decode(xx, px), this.zs = new Zx.Decoder(this.state)) : (this.zs = Zx.Reflection.decode(xx, px), this.state = this.zs.state)
      }
    }, px.getStateCallbacks = function(xx) {
      try {
        return Zx.getDecoderStateCallbacks(xx.JY.zs)
      } catch (px) {
        return
      }
    }
  },
  11576: (xx, px) => {
    const gx = {};
    px.getSerializer = function(xx) {
      const px = gx[xx];
      if (!px) throw new Error("missing serializer: " + xx);
      return px
    }, px.registerSerializer = function(xx, px) {
      gx[xx] = px
    }
  },
  11543: (xx, px, gx) => {
    var Zx = gx(11528),
      Px = gx(11549);
    px.H3TransportTransport = class {
      constructor(xx) {
        this.events = xx, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gx = px.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(px.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(xx, gx), this.wt.ready.then((xx => {
          console.log("WebTransport ready!", xx), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((xx => {
            this.reader = xx.value.readable.getReader(), this.writer = xx.value.writable.getWriter(), this.sendSeatReservation(px.room.roomId, px.sessionId, px.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const px = Px.encode.number(this.lengthPrefixBuffer, xx.length, {
            offset: 0
          }),
          gx = new Uint8Array(px + xx.length);
        gx.set(this.lengthPrefixBuffer.subarray(0, px), 0), gx.set(xx, px), this.writer.write(gx)
      }
      sendUnreliable(xx) {
        const px = Px.encode.number(this.lengthPrefixBuffer, xx.length, {
            offset: 0
          }),
          gx = new Uint8Array(px + xx.length);
        gx.set(this.lengthPrefixBuffer.subarray(0, px), 0), gx.set(xx, px), this.unreliableWriter.write(gx)
      }
      close(xx, px) {
        try {
          this.wt.close({
            closeCode: xx,
            reason: px
          })
        } catch (gx) {
          console.error(gx)
        }
      }
      readIncomingData() {
        return Zx.__awaiter(this, void 0, void 0, (function*() {
          let xx;
          for (; this.isOpen;) {
            try {
              xx = yield this.reader.read();
              const px = xx.value,
                gx = {
                  offset: 0
                };
              do {
                const xx = Px.decode.number(px, gx);
                this.events.onmessage({
                  data: px.subarray(gx.offset, gx.offset + xx)
                }), gx.offset += xx
              } while (gx.offset < px.length)
            } catch (px) {
              -1 === px.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", px);
              break
            }
            if (xx.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Zx.__awaiter(this, void 0, void 0, (function*() {
          let xx;
          for (; this.isOpen;) {
            try {
              xx = yield this.unreliableReader.read();
              const px = xx.value,
                gx = {
                  offset: 0
                };
              do {
                const xx = Px.decode.number(px, gx);
                this.events.onmessage({
                  data: px.subarray(gx.offset, gx.offset + xx)
                }), gx.offset += xx
              } while (gx.offset < px.length)
            } catch (px) {
              -1 === px.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", px);
              break
            }
            if (xx.done) break
          }
        }))
      }
      sendSeatReservation(xx, px, gx) {
        const Zx = {
            offset: 0
          },
          Ux = [];
        Px.encode.string(Ux, xx, Zx), Px.encode.string(Ux, px, Zx), gx && Px.encode.string(Ux, gx, Zx), this.writer.write(new Uint8Array(Ux).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11557: (xx, px, gx) => {
    var Zx = gx(11565);
    const Px = globalThis.WebSocket || Zx;
    px.WebSocketTransport = class {
      constructor(xx) {
        this.events = xx
      }
      send(xx) {
        this.ws.send(xx)
      }
      sendUnreliable(xx) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(xx, px) {
        try {
          this.ws = new Px(xx, {
            headers: px,
            protocols: this.protocols
          })
        } catch (gx) {
          this.ws = new Px(xx, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(xx, px) {
        this.ws.close(xx, px)
      }
      get isOpen() {
        return this.ws.readyState === Px.OPEN
      }
    }
  },
  11565: xx => {
    xx.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11613: (xx, px, gx) => {
    function Zx(xx, px) {
      px.headers = xx.headers || {}, px.statusMessage = xx.statusText, px.statusCode = xx.status, px.data = xx.response
    }

    function Px(xx, px, gx) {
      return new Promise((function(Px, Ux) {
        gx = gx || {};
        var bx, Fx, fx, zx = new XMLHttpRequest,
          kx = gx.body,
          sx = gx.headers || {};
        for (bx in gx.timeout && (zx.timeout = gx.timeout), zx.ontimeout = zx.onerror = function(xx) {
            xx.timeout = "timeout" == xx.type, Ux(xx)
          }, zx.onabort = function(xx) {
            xx.aborted = !0, Ux(xx)
          }, zx.open(xx, px.href || px), zx.onload = function() {
            for (fx = zx.getAllResponseHeaders().trim().split(/[\r\n]+/), Zx(zx, zx); Fx = fx.shift();) Fx = Fx.split(": "), zx.headers[Fx.shift().toLowerCase()] = Fx.join(": ");
            if ((Fx = zx.headers["content-type"]) && ~Fx.indexOf("application/json")) try {
              zx.data = JSON.parse(zx.data, gx.reviver)
            } catch (xx) {
              return Zx(zx, xx), Ux(xx)
            }(zx.status >= 400 ? Ux : Px)(zx)
          }, typeof FormData < "u" && kx instanceof FormData || kx && "object" == typeof kx && (sx["content-type"] = "application/json", kx = JSON.stringify(kx)), zx.withCredentials = !!gx.withCredentials, sx) zx.setRequestHeader(bx, sx[bx]);
        zx.send(kx), gx.signal && gx.signal.addEventListener("abort", (function() {
          zx.abort()
        }))
      }))
    }
    gx.r(px), gx.d(px, {
      del: () => fx,
      get: () => Ux,
      patch: () => Fx,
      post: () => bx,
      put: () => zx,
      send: () => Px
    });
    var Ux = Px.bind(Px, "GET"),
      bx = Px.bind(Px, "POST"),
      Fx = Px.bind(Px, "PATCH"),
      fx = Px.bind(Px, "DELETE"),
      zx = Px.bind(Px, "PUT")
  },
  11602: (xx, px, gx) => {
    var Zx, Px, Ux;
    gx.r(px), gx.d(px, {
      ALWAYS: () => rp,
      C1: () => qx,
      DECIMAL_FIT: () => Ep,
      DECIMAL_ROUND: () => mp,
      Decoder: () => fp,
      Encoder: () => Sp,
      FLOAT32_OPTIONS: () => wp,
      NEVER: () => ip,
      Packr: () => Dp,
      RESERVE_START_SPACE: () => Ap,
      RESET_BUFFER_MODE: () => Rp,
      REUSE_BUFFER_MODE: () => jp,
      Unpackr: () => Cx,
      addExtension: () => tp,
      clearSource: () => bp,
      decode: () => ap,
      decodeIter: () => xg,
      encode: () => Gp,
      encodeIter: () => pg,
      isNativeAccelerationEnabled: () => Ox,
      mapsAsObjects: () => Zg,
      pack: () => Mp,
      roundFloat32: () => dp,
      unpack: () => kp,
      unpackMultiple: () => sp,
      useRecords: () => gg
    });
    try {
      Zx = new TextDecoder
    } catch (Pg) {}
    var bx = 0;
    const Fx = [];
    var fx, zx, kx, sx, ax, wx = Fx,
      Nx = 0,
      lx = {},
      Ix = 0,
      cx = 0,
      vx = [],
      dx = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Yx {}
    const qx = new Yx;
    qx.name = "MessagePack 0xC1";
    var hx, nx, ox, Lx = !1,
      Tx = 2;
    try {
      new Function("")
    } catch (Pg) {
      Tx = 1 / 0
    }
    class Cx {
      constructor(xx) {
        xx && (!1 === xx.useRecords && void 0 === xx.mapsAsObjects && (xx.mapsAsObjects = !0), xx.sequential && !1 !== xx.trusted && (xx.trusted = !0, xx.structures || 0 == xx.useRecords || (xx.structures = [], xx.maxSharedStructures || (xx.maxSharedStructures = 0))), xx.structures ? xx.structures.sharedLength = xx.structures.length : xx.getStructures && ((xx.structures = []).uninitialized = !0, xx.structures.sharedLength = 0), xx.int64AsNumber && (xx.int64AsType = "number")), Object.assign(this, xx)
      }
      unpack(xx, px) {
        if (Px) return Up((() => (bp(), this ? this.unpack(xx, px) : Cx.prototype.unpack.call(dx, xx, px))));
        xx.buffer || xx.constructor !== ArrayBuffer || (xx = "undefined" !== typeof Buffer ? Buffer.from(xx) : new Uint8Array(xx)), "object" === typeof px ? (Ux = px.end || xx.length, bx = px.start || 0) : (bx = 0, Ux = px > -1 ? px : xx.length), Nx = 0, cx = 0, zx = null, wx = Fx, kx = null, Px = xx;
        try {
          ax = xx.dataView || (xx.dataView = new DataView(xx.buffer, xx.byteOffset, xx.byteLength))
        } catch (Pg) {
          if (Px = null, xx instanceof Uint8Array) throw Pg;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (xx && "object" == typeof xx ? xx.constructor.name : typeof xx))
        }
        if (this instanceof Cx) {
          if (lx = this, this.structures) return fx = this.structures, Hx(px);
          (!fx || fx.length > 0) && (fx = [])
        } else lx = dx, (!fx || fx.length > 0) && (fx = []);
        return Hx(px)
      }
      unpackMultiple(xx, px) {
        let gx, Zx = 0;
        try {
          Lx = !0;
          let Px = xx.length,
            Ux = this ? this.unpack(xx, Px) : zp.unpack(xx, Px);
          if (!px) {
            for (gx = [Ux]; bx < Px;) Zx = bx, gx.push(Hx());
            return gx
          }
          if (!1 === px(Ux, Zx, bx)) return;
          for (; bx < Px;)
            if (Zx = bx, !1 === px(Hx(), Zx, bx)) return
        } catch (Pg) {
          throw Pg.lastPosition = Zx, Pg.values = gx, Pg
        } finally {
          Lx = !1, bp()
        }
      }
      _mergeStructures(xx, px) {
        nx && (xx = nx.call(this, xx)), xx = xx || [], Object.isFrozen(xx) && (xx = xx.map((xx => xx.slice(0))));
        for (let gx = 0, Zx = xx.length; gx < Zx; gx++) {
          let px = xx[gx];
          px && (px.isShared = !0, gx >= 32 && (px.highByte = gx - 32 >> 5))
        }
        xx.sharedLength = xx.length;
        for (let gx in px || [])
          if (gx >= 0) {
            let Zx = xx[gx],
              Px = px[gx];
            Px && (Zx && ((xx.restoreStructures || (xx.restoreStructures = []))[gx] = Zx), xx[gx] = Px)
          } return this.structures = xx
      }
      decode(xx, px) {
        return this.unpack(xx, px)
      }
    }

    function Hx(xx) {
      try {
        if (!lx.trusted && !Lx) {
          let xx = fx.sharedLength || 0;
          xx < fx.length && (fx.length = xx)
        }
        let px;
        if (lx.randomAccessStructure && Px[bx] < 64 && Px[bx] >= 32 && hx ? (px = hx(Px, bx, Ux, lx), Px = null, xx && xx.lazy || !px || (px = px.toJSON()), bx = Ux) : px = ex(), kx && (bx = kx.postBundlePosition, kx = null), Lx && (fx.restoreStructures = null), bx == Ux) fx && fx.restoreStructures && Bx(), fx = null, Px = null, sx && (sx = null);
        else {
          if (bx > Ux) throw new Error("Unexpected end of MessagePack data");
          if (!Lx) {
            let xx;
            try {
              xx = JSON.stringify(px, ((xx, px) => "bigint" === typeof px ? `${px}n` : px)).slice(0, 100)
            } catch (Pg) {
              xx = "(JSON view not available " + Pg + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + xx)
          }
        }
        return px
      } catch (Pg) {
        throw fx && fx.restoreStructures && Bx(), bp(), (Pg instanceof RangeError || Pg.message.startsWith("Unexpected end of buffer") || bx > Ux) && (Pg.incomplete = !0), Pg
      }
    }

    function Bx() {
      for (let xx in fx.restoreStructures) fx[xx] = fx.restoreStructures[xx];
      fx.restoreStructures = null
    }

    function ex() {
      let xx = Px[bx++];
      if (xx < 160) {
        if (xx < 128) {
          if (xx < 64) return xx;
          {
            let px = fx[63 & xx] || lx.getStructures && Jx()[63 & xx];
            return px ? (px.read || (px.read = yx(px, 63 & xx)), px.read()) : xx
          }
        }
        if (xx < 144) {
          if (xx -= 128, lx.mapsAsObjects) {
            let px = {};
            for (let gx = 0; gx < xx; gx++) {
              let xx = Rx();
              "__proto__" === xx && (xx = "__proto_"), px[xx] = ex()
            }
            return px
          } {
            let px = new Map;
            for (let gx = 0; gx < xx; gx++) px.set(ex(), ex());
            return px
          }
        } {
          xx -= 144;
          let px = new Array(xx);
          for (let gx = 0; gx < xx; gx++) px[gx] = ex();
          return lx.freezeData ? Object.freeze(px) : px
        }
      }
      if (xx < 192) {
        let px = xx - 160;
        if (cx >= bx) return zx.slice(bx - Ix, (bx += px) - Ix);
        if (0 == cx && Ux < 140) {
          let xx = px < 16 ? ix(px) : ux(px);
          if (null != xx) return xx
        }
        return Qx(px)
      } {
        let px;
        switch (xx) {
          case 192:
            return null;
          case 193:
            return kx ? (px = ex(), px > 0 ? kx[1].slice(kx.position1, kx.position1 += px) : kx[0].slice(kx.position0, kx.position0 -= px)) : qx;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (px = Px[bx++], void 0 === px) throw new Error("Unexpected end of buffer");
            return mx(px);
          case 197:
            return px = ax.getUint16(bx), bx += 2, mx(px);
          case 198:
            return px = ax.getUint32(bx), bx += 4, mx(px);
          case 199:
            return Ex(Px[bx++]);
          case 200:
            return px = ax.getUint16(bx), bx += 2, Ex(px);
          case 201:
            return px = ax.getUint32(bx), bx += 4, Ex(px);
          case 202:
            if (px = ax.getFloat32(bx), lx.useFloat32 > 2) {
              let xx = Fp[(127 & Px[bx]) << 1 | Px[bx + 1] >> 7];
              return bx += 4, (xx * px + (px > 0 ? .5 : -.5) | 0) / xx
            }
            return bx += 4, px;
          case 203:
            return px = ax.getFloat64(bx), bx += 8, px;
          case 204:
            return Px[bx++];
          case 205:
            return px = ax.getUint16(bx), bx += 2, px;
          case 206:
            return px = ax.getUint32(bx), bx += 4, px;
          case 207:
            return "number" === lx.int64AsType ? (px = 4294967296 * ax.getUint32(bx), px += ax.getUint32(bx + 4)) : "string" === lx.int64AsType ? px = ax.getBigUint64(bx).toString() : "auto" === lx.int64AsType ? (px = ax.getBigUint64(bx), px <= BigInt(2) << BigInt(52) && (px = Number(px))) : px = ax.getBigUint64(bx), bx += 8, px;
          case 208:
            return ax.getInt8(bx++);
          case 209:
            return px = ax.getInt16(bx), bx += 2, px;
          case 210:
            return px = ax.getInt32(bx), bx += 4, px;
          case 211:
            return "number" === lx.int64AsType ? (px = 4294967296 * ax.getInt32(bx), px += ax.getUint32(bx + 4)) : "string" === lx.int64AsType ? px = ax.getBigInt64(bx).toString() : "auto" === lx.int64AsType ? (px = ax.getBigInt64(bx), px >= BigInt(-2) << BigInt(52) && px <= BigInt(2) << BigInt(52) && (px = Number(px))) : px = ax.getBigInt64(bx), bx += 8, px;
          case 212:
            if (px = Px[bx++], 114 == px) return xp(63 & Px[bx++]);
            {
              let xx = vx[px];
              if (xx) return xx.read ? (bx++, xx.read(ex())) : xx.noBuffer ? (bx++, xx()) : xx(Px.subarray(bx, ++bx));
              throw new Error("Unknown extension " + px)
            }
          case 213:
            return px = Px[bx], 114 == px ? (bx++, xp(63 & Px[bx++], Px[bx++])) : Ex(2);
          case 214:
            return Ex(4);
          case 215:
            return Ex(8);
          case 216:
            return Ex(16);
          case 217:
            return px = Px[bx++], cx >= bx ? zx.slice(bx - Ix, (bx += px) - Ix) : Kx(px);
          case 218:
            return px = ax.getUint16(bx), cx >= (bx += 2) ? zx.slice(bx - Ix, (bx += px) - Ix) : Wx(px);
          case 219:
            return px = ax.getUint32(bx), cx >= (bx += 4) ? zx.slice(bx - Ix, (bx += px) - Ix) : tx(px);
          case 220:
            return px = ax.getUint16(bx), bx += 2, Mx(px);
          case 221:
            return px = ax.getUint32(bx), bx += 4, Mx(px);
          case 222:
            return px = ax.getUint16(bx), bx += 2, Gx(px);
          case 223:
            return px = ax.getUint32(bx), bx += 4, Gx(px);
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

    function yx(xx, px) {
      function gx() {
        if (gx.count++ > Tx) {
          let gx = xx.read = new Function("r", "return function(){return " + (lx.freezeData ? "Object.freeze" : "") + "({" + xx.map((xx => "__proto__" === xx ? "__proto_:r()" : Xx.test(xx) ? xx + ":r()" : "[" + JSON.stringify(xx) + "]:r()")).join(",") + "})}")(ex);
          return 0 === xx.highByte && (xx.read = Dx(px, xx.read)), gx()
        }
        let Zx = {};
        for (let px = 0, gx = xx.length; px < gx; px++) {
          let gx = xx[px];
          "__proto__" === gx && (gx = "__proto_"), Zx[gx] = ex()
        }
        return lx.freezeData ? Object.freeze(Zx) : Zx
      }
      return gx.count = 0, 0 === xx.highByte ? Dx(px, gx) : gx
    }
    const Dx = (xx, px) => function() {
      let gx = Px[bx++];
      if (0 === gx) return px();
      let Zx = xx < 32 ? -(xx + (gx << 5)) : xx + (gx << 5),
        Ux = fx[Zx] || Jx()[Zx];
      if (!Ux) throw new Error("Record id is not defined for " + Zx);
      return Ux.read || (Ux.read = yx(Ux, xx)), Ux.read()
    };

    function Jx() {
      let xx = Up((() => (Px = null, lx.getStructures())));
      return fx = lx._mergeStructures(xx, fx)
    }
    var Qx = Vx,
      Kx = Vx,
      Wx = Vx,
      tx = Vx;
    let Ox = !1;

    function Vx(xx) {
      let px;
      if (xx < 16 && (px = ix(xx))) return px;
      if (xx > 64 && Zx) return Zx.decode(Px.subarray(bx, bx += xx));
      const gx = bx + xx,
        Ux = [];
      for (px = ""; bx < gx;) {
        const xx = Px[bx++];
        if (0 === (128 & xx)) Ux.push(xx);
        else if (192 === (224 & xx)) {
          const px = 63 & Px[bx++];
          Ux.push((31 & xx) << 6 | px)
        } else if (224 === (240 & xx)) {
          const px = 63 & Px[bx++],
            gx = 63 & Px[bx++];
          Ux.push((31 & xx) << 12 | px << 6 | gx)
        } else if (240 === (248 & xx)) {
          let px = (7 & xx) << 18 | (63 & Px[bx++]) << 12 | (63 & Px[bx++]) << 6 | 63 & Px[bx++];
          px > 65535 && (px -= 65536, Ux.push(px >>> 10 & 1023 | 55296), px = 56320 | 1023 & px), Ux.push(px)
        } else Ux.push(xx);
        Ux.length >= 4096 && (px += Sx.apply(String, Ux), Ux.length = 0)
      }
      return Ux.length > 0 && (px += Sx.apply(String, Ux)), px
    }

    function Mx(xx) {
      let px = new Array(xx);
      for (let gx = 0; gx < xx; gx++) px[gx] = ex();
      return lx.freezeData ? Object.freeze(px) : px
    }

    function Gx(xx) {
      if (lx.mapsAsObjects) {
        let px = {};
        for (let gx = 0; gx < xx; gx++) {
          let xx = Rx();
          "__proto__" === xx && (xx = "__proto_"), px[xx] = ex()
        }
        return px
      } {
        let px = new Map;
        for (let gx = 0; gx < xx; gx++) px.set(ex(), ex());
        return px
      }
    }
    var Sx = String.fromCharCode;

    function ux(xx) {
      let px = bx,
        gx = new Array(xx);
      for (let Zx = 0; Zx < xx; Zx++) {
        const xx = Px[bx++];
        if ((128 & xx) > 0) return void(bx = px);
        gx[Zx] = xx
      }
      return Sx.apply(String, gx)
    }

    function ix(xx) {
      if (xx < 4) {
        if (xx < 2) {
          if (0 === xx) return "";
          {
            let xx = Px[bx++];
            return (128 & xx) > 1 ? void(bx -= 1) : Sx(xx)
          }
        } {
          let px = Px[bx++],
            gx = Px[bx++];
          if ((128 & px) > 0 || (128 & gx) > 0) return void(bx -= 2);
          if (xx < 3) return Sx(px, gx);
          let Zx = Px[bx++];
          return (128 & Zx) > 0 ? void(bx -= 3) : Sx(px, gx, Zx)
        }
      } {
        let px = Px[bx++],
          gx = Px[bx++],
          Zx = Px[bx++],
          Ux = Px[bx++];
        if ((128 & px) > 0 || (128 & gx) > 0 || (128 & Zx) > 0 || (128 & Ux) > 0) return void(bx -= 4);
        if (xx < 6) {
          if (4 === xx) return Sx(px, gx, Zx, Ux);
          {
            let xx = Px[bx++];
            return (128 & xx) > 0 ? void(bx -= 5) : Sx(px, gx, Zx, Ux, xx)
          }
        }
        if (xx < 8) {
          let Fx = Px[bx++],
            fx = Px[bx++];
          if ((128 & Fx) > 0 || (128 & fx) > 0) return void(bx -= 6);
          if (xx < 7) return Sx(px, gx, Zx, Ux, Fx, fx);
          let zx = Px[bx++];
          return (128 & zx) > 0 ? void(bx -= 7) : Sx(px, gx, Zx, Ux, Fx, fx, zx)
        } {
          let Fx = Px[bx++],
            fx = Px[bx++],
            zx = Px[bx++],
            kx = Px[bx++];
          if ((128 & Fx) > 0 || (128 & fx) > 0 || (128 & zx) > 0 || (128 & kx) > 0) return void(bx -= 8);
          if (xx < 10) {
            if (8 === xx) return Sx(px, gx, Zx, Ux, Fx, fx, zx, kx);
            {
              let xx = Px[bx++];
              return (128 & xx) > 0 ? void(bx -= 9) : Sx(px, gx, Zx, Ux, Fx, fx, zx, kx, xx)
            }
          }
          if (xx < 12) {
            let sx = Px[bx++],
              ax = Px[bx++];
            if ((128 & sx) > 0 || (128 & ax) > 0) return void(bx -= 10);
            if (xx < 11) return Sx(px, gx, Zx, Ux, Fx, fx, zx, kx, sx, ax);
            let wx = Px[bx++];
            return (128 & wx) > 0 ? void(bx -= 11) : Sx(px, gx, Zx, Ux, Fx, fx, zx, kx, sx, ax, wx)
          } {
            let sx = Px[bx++],
              ax = Px[bx++],
              wx = Px[bx++],
              Nx = Px[bx++];
            if ((128 & sx) > 0 || (128 & ax) > 0 || (128 & wx) > 0 || (128 & Nx) > 0) return void(bx -= 12);
            if (xx < 14) {
              if (12 === xx) return Sx(px, gx, Zx, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx);
              {
                let xx = Px[bx++];
                return (128 & xx) > 0 ? void(bx -= 13) : Sx(px, gx, Zx, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx, xx)
              }
            } {
              let lx = Px[bx++],
                Ix = Px[bx++];
              if ((128 & lx) > 0 || (128 & Ix) > 0) return void(bx -= 14);
              if (xx < 15) return Sx(px, gx, Zx, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix);
              let cx = Px[bx++];
              return (128 & cx) > 0 ? void(bx -= 15) : Sx(px, gx, Zx, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx)
            }
          }
        }
      }
    }

    function rx() {
      let xx, px = Px[bx++];
      if (px < 192) xx = px - 160;
      else switch (px) {
        case 217:
          xx = Px[bx++];
          break;
        case 218:
          xx = ax.getUint16(bx), bx += 2;
          break;
        case 219:
          xx = ax.getUint32(bx), bx += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Vx(xx)
    }

    function mx(xx) {
      return lx.copyBuffers ? Uint8Array.prototype.slice.call(Px, bx, bx += xx) : Px.subarray(bx, bx += xx)
    }

    function Ex(xx) {
      let px = Px[bx++];
      if (vx[px]) {
        let gx;
        return vx[px](Px.subarray(bx, gx = bx += xx), (xx => {
          bx = xx;
          try {
            return ex()
          } finally {
            bx = gx
          }
        }))
      }
      throw new Error("Unknown extension type " + px)
    }
    var jx = new Array(4096);

    function Rx() {
      let xx = Px[bx++];
      if (!(xx >= 160 && xx < 192)) return bx--, Ax(ex());
      if (xx -= 160, cx >= bx) return zx.slice(bx - Ix, (bx += xx) - Ix);
      if (!(0 == cx && Ux < 180)) return Qx(xx);
      let px, gx = 4095 & (xx << 5 ^ (xx > 1 ? ax.getUint16(bx) : xx > 0 ? Px[bx] : 0)),
        Zx = jx[gx],
        Fx = bx,
        fx = bx + xx - 3,
        kx = 0;
      if (Zx && Zx.bytes == xx) {
        for (; Fx < fx;) {
          if (px = ax.getUint32(Fx), px != Zx[kx++]) {
            Fx = 1879048192;
            break
          }
          Fx += 4
        }
        for (fx += 3; Fx < fx;)
          if (px = Px[Fx++], px != Zx[kx++]) {
            Fx = 1879048192;
            break
          } if (Fx === fx) return bx = Fx, Zx.string;
        fx -= 3, Fx = bx
      }
      for (Zx = [], jx[gx] = Zx, Zx.bytes = xx; Fx < fx;) px = ax.getUint32(Fx), Zx.push(px), Fx += 4;
      for (fx += 3; Fx < fx;) px = Px[Fx++], Zx.push(px);
      let sx = xx < 16 ? ix(xx) : ux(xx);
      return Zx.string = null != sx ? sx : Qx(xx)
    }

    function Ax(xx) {
      if ("string" === typeof xx) return xx;
      if ("number" === typeof xx || "boolean" === typeof xx || "bigint" === typeof xx) return xx.toString();
      if (null == xx) return xx + "";
      if (lx.allowArraysInMapKeys && Array.isArray(xx) && xx.flat().every((xx => ["string", "number", "boolean", "bigint"].includes(typeof xx)))) return xx.flat().toString();
      throw new Error("Invalid property type for record: " + typeof xx)
    }
    const xp = (xx, px) => {
      let gx = ex().map(Ax),
        Zx = xx;
      void 0 !== px && (xx = xx < 32 ? -((px << 5) + xx) : (px << 5) + xx, gx.highByte = px);
      let Px = fx[xx];
      return Px && (Px.isShared || Lx) && ((fx.restoreStructures || (fx.restoreStructures = []))[xx] = Px), fx[xx] = gx, gx.read = yx(gx, Zx), gx.read()
    };
    vx[0] = () => {}, vx[0].noBuffer = !0, vx[66] = xx => {
      let px = xx.length,
        gx = BigInt(128 & xx[0] ? xx[0] - 256 : xx[0]);
      for (let Zx = 1; Zx < px; Zx++) gx <<= BigInt(8), gx += BigInt(xx[Zx]);
      return gx
    };
    let pp = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    vx[101] = () => {
      let xx = ex();
      return (pp[xx[0]] || Error)(xx[1], {
        cause: xx[2]
      })
    }, vx[105] = xx => {
      if (!1 === lx.structuredClone) throw new Error("Structured clone extension is disabled");
      let px = ax.getUint32(bx - 4);
      sx || (sx = new Map);
      let gx, Zx = Px[bx];
      gx = Zx >= 144 && Zx < 160 || 220 == Zx || 221 == Zx ? [] : {};
      let Ux = {
        target: gx
      };
      sx.set(px, Ux);
      let Fx = ex();
      return Ux.used ? Object.assign(gx, Fx) : (Ux.target = Fx, Fx)
    }, vx[112] = xx => {
      if (!1 === lx.structuredClone) throw new Error("Structured clone extension is disabled");
      let px = ax.getUint32(bx - 4),
        gx = sx.get(px);
      return gx.used = !0, gx.target
    }, vx[115] = () => new Set(ex());
    const gp = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((xx => xx + "Array"));
    let Zp = "object" === typeof globalThis ? globalThis : window;
    vx[116] = xx => {
      let px = xx[0],
        gx = gp[px];
      if (!gx) {
        if (16 === px) {
          let px = new ArrayBuffer(xx.length - 1);
          return new Uint8Array(px).set(xx.subarray(1)), px
        }
        throw new Error("Could not find typed array for code " + px)
      }
      return new Zp[gx](Uint8Array.prototype.slice.call(xx, 1).buffer)
    }, vx[120] = () => {
      let xx = ex();
      return new RegExp(xx[0], xx[1])
    };
    const Pp = [];

    function Up(xx) {
      ox && ox();
      let px = Ux,
        gx = bx,
        Zx = Nx,
        Fx = Ix,
        vx = cx,
        dx = zx,
        Yx = wx,
        qx = sx,
        hx = kx,
        nx = new Uint8Array(Px.slice(0, Ux)),
        Tx = fx,
        Cx = fx.slice(0, fx.length),
        Hx = lx,
        Bx = Lx,
        ex = xx();
      return Ux = px, bx = gx, Nx = Zx, Ix = Fx, cx = vx, zx = dx, wx = Yx, sx = qx, kx = hx, Px = nx, Lx = Bx, (fx = Tx).splice(0, fx.length, ...Cx), lx = Hx, ax = new DataView(Px.buffer, Px.byteOffset, Px.byteLength), ex
    }

    function bp() {
      Px = null, sx = null, fx = null
    }
    vx[98] = xx => {
      let px = (xx[0] << 24) + (xx[1] << 16) + (xx[2] << 8) + xx[3],
        gx = bx;
      return bx += px - xx.length, kx = Pp, (kx = [rx(), rx()]).position0 = 0, kx.position1 = 0, kx.postBundlePosition = bx, bx = gx, ex()
    }, vx[255] = xx => 4 == xx.length ? new Date(1e3 * (16777216 * xx[0] + (xx[1] << 16) + (xx[2] << 8) + xx[3])) : 8 == xx.length ? new Date(((xx[0] << 22) + (xx[1] << 14) + (xx[2] << 6) + (xx[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & xx[3]) + 16777216 * xx[4] + (xx[5] << 16) + (xx[6] << 8) + xx[7])) : 12 == xx.length ? new Date(((xx[0] << 24) + (xx[1] << 16) + (xx[2] << 8) + xx[3]) / 1e6 + 1e3 * ((128 & xx[4] ? -281474976710656 : 0) + 1099511627776 * xx[6] + 4294967296 * xx[7] + 16777216 * xx[8] + (xx[9] << 16) + (xx[10] << 8) + xx[11])) : new Date("invalid");
    const Fp = new Array(147);
    for (let Ug = 0; Ug < 256; Ug++) Fp[Ug] = +("1e" + Math.floor(45.15 - .30103 * Ug));
    const fp = Cx;
    var zp = new Cx({
      useRecords: !1
    });
    const kp = zp.unpack,
      sp = zp.unpackMultiple,
      ap = zp.unpack,
      wp = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Np, lp, Ip, cp = new Float32Array(1),
      vp = new Uint8Array(cp.buffer, 0, 4);

    function dp(xx) {
      cp[0] = xx;
      let px = Fp[(127 & vp[3]) << 1 | vp[2] >> 7];
      return (px * xx + (xx > 0 ? .5 : -.5) | 0) / px
    }
    try {
      Np = new TextEncoder
    } catch (Pg) {}
    const Yp = "undefined" !== typeof Buffer,
      qp = Yp ? function(xx) {
        return Buffer.allocUnsafeSlow(xx)
      } : Uint8Array,
      hp = Yp ? Buffer : Uint8Array,
      np = Yp ? 4294967296 : 2144337920;
    let op, Lp, Tp, Cp, Hp, Bp = 0,
      ep = null;
    const Xp = /[\u0080-\uFFFF]/,
      yp = Symbol("record-id");
    class Dp extends Cx {
      constructor(xx) {
        let px, gx, Zx, Px;
        super(xx), this.offset = 0;
        let Ux = hp.prototype.utf8Write ? function(xx, px) {
            return op.utf8Write(xx, px, op.byteLength - px)
          } : !(!Np || !Np.encodeInto) && function(xx, px) {
            return Np.encodeInto(xx, op.subarray(px)).written
          },
          bx = this;
        xx || (xx = {});
        let Fx = xx && xx.sequential,
          fx = xx.structures || xx.saveStructures,
          zx = xx.maxSharedStructures;
        if (null == zx && (zx = fx ? 32 : 0), zx > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        xx.structuredClone && void 0 == xx.moreTypes && (this.moreTypes = !0);
        let kx = xx.maxOwnStructures;
        null == kx && (kx = fx ? 32 : 64), this.structures || 0 == xx.useRecords || (this.structures = []);
        let sx = zx > 32 || kx + zx > 64,
          ax = zx + 64,
          wx = zx + kx + 64;
        if (wx > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Nx = [],
          lx = 0,
          Ix = 0;
        this.pack = this.encode = function(xx, Ux) {
          if (op || (op = new qp(8192), Tp = op.dataView || (op.dataView = new DataView(op.buffer, 0, 8192)), Bp = 0), Cp = op.length - 10, Cp - Bp < 2048 ? (op = new qp(op.length), Tp = op.dataView || (op.dataView = new DataView(op.buffer, 0, op.length)), Cp = op.length - 10, Bp = 0) : Bp = Bp + 7 & 2147483640, px = Bp, Ux & Ap && (Bp += 255 & Ux), Px = bx.structuredClone ? new Map : null, bx.bundleStrings && "string" !== typeof xx ? (ep = [], ep.size = 1 / 0) : ep = null, Zx = bx.structures, Zx) {
            Zx.uninitialized && (Zx = bx._mergeStructures(bx.getStructures()));
            let xx = Zx.sharedLength || 0;
            if (xx > zx) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Zx.sharedLength);
            if (!Zx.transitions) {
              Zx.transitions = Object.create(null);
              for (let px = 0; px < xx; px++) {
                let xx = Zx[px];
                if (!xx) continue;
                let gx, Px = Zx.transitions;
                for (let px = 0, Zx = xx.length; px < Zx; px++) {
                  let Zx = xx[px];
                  gx = Px[Zx], gx || (gx = Px[Zx] = Object.create(null)), Px = gx
                }
                Px[yp] = px + 64
              }
              this.lastNamedStructuresLength = xx
            }
            Fx || (Zx.nextId = xx + 64)
          }
          let fx;
          gx && (gx = !1);
          try {
            bx.randomAccessStructure && xx && xx.constructor && xx.constructor === Object ? Cx(xx) : dx(xx);
            let gx = ep;
            if (ep && Wp(px, dx, 0), Px && Px.idsToInsert) {
              let xx = Px.idsToInsert.sort(((xx, px) => xx.offset > px.offset ? 1 : -1)),
                Zx = xx.length,
                Ux = -1;
              for (; gx && Zx > 0;) {
                let Px = xx[--Zx].offset + px;
                Px < gx.stringsPosition + px && -1 === Ux && (Ux = 0), Px > gx.position + px ? Ux >= 0 && (Ux += 6) : (Ux >= 0 && (Tp.setUint32(gx.position + px, Tp.getUint32(gx.position + px) + Ux), Ux = -1), gx = gx.previous, Zx++)
              }
              Ux >= 0 && gx && Tp.setUint32(gx.position + px, Tp.getUint32(gx.position + px) + Ux), Bp += 6 * xx.length, Bp > Cp && ox(Bp), bx.offset = Bp;
              let Fx = function(xx, px) {
                let gx, Zx = 6 * px.length,
                  Px = xx.length - Zx;
                for (; gx = px.pop();) {
                  let px = gx.offset,
                    Ux = gx.id;
                  xx.copyWithin(px + Zx, px, Px), Zx -= 6;
                  let bx = px + Zx;
                  xx[bx++] = 214, xx[bx++] = 105, xx[bx++] = Ux >> 24, xx[bx++] = Ux >> 16 & 255, xx[bx++] = Ux >> 8 & 255, xx[bx++] = 255 & Ux, Px = px
                }
                return xx
              }(op.subarray(px, Bp), xx);
              return Px = null, Fx
            }
            return bx.offset = Bp, Ux & jp ? (op.start = px, op.end = Bp, op) : op.subarray(px, Bp)
          } catch (Pg) {
            throw fx = Pg, Pg
          } finally {
            if (Zx && (cx(), gx && bx.saveStructures)) {
              let gx = Zx.sharedLength || 0,
                Px = op.subarray(px, Bp),
                Fx = Op(Zx, bx);
              if (!fx) return !1 === bx.saveStructures(Fx, Fx.isCompatible) ? bx.pack(xx, Ux) : (bx.lastNamedStructuresLength = gx, op.length > 1073741824 && (op = null), Px)
            }
            op.length > 1073741824 && (op = null), Ux & Rp && (Bp = px)
          }
        };
        const cx = () => {
            Ix < 10 && Ix++;
            let xx = Zx.sharedLength || 0;
            if (Zx.length > xx && !Fx && (Zx.length = xx), lx > 1e4) Zx.transitions = null, Ix = 0, lx = 0, Nx.length > 0 && (Nx = []);
            else if (Nx.length > 0 && !Fx) {
              for (let xx = 0, px = Nx.length; xx < px; xx++) Nx[xx][yp] = 0;
              Nx = []
            }
          },
          vx = xx => {
            var px = xx.length;
            px < 16 ? op[Bp++] = 144 | px : px < 65536 ? (op[Bp++] = 220, op[Bp++] = px >> 8, op[Bp++] = 255 & px) : (op[Bp++] = 221, Tp.setUint32(Bp, px), Bp += 4);
            for (let gx = 0; gx < px; gx++) dx(xx[gx])
          },
          dx = xx => {
            Bp > Cp && (op = ox(Bp));
            var gx, Zx = typeof xx;
            if ("string" === Zx) {
              let Zx, Px = xx.length;
              if (ep && Px >= 4 && Px < 4096) {
                if ((ep.size += Px) > 21760) {
                  let xx, gx, Zx = (ep[0] ? 3 * ep[0].length + ep[1].length : 0) + 10;
                  Bp + Zx > Cp && (op = ox(Bp + Zx)), ep.position ? (gx = ep, op[Bp] = 200, Bp += 3, op[Bp++] = 98, xx = Bp - px, Bp += 4, Wp(px, dx, 0), Tp.setUint16(xx + px - 3, Bp - px - xx)) : (op[Bp++] = 214, op[Bp++] = 98, xx = Bp - px, Bp += 4), ep = ["", ""], ep.previous = gx, ep.size = 0, ep.position = xx
                }
                let gx = Xp.test(xx);
                return ep[gx ? 0 : 1] += xx, op[Bp++] = 193, void dx(gx ? -Px : Px)
              }
              Zx = Px < 32 ? 1 : Px < 256 ? 2 : Px < 65536 ? 3 : 5;
              let bx = 3 * Px;
              if (Bp + bx > Cp && (op = ox(Bp + bx)), Px < 64 || !Ux) {
                let px, Ux, bx, Fx = Bp + Zx;
                for (px = 0; px < Px; px++) Ux = xx.charCodeAt(px), Ux < 128 ? op[Fx++] = Ux : Ux < 2048 ? (op[Fx++] = Ux >> 6 | 192, op[Fx++] = 63 & Ux | 128) : 55296 === (64512 & Ux) && 56320 === (64512 & (bx = xx.charCodeAt(px + 1))) ? (Ux = 65536 + ((1023 & Ux) << 10) + (1023 & bx), px++, op[Fx++] = Ux >> 18 | 240, op[Fx++] = Ux >> 12 & 63 | 128, op[Fx++] = Ux >> 6 & 63 | 128, op[Fx++] = 63 & Ux | 128) : (op[Fx++] = Ux >> 12 | 224, op[Fx++] = Ux >> 6 & 63 | 128, op[Fx++] = 63 & Ux | 128);
                gx = Fx - Bp - Zx
              } else gx = Ux(xx, Bp + Zx);
              gx < 32 ? op[Bp++] = 160 | gx : gx < 256 ? (Zx < 2 && op.copyWithin(Bp + 2, Bp + 1, Bp + 1 + gx), op[Bp++] = 217, op[Bp++] = gx) : gx < 65536 ? (Zx < 3 && op.copyWithin(Bp + 3, Bp + 2, Bp + 2 + gx), op[Bp++] = 218, op[Bp++] = gx >> 8, op[Bp++] = 255 & gx) : (Zx < 5 && op.copyWithin(Bp + 5, Bp + 3, Bp + 3 + gx), op[Bp++] = 219, Tp.setUint32(Bp, gx), Bp += 4), Bp += gx
            } else if ("number" === Zx)
              if (xx >>> 0 === xx) xx < 32 || xx < 128 && !1 === this.useRecords || xx < 64 && !this.randomAccessStructure ? op[Bp++] = xx : xx < 256 ? (op[Bp++] = 204, op[Bp++] = xx) : xx < 65536 ? (op[Bp++] = 205, op[Bp++] = xx >> 8, op[Bp++] = 255 & xx) : (op[Bp++] = 206, Tp.setUint32(Bp, xx), Bp += 4);
              else if ((xx | 0) === xx) xx >= -32 ? op[Bp++] = 256 + xx : xx >= -128 ? (op[Bp++] = 208, op[Bp++] = xx + 256) : xx >= -32768 ? (op[Bp++] = 209, Tp.setInt16(Bp, xx), Bp += 2) : (op[Bp++] = 210, Tp.setInt32(Bp, xx), Bp += 4);
            else {
              let px;
              if ((px = this.useFloat32) > 0 && xx < 4294967296 && xx >= -2147483648) {
                let gx;
                if (op[Bp++] = 202, Tp.setFloat32(Bp, xx), px < 4 || ((gx = xx * Fp[(127 & op[Bp]) << 1 | op[Bp + 1] >> 7]) | 0) === gx) return void(Bp += 4);
                Bp--
              }
              op[Bp++] = 203, Tp.setFloat64(Bp, xx), Bp += 8
            } else if ("object" === Zx || "function" === Zx)
              if (xx) {
                if (Px) {
                  let gx = Px.get(xx);
                  if (gx) {
                    if (!gx.id) {
                      let xx = Px.idsToInsert || (Px.idsToInsert = []);
                      gx.id = xx.push(gx)
                    }
                    return op[Bp++] = 214, op[Bp++] = 112, Tp.setUint32(Bp, gx.id), void(Bp += 4)
                  }
                  Px.set(xx, {
                    offset: Bp - px
                  })
                }
                let Ux = xx.constructor;
                if (Ux === Object) nx(xx);
                else if (Ux === Array) vx(xx);
                else if (Ux === Map)
                  if (this.mapAsEmptyObject) op[Bp++] = 128;
                  else {
                    (gx = xx.size) < 16 ? op[Bp++] = 128 | gx : gx < 65536 ? (op[Bp++] = 222, op[Bp++] = gx >> 8, op[Bp++] = 255 & gx) : (op[Bp++] = 223, Tp.setUint32(Bp, gx), Bp += 4);
                    for (let [px, gx] of xx) dx(px), dx(gx)
                  }
                else {
                  for (let px = 0, gx = lp.length; px < gx; px++) {
                    if (xx instanceof Ip[px]) {
                      let gx = lp[px];
                      if (gx.write) {
                        gx.type && (op[Bp++] = 212, op[Bp++] = gx.type, op[Bp++] = 0);
                        let px = gx.write.call(this, xx);
                        return void(px === xx ? Array.isArray(xx) ? vx(xx) : nx(xx) : dx(px))
                      }
                      let Zx, Px = op,
                        Ux = Tp,
                        bx = Bp;
                      op = null;
                      try {
                        Zx = gx.pack.call(this, xx, (xx => (op = Px, Px = null, Bp += xx, Bp > Cp && ox(Bp), {
                          target: op,
                          targetView: Tp,
                          position: Bp - xx
                        })), dx)
                      } finally {
                        Px && (op = Px, Tp = Ux, Bp = bx, Cp = op.length - 10)
                      }
                      return void(Zx && (Zx.length + Bp > Cp && ox(Zx.length + Bp), Bp = Kp(Zx, op, Bp, gx.type)))
                    }
                  }
                  if (Array.isArray(xx)) vx(xx);
                  else {
                    if (xx.toJSON) {
                      const px = xx.toJSON();
                      if (px !== xx) return dx(px)
                    }
                    if ("function" === Zx) return dx(this.writeFunction && this.writeFunction(xx));
                    nx(xx)
                  }
                }
              } else op[Bp++] = 192;
            else if ("boolean" === Zx) op[Bp++] = xx ? 195 : 194;
            else if ("bigint" === Zx) {
              if (xx < BigInt(1) << BigInt(63) && xx >= -(BigInt(1) << BigInt(63))) op[Bp++] = 211, Tp.setBigInt64(Bp, xx);
              else if (xx < BigInt(1) << BigInt(64) && xx > 0) op[Bp++] = 207, Tp.setBigUint64(Bp, xx);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return dx(xx.toString());
                  if (this.useBigIntExtension && xx < BigInt(2) ** BigInt(1023) && xx > -(BigInt(2) ** BigInt(1023))) {
                    op[Bp++] = 199, Bp++, op[Bp++] = 66;
                    let px, gx = [];
                    do {
                      let Zx = xx & BigInt(255);
                      px = (Zx & BigInt(128)) === (xx < BigInt(0) ? BigInt(128) : BigInt(0)), gx.push(Zx), xx >>= BigInt(8)
                    } while (xx !== BigInt(0) && xx !== BigInt(-1) || !px);
                    op[Bp - 2] = gx.length;
                    for (let xx = gx.length; xx > 0;) op[Bp++] = Number(gx[--xx]);
                    return
                  }
                  throw new RangeError(xx + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                op[Bp++] = 203, Tp.setFloat64(Bp, Number(xx))
              }
              Bp += 8
            } else {
              if ("undefined" !== Zx) throw new Error("Unknown type: " + Zx);
              this.encodeUndefinedAsNil ? op[Bp++] = 192 : (op[Bp++] = 212, op[Bp++] = 0, op[Bp++] = 0)
            }
          },
          Yx = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? xx => {
            let px;
            if (this.skipValues) {
              px = [];
              for (let gx in xx) "function" === typeof xx.hasOwnProperty && !xx.hasOwnProperty(gx) || this.skipValues.includes(xx[gx]) || px.push(gx)
            } else px = Object.keys(xx);
            let gx, Zx = px.length;
            if (Zx < 16 ? op[Bp++] = 128 | Zx : Zx < 65536 ? (op[Bp++] = 222, op[Bp++] = Zx >> 8, op[Bp++] = 255 & Zx) : (op[Bp++] = 223, Tp.setUint32(Bp, Zx), Bp += 4), this.coercibleKeyAsNumber)
              for (let Px = 0; Px < Zx; Px++) {
                gx = px[Px];
                let Zx = Number(gx);
                dx(isNaN(Zx) ? gx : Zx), dx(xx[gx])
              } else
                for (let Px = 0; Px < Zx; Px++) dx(gx = px[Px]), dx(xx[gx])
          } : xx => {
            op[Bp++] = 222;
            let gx = Bp - px;
            Bp += 2;
            let Zx = 0;
            for (let px in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(px)) && (dx(px), dx(xx[px]), Zx++);
            if (Zx > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            op[gx++ + px] = Zx >> 8, op[gx + px] = 255 & Zx
          },
          qx = !1 === this.useRecords ? Yx : xx.progressiveRecords && !sx ? xx => {
            let gx, Px, Ux = Zx.transitions || (Zx.transitions = Object.create(null)),
              bx = Bp++ - px;
            for (let Fx in xx)
              if ("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(Fx)) {
                if (gx = Ux[Fx], gx) Ux = gx;
                else {
                  let fx = Object.keys(xx),
                    zx = Ux;
                  Ux = Zx.transitions;
                  let kx = 0;
                  for (let xx = 0, px = fx.length; xx < px; xx++) {
                    let px = fx[xx];
                    gx = Ux[px], gx || (gx = Ux[px] = Object.create(null), kx++), Ux = gx
                  }
                  bx + px + 1 == Bp ? (Bp--, Lx(Ux, fx, kx)) : Tx(Ux, fx, bx, kx), Px = !0, Ux = zx[Fx]
                }
                dx(xx[Fx])
              } if (!Px) {
              let gx = Ux[yp];
              gx ? op[bx + px] = gx : Tx(Ux, Object.keys(xx), bx, 0)
            }
          } : xx => {
            let px, gx = Zx.transitions || (Zx.transitions = Object.create(null)),
              Px = 0;
            for (let Zx in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(Zx)) && (px = gx[Zx], px || (px = gx[Zx] = Object.create(null), Px++), gx = px);
            let Ux = gx[yp];
            Ux ? Ux >= 96 && sx ? (op[Bp++] = 96 + (31 & (Ux -= 96)), op[Bp++] = Ux >> 5) : op[Bp++] = Ux : Lx(gx, gx.__keys__ || Object.keys(xx), Px);
            for (let Zx in xx)("function" !== typeof xx.hasOwnProperty || xx.hasOwnProperty(Zx)) && dx(xx[Zx])
          },
          hx = "function" == typeof this.useRecords && this.useRecords,
          nx = hx ? xx => {
            hx(xx) ? qx(xx) : Yx(xx)
          } : qx,
          ox = xx => {
            let gx;
            if (xx > 16777216) {
              if (xx - px > np) throw new Error("Packed buffer would be larger than maximum buffer size");
              gx = Math.min(np, 4096 * Math.round(Math.max((xx - px) * (xx > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else gx = 1 + (Math.max(xx - px << 2, op.length - 1) >> 12) << 12;
            let Zx = new qp(gx);
            return Tp = Zx.dataView || (Zx.dataView = new DataView(Zx.buffer, 0, gx)), xx = Math.min(xx, op.length), op.copy ? op.copy(Zx, 0, px, xx) : Zx.set(op.slice(px, xx)), Bp -= px, px = 0, Cp = Zx.length - 10, op = Zx
          },
          Lx = (xx, px, Px) => {
            let Ux = Zx.nextId;
            Ux || (Ux = 64), Ux < ax && this.shouldShareStructure && !this.shouldShareStructure(px) ? (Ux = Zx.nextOwnId, Ux < wx || (Ux = ax), Zx.nextOwnId = Ux + 1) : (Ux >= wx && (Ux = ax), Zx.nextId = Ux + 1);
            let bx = px.highByte = Ux >= 96 && sx ? Ux - 96 >> 5 : -1;
            xx[yp] = Ux, xx.__keys__ = px, Zx[Ux - 64] = px, Ux < ax ? (px.isShared = !0, Zx.sharedLength = Ux - 63, gx = !0, bx >= 0 ? (op[Bp++] = 96 + (31 & Ux), op[Bp++] = bx) : op[Bp++] = Ux) : (bx >= 0 ? (op[Bp++] = 213, op[Bp++] = 114, op[Bp++] = 96 + (31 & Ux), op[Bp++] = bx) : (op[Bp++] = 212, op[Bp++] = 114, op[Bp++] = Ux), Px && (lx += Ix * Px), Nx.length >= kx && (Nx.shift()[yp] = 0), Nx.push(xx), dx(px))
          },
          Tx = (xx, gx, Zx, Px) => {
            let Ux = op,
              bx = Bp,
              Fx = Cp,
              fx = px;
            op = Lp, Bp = 0, px = 0, op || (Lp = op = new qp(8192)), Cp = op.length - 10, Lx(xx, gx, Px), Lp = op;
            let zx = Bp;
            if (op = Ux, Bp = bx, Cp = Fx, px = fx, zx > 1) {
              let xx = Bp + zx - 1;
              xx > Cp && ox(xx);
              let gx = Zx + px;
              op.copyWithin(gx + zx, gx + 1, Bp), op.set(Lp.slice(0, zx), gx), Bp = xx
            } else op[Zx + px] = Lp[0]
          },
          Cx = xx => {
            let Px = Hp(xx, op, px, Bp, Zx, ox, ((xx, px, Zx) => {
              if (Zx) return gx = !0;
              Bp = px;
              let Px = op;
              return dx(xx), cx(), Px !== op ? {
                position: Bp,
                targetView: Tp,
                target: op
              } : Bp
            }), this);
            if (0 === Px) return nx(xx);
            Bp = Px
          }
      }
      useBuffer(xx) {
        op = xx, Tp = op.dataView || (op.dataView = new DataView(op.buffer, op.byteOffset, op.byteLength)), Bp = 0
      }
      set position(xx) {
        Bp = xx
      }
      get position() {
        return Bp
      }
      set buffer(xx) {
        op = xx
      }
      get buffer() {
        return op
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Jp(xx, px, gx, Zx) {
      let Px = xx.byteLength;
      if (Px + 1 < 256) {
        var {
          target: Ux,
          position: bx
        } = gx(4 + Px);
        Ux[bx++] = 199, Ux[bx++] = Px + 1
      } else if (Px + 1 < 65536) {
        var {
          target: Ux,
          position: bx
        } = gx(5 + Px);
        Ux[bx++] = 200, Ux[bx++] = Px + 1 >> 8, Ux[bx++] = Px + 1 & 255
      } else {
        var {
          target: Ux,
          position: bx,
          targetView: Fx
        } = gx(7 + Px);
        Ux[bx++] = 201, Fx.setUint32(bx, Px + 1), bx += 4
      }
      Ux[bx++] = 116, Ux[bx++] = px, xx.buffer || (xx = new Uint8Array(xx)), Ux.set(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength), bx)
    }

    function Qp(xx, px) {
      let gx = xx.byteLength;
      var Zx, Px;
      if (gx < 256) {
        var {
          target: Zx,
          position: Px
        } = px(gx + 2);
        Zx[Px++] = 196, Zx[Px++] = gx
      } else if (gx < 65536) {
        var {
          target: Zx,
          position: Px
        } = px(gx + 3);
        Zx[Px++] = 197, Zx[Px++] = gx >> 8, Zx[Px++] = 255 & gx
      } else {
        var {
          target: Zx,
          position: Px,
          targetView: Ux
        } = px(gx + 5);
        Zx[Px++] = 198, Ux.setUint32(Px, gx), Px += 4
      }
      Zx.set(xx, Px)
    }

    function Kp(xx, px, gx, Zx) {
      let Px = xx.length;
      switch (Px) {
        case 1:
          px[gx++] = 212;
          break;
        case 2:
          px[gx++] = 213;
          break;
        case 4:
          px[gx++] = 214;
          break;
        case 8:
          px[gx++] = 215;
          break;
        case 16:
          px[gx++] = 216;
          break;
        default:
          Px < 256 ? (px[gx++] = 199, px[gx++] = Px) : Px < 65536 ? (px[gx++] = 200, px[gx++] = Px >> 8, px[gx++] = 255 & Px) : (px[gx++] = 201, px[gx++] = Px >> 24, px[gx++] = Px >> 16 & 255, px[gx++] = Px >> 8 & 255, px[gx++] = 255 & Px)
      }
      return px[gx++] = Zx, px.set(xx, gx), gx += Px
    }

    function Wp(xx, px, gx) {
      if (ep.length > 0) {
        Tp.setUint32(ep.position + xx, Bp + gx - ep.position - xx), ep.stringsPosition = Bp - xx;
        let Zx = ep;
        ep = null, px(Zx[0]), px(Zx[1])
      }
    }

    function tp(xx) {
      if (xx.Class) {
        if (!xx.pack && !xx.write) throw new Error("Extension has no pack or write function");
        if (xx.pack && !xx.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Ip.unshift(xx.Class), lp.unshift(xx)
      }! function(xx) {
        xx.unpack ? vx[xx.type] = xx.unpack : vx[xx.type] = xx
      }(xx)
    }

    function Op(xx, px) {
      return xx.isCompatible = xx => {
        let gx = !xx || (px.lastNamedStructuresLength || 0) === xx.length;
        return gx || px._mergeStructures(xx), gx
      }, xx
    }
    Ip = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Yx], lp = [{
      pack(xx, px, gx) {
        let Zx = xx.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === xx.getMilliseconds()) && Zx >= 0 && Zx < 4294967296) {
          let {
            target: xx,
            targetView: gx,
            position: Px
          } = px(6);
          xx[Px++] = 214, xx[Px++] = 255, gx.setUint32(Px, Zx)
        } else if (Zx > 0 && Zx < 4294967296) {
          let {
            target: gx,
            targetView: Px,
            position: Ux
          } = px(10);
          gx[Ux++] = 215, gx[Ux++] = 255, Px.setUint32(Ux, 4e6 * xx.getMilliseconds() + (Zx / 1e3 / 4294967296 | 0)), Px.setUint32(Ux + 4, Zx)
        } else if (isNaN(Zx)) {
          if (this.onInvalidDate) return px(0), gx(this.onInvalidDate());
          let {
            target: xx,
            targetView: Zx,
            position: Px
          } = px(3);
          xx[Px++] = 212, xx[Px++] = 255, xx[Px++] = 255
        } else {
          let {
            target: gx,
            targetView: Px,
            position: Ux
          } = px(15);
          gx[Ux++] = 199, gx[Ux++] = 12, gx[Ux++] = 255, Px.setUint32(Ux, 1e6 * xx.getMilliseconds()), Px.setBigInt64(Ux + 4, BigInt(Math.floor(Zx)))
        }
      }
    }, {
      pack(xx, px, gx) {
        if (this.setAsEmptyObject) return px(0), gx({});
        let Zx = Array.from(xx),
          {
            target: Px,
            position: Ux
          } = px(this.moreTypes ? 3 : 0);
        this.moreTypes && (Px[Ux++] = 212, Px[Ux++] = 115, Px[Ux++] = 0), gx(Zx)
      }
    }, {
      pack(xx, px, gx) {
        let {
          target: Zx,
          position: Px
        } = px(this.moreTypes ? 3 : 0);
        this.moreTypes && (Zx[Px++] = 212, Zx[Px++] = 101, Zx[Px++] = 0), gx([xx.name, xx.message, xx.cause])
      }
    }, {
      pack(xx, px, gx) {
        let {
          target: Zx,
          position: Px
        } = px(this.moreTypes ? 3 : 0);
        this.moreTypes && (Zx[Px++] = 212, Zx[Px++] = 120, Zx[Px++] = 0), gx([xx.source, xx.flags])
      }
    }, {
      pack(xx, px) {
        this.moreTypes ? Jp(xx, 16, px) : Qp(Yp ? Buffer.from(xx) : new Uint8Array(xx), px)
      }
    }, {
      pack(xx, px) {
        let gx = xx.constructor;
        gx !== hp && this.moreTypes ? Jp(xx, gp.indexOf(gx.name), px) : Qp(xx, px)
      }
    }, {
      pack(xx, px) {
        let {
          target: gx,
          position: Zx
        } = px(1);
        gx[Zx] = 193
      }
    }];
    let Vp = new Dp({
      useRecords: !1
    });
    const Mp = Vp.pack,
      Gp = Vp.pack,
      Sp = Dp,
      {
        NEVER: ip,
        ALWAYS: rp,
        DECIMAL_ROUND: mp,
        DECIMAL_FIT: Ep
      } = wp,
      jp = 512,
      Rp = 1024,
      Ap = 2048;
    const xg = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!xx || "object" !== typeof xx) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const gx = new Cx(px);
        let Zx;
        const Px = xx => {
          let px;
          Zx && (xx = Buffer.concat([Zx, xx]), Zx = void 0);
          try {
            px = gx.unpackMultiple(xx)
          } catch (Px) {
            if (!Px.incomplete) throw Px;
            Zx = xx.slice(Px.lastPosition), px = Px.values
          }
          return px
        };
        return "function" === typeof xx[Symbol.iterator] ? function*() {
          for (const px of xx) yield* Px(px)
        }() : "function" === typeof xx[Symbol.asyncIterator] ? async function*() {
          for await (const px of xx) yield* Px(px)
        }(): void 0
      },
      pg = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (xx && "object" === typeof xx) {
          if ("function" === typeof xx[Symbol.iterator]) return function*(xx, px) {
            const gx = new Dp(px);
            for (const Zx of xx) yield gx.pack(Zx)
          }(xx, px);
          if ("function" === typeof xx.then || "function" === typeof xx[Symbol.asyncIterator]) return async function*(xx, px) {
            const gx = new Dp(px);
            for await (const Zx of xx) yield gx.pack(Zx)
          }(xx, px);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      gg = !1,
      Zg = !0
  },
  11549: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      $changes: () => lx,
      $childType: () => Ix,
      $decoder: () => kx,
      $deleteByIndex: () => wx,
      $encoder: () => zx,
      $filter: () => sx,
      $getByIndex: () => ax,
      $numFields: () => Tx,
      $refId: () => Fx,
      $track: () => fx,
      $values: () => qx,
      ArraySchema: () => ZZ,
      Callbacks: () => ZP,
      ChangeTree: () => eg,
      CollectionSchema: () => bZ,
      Decoder: () => mZ,
      Encoder: () => SZ,
      FieldBuilder: () => zZ,
      MapSchema: () => UZ,
      Metadata: () => mp,
      OPERATION: () => Px,
      Reflection: () => AZ,
      ReflectionField: () => jZ,
      ReflectionType: () => RZ,
      Root: () => XZ,
      Schema: () => BZ,
      SetSchema: () => FZ,
      StateCallbackStrategy: () => gP,
      StateView: () => KZ,
      StreamSchema: () => fZ,
      TypeContext: () => Op,
      createPool: () => UP,
      decode: () => dp,
      decodeKeyValueOperation: () => jg,
      decodeSchemaOperation: () => Eg,
      defineCustomTypes: () => np,
      defineTypes: () => TZ,
      deprecated: () => oZ,
      dumpChanges: () => HZ,
      encode: () => pp,
      encodeArray: () => tg,
      encodeIndexedEntry: () => Kg,
      encodeKeyValueOperation: () => Wg,
      encodeMapEntry: () => Qg,
      encodeSchemaOperation: () => Jg,
      CN: () => IZ,
      fullStateOnly: () => YZ,
      getDecoderStateCallbacks: () => xP,
      getEncodeDescriptor: () => pg,
      getRawChangesCallback: () => pP,
      isBuilder: () => kZ,
      patchOnly: () => dZ,
      registerType: () => hp,
      schema: () => CZ,
      t: () => NZ,
      type: () => qZ,
      unreliable: () => vZ,
      view: () => cZ
    });
    const Zx = 255;
    var Px;

    function Ux(xx) {
      Object.defineProperty(xx, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(xx) {
      xx[xx.ADD = 128] = "ADD", xx[xx.REPLACE = 0] = "REPLACE", xx[xx.DELETE = 64] = "DELETE", xx[xx.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", xx[xx.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", xx[xx.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", xx[xx.CLEAR = 10] = "CLEAR", xx[xx.REVERSE = 15] = "REVERSE", xx[xx.MOVE = 32] = "MOVE", xx[xx.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", xx[xx.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Px || (Px = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const bx = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const xx = "colyseus.symbolRegistry",
        px = bx[xx] || (bx[xx] = Object.create(null));
      Symbol.for = function(xx) {
        return px[xx] || (px[xx] = Symbol(xx))
      }, Symbol.keyFor = function(xx) {
        for (const gx in px)
          if (px[gx] === xx) return gx
      }
    }
    const Fx = Symbol.for("$refId"),
      fx = "~track",
      zx = "~encoder",
      kx = "~decoder",
      sx = "~filter",
      ax = "~getByIndex",
      wx = "~deleteByIndex",
      Nx = "~resyncPrune",
      lx = Symbol.for("$changes"),
      Ix = Symbol.for("$childType"),
      cx = Symbol.for("$proxyTarget"),
      vx = "~onEncodeEnd",
      dx = "~reset",
      Yx = "~onDecodeEnd",
      qx = Symbol.for("$values"),
      hx = "~builder",
      nx = "~descriptors",
      ox = "~__encodeDescriptor",
      Lx = "~encoders",
      Tx = "~__numFields",
      Cx = "~__refTypeFieldIndexes",
      Hx = "~__viewFieldIndexes",
      Bx = "$__fieldIndexesByViewTag",
      ex = "~__unreliableFieldIndexes",
      Xx = "~__patchOnlyFieldIndexes",
      yx = "~__fullSyncSkipIndexes",
      Dx = "~__fullStateOnlyFieldIndexes",
      Jx = "~__streamFieldIndexes",
      Qx = "~__streamPriorities";
    let Kx;
    try {
      Kx = new TextEncoder
    } catch (bP) {}
    const Wx = new ArrayBuffer(8),
      tx = new Int32Array(Wx),
      Ox = new Float32Array(Wx),
      Vx = new Float64Array(Wx),
      Mx = new BigInt64Array(Wx),
      Gx = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(xx, px) {
        for (var gx = 0, Zx = 0, Px = 0, Ux = xx.length; Px < Ux; Px++)(gx = xx.charCodeAt(Px)) < 128 ? Zx += 1 : gx < 2048 ? Zx += 2 : gx < 55296 || gx >= 57344 ? Zx += 3 : (Px++, Zx += 4);
        return Zx
      };

    function Sx(xx, px, gx) {
      for (var Zx = 0, Px = 0, Ux = px.length; Px < Ux; Px++)(Zx = px.charCodeAt(Px)) < 128 ? xx[gx.offset++] = Zx : Zx < 2048 ? (xx[gx.offset] = 192 | Zx >> 6, xx[gx.offset + 1] = 128 | 63 & Zx, gx.offset += 2) : Zx < 55296 || Zx >= 57344 ? (xx[gx.offset] = 224 | Zx >> 12, xx[gx.offset + 1] = 128 | Zx >> 6 & 63, xx[gx.offset + 2] = 128 | 63 & Zx, gx.offset += 3) : (Px++, Zx = 65536 + ((1023 & Zx) << 10 | 1023 & px.charCodeAt(Px)), xx[gx.offset] = 240 | Zx >> 18, xx[gx.offset + 1] = 128 | Zx >> 12 & 63, xx[gx.offset + 2] = 128 | Zx >> 6 & 63, xx[gx.offset + 3] = 128 | 63 & Zx, gx.offset += 4)
    }

    function ux(xx, px, gx) {
      xx[gx.offset++] = 255 & px
    }

    function ix(xx, px, gx) {
      xx[gx.offset++] = 255 & px, xx[gx.offset++] = px >> 8 & 255
    }

    function rx(xx, px, gx) {
      xx[gx.offset++] = 255 & px, xx[gx.offset++] = px >> 8 & 255
    }

    function mx(xx, px, gx) {
      xx[gx.offset++] = 255 & px, xx[gx.offset++] = px >> 8 & 255, xx[gx.offset++] = px >> 16 & 255, xx[gx.offset++] = px >> 24 & 255
    }

    function Ex(xx, px, gx) {
      const Zx = px >> 24,
        Px = px >> 16,
        Ux = px >> 8,
        bx = px;
      xx[gx.offset++] = 255 & bx, xx[gx.offset++] = 255 & Ux, xx[gx.offset++] = 255 & Px, xx[gx.offset++] = 255 & Zx
    }

    function jx(xx, px, gx) {
      const Zx = Math.floor(px / Math.pow(2, 32));
      Ex(xx, px >>> 0, gx), Ex(xx, Zx, gx)
    }

    function Rx(xx, px, gx) {
      const Zx = px / Math.pow(2, 32) | 0;
      Ex(xx, px >>> 0, gx), Ex(xx, Zx, gx)
    }

    function Ax(xx, px, gx) {
      Ox[0] = px, mx(xx, tx[0], gx)
    }

    function xp(xx, px, gx) {
      Vx[0] = px, mx(xx, tx[0], gx), mx(xx, tx[1], gx)
    }
    const pp = {
        int8: ux,
        uint8: function(xx, px, gx) {
          xx[gx.offset++] = 255 & px
        },
        int16: ix,
        uint16: rx,
        int32: mx,
        uint32: Ex,
        int64: jx,
        uint64: Rx,
        bigint64: function(xx, px, gx) {
          Mx[0] = BigInt.asIntN(64, px), mx(xx, tx[0], gx), mx(xx, tx[1], gx)
        },
        biguint64: function(xx, px, gx) {
          Mx[0] = BigInt.asIntN(64, px), mx(xx, tx[0], gx), mx(xx, tx[1], gx)
        },
        float32: Ax,
        float64: xp,
        boolean: function(xx, px, gx) {
          xx[gx.offset++] = px ? 1 : 0
        },
        string: function(xx, px, gx) {
          px || (px = "");
          let Zx = Gx(px, "utf8"),
            Px = 0;
          if (Zx < 32) xx[gx.offset++] = 160 | Zx, Px = 1;
          else if (Zx < 256) xx[gx.offset++] = 217, xx[gx.offset++] = Zx, Px = 2;
          else if (Zx < 65536) xx[gx.offset++] = 218, rx(xx, Zx, gx), Px = 3;
          else {
            if (!(Zx < 4294967296)) throw new Error("String too long");
            xx[gx.offset++] = 219, Ex(xx, Zx, gx), Px = 5
          }
          return Sx(xx, px, gx), Px + Zx
        },
        number: function xx(px, gx, Zx) {
          return isNaN(gx) ? xx(px, 0, Zx) : isFinite(gx) ? gx !== (0 | gx) ? Math.abs(gx) <= 34028235e31 && (Ox[0] = gx, Math.abs(Math.abs(Ox[0]) - Math.abs(gx)) < 1e-4) ? (px[Zx.offset++] = 202, Ax(px, gx, Zx), 5) : (px[Zx.offset++] = 203, xp(px, gx, Zx), 9) : gx >= 0 ? gx < 128 ? (px[Zx.offset++] = 255 & gx, 1) : gx < 256 ? (px[Zx.offset++] = 204, px[Zx.offset++] = 255 & gx, 2) : gx < 65536 ? (px[Zx.offset++] = 205, rx(px, gx, Zx), 3) : gx < 4294967296 ? (px[Zx.offset++] = 206, Ex(px, gx, Zx), 5) : (px[Zx.offset++] = 207, Rx(px, gx, Zx), 9) : gx >= -32 ? (px[Zx.offset++] = 224 | gx + 32, 1) : gx >= -128 ? (px[Zx.offset++] = 208, ux(px, gx, Zx), 2) : gx >= -32768 ? (px[Zx.offset++] = 209, ix(px, gx, Zx), 3) : gx >= -2147483648 ? (px[Zx.offset++] = 210, mx(px, gx, Zx), 5) : (px[Zx.offset++] = 211, jx(px, gx, Zx), 9) : xx(px, gx > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Zx)
        },
        utf8Write: Sx,
        utf8Length: Gx
      },
      gp = new ArrayBuffer(8),
      Zp = new Int32Array(gp),
      Pp = new Float32Array(gp),
      Up = new Float64Array(gp),
      bp = new BigUint64Array(gp),
      Fp = new BigInt64Array(gp);

    function fp(xx, px, gx) {
      gx > xx.length - px.offset && (gx = xx.length - px.offset);
      for (var Zx = "", Px = 0, Ux = px.offset, bx = px.offset + gx; Ux < bx; Ux++) {
        var Fx = xx[Ux];
        if (0 !== (128 & Fx))
          if (192 !== (224 & Fx))
            if (224 !== (240 & Fx)) {
              if (240 !== (248 & Fx)) {
                console.error("decode.utf8Read(): Invalid byte " + Fx + " at offset " + Ux + ". Skip to end of string: " + (px.offset + gx));
                break
              }(Px = (7 & Fx) << 18 | (63 & xx[++Ux]) << 12 | (63 & xx[++Ux]) << 6 | 63 & xx[++Ux]) >= 65536 ? (Px -= 65536, Zx += String.fromCharCode(55296 + (Px >>> 10), 56320 + (1023 & Px))) : Zx += String.fromCharCode(Px)
            } else Zx += String.fromCharCode((15 & Fx) << 12 | (63 & xx[++Ux]) << 6 | 63 & xx[++Ux]);
        else Zx += String.fromCharCode((31 & Fx) << 6 | 63 & xx[++Ux]);
        else Zx += String.fromCharCode(Fx)
      }
      return px.offset += gx, Zx
    }

    function zp(xx, px) {
      return kp(xx, px) << 24 >> 24
    }

    function kp(xx, px) {
      return xx[px.offset++]
    }

    function sp(xx, px) {
      return ap(xx, px) << 16 >> 16
    }

    function ap(xx, px) {
      return xx[px.offset++] | xx[px.offset++] << 8
    }

    function wp(xx, px) {
      return xx[px.offset++] | xx[px.offset++] << 8 | xx[px.offset++] << 16 | xx[px.offset++] << 24
    }

    function Np(xx, px) {
      return wp(xx, px) >>> 0
    }

    function lp(xx, px) {
      return Zp[0] = wp(xx, px), Pp[0]
    }

    function Ip(xx, px) {
      return Zp[0] = wp(xx, px), Zp[1] = wp(xx, px), Up[0]
    }

    function cp(xx, px) {
      const gx = Np(xx, px);
      return wp(xx, px) * Math.pow(2, 32) + gx
    }

    function vp(xx, px) {
      const gx = Np(xx, px);
      return Np(xx, px) * Math.pow(2, 32) + gx
    }
    const dp = {
        utf8Read: fp,
        int8: zp,
        uint8: kp,
        int16: sp,
        uint16: ap,
        int32: wp,
        uint32: Np,
        float32: lp,
        float64: Ip,
        int64: cp,
        uint64: vp,
        bigint64: function(xx, px) {
          return Zp[0] = wp(xx, px), Zp[1] = wp(xx, px), Fp[0]
        },
        biguint64: function(xx, px) {
          return Zp[0] = wp(xx, px), Zp[1] = wp(xx, px), bp[0]
        },
        boolean: function(xx, px) {
          return kp(xx, px) > 0
        },
        string: function(xx, px) {
          const gx = xx[px.offset++];
          let Zx;
          return gx < 192 ? Zx = 31 & gx : 217 === gx ? Zx = kp(xx, px) : 218 === gx ? Zx = ap(xx, px) : 219 === gx && (Zx = Np(xx, px)), fp(xx, px, Zx)
        },
        number: function(xx, px) {
          const gx = xx[px.offset++];
          return gx < 128 ? gx : 202 === gx ? lp(xx, px) : 203 === gx ? Ip(xx, px) : 204 === gx ? kp(xx, px) : 205 === gx ? ap(xx, px) : 206 === gx ? Np(xx, px) : 207 === gx ? vp(xx, px) : 208 === gx ? zp(xx, px) : 209 === gx ? sp(xx, px) : 210 === gx ? wp(xx, px) : 211 === gx ? cp(xx, px) : gx > 223 ? -1 * (255 - gx + 1) : void 0
        },
        stringCheck: function(xx, px) {
          const gx = xx[px.offset];
          return gx < 192 && gx > 160 || 217 === gx || 218 === gx || 219 === gx
        }
      },
      Yp = {},
      qp = new Map;

    function hp(xx, px) {
      px.constructor && (Object.prototype.hasOwnProperty.call(px, "constructor") && null == px.constructor[Symbol.metadata] && Ux(px.constructor), qp.set(px.constructor, xx), Yp[xx] = px), px.encode && (pp[xx] = px.encode), px.decode && (dp[xx] = px.decode)
    }

    function np(xx) {
      for (const px in xx) hp(px, xx[px]);
      return xx => qZ(xx)
    }
    const op = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Lp() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Tp(xx) {
      return xx._stream ??= Lp()
    }

    function Cp(xx, px, gx) {
      0 === px.activeViews.size && Tp(xx).broadcastPending.add(gx)
    }

    function Hp(xx, px, gx, Zx) {
      const Ux = xx._stream;
      if (void 0 === Ux) return !0;
      let bx = !1;
      return Ux.broadcastPending.delete(Zx) ? bx = !0 : Ux.sentBroadcast.delete(Zx) && Ux.broadcastDeletes.add(Zx), px.forEachActiveView((xx => {
        const px = Ux.pendingByView.get(xx.id);
        if (px?.has(Zx)) return px.delete(Zx), void(bx = !0);
        const Fx = Ux.sentByView.get(xx.id);
        if (Fx?.has(Zx)) {
          Fx.delete(Zx);
          let px = xx.changes.get(gx);
          void 0 === px && (px = new Map, xx.changes.set(gx, px)), px.set(Zx, Px.DELETE)
        }
      })), bx
    }

    function Bp(xx, px) {
      const gx = xx._stream?.pendingByView;
      if (void 0 === gx) return !1;
      for (const [Zx, Px] of gx)
        if (Px.size > 0 && void 0 !== px.activeViews.get(Zx)?.deref()) return !0;
      return !1
    }

    function ep(xx) {
      const px = xx._stream;
      return void 0 !== px && (px.broadcastPending.size > 0 || px.broadcastDeletes.size > 0)
    }

    function Xp(xx, px, gx) {
      const Zx = Tp(xx);
      let Px = Zx.pendingByView.get(px);
      void 0 === Px && (Px = new Set, Zx.pendingByView.set(px, Px)), Px.add(gx)
    }

    function yp(xx, px) {
      const gx = xx._stream;
      void 0 !== gx && (gx.pendingByView.delete(px), gx.sentByView.delete(px), gx.priorityByView?.delete(px))
    }
    const Dp = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Jp(xx) {
      if (null == xx || "object" !== typeof xx) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: px,
        max: gx
      } = xx;
      if ("number" !== typeof px || "number" !== typeof gx || !(gx > px) || !Number.isFinite(px) || !Number.isFinite(gx)) throw new Error(`t.quantized(): require finite min < max (got min=${px}, max=${gx}).`);
      const Zx = xx.bits ?? 16;
      if (8 !== Zx && 16 !== Zx && 32 !== Zx) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Zx}).`);
      const Px = xx.mode ?? "clamp";
      if ("clamp" !== Px && "wrap" !== Px) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Px)}).`);
      const Ux = "wrap" === Px,
        bx = Math.pow(2, Zx);
      return {
        min: px,
        max: gx,
        bits: Zx,
        wrap: Ux,
        wire: Dp[Zx],
        range: gx - px,
        span: Ux ? bx : px === -gx ? bx - 2 : bx - 1
      }
    }

    function Qp(xx) {
      return null !== xx && "object" === typeof xx && void 0 !== xx.quantized
    }

    function Kp(xx, px) {
      if (xx.wrap) {
        if (!Number.isFinite(px)) return 0;
        const gx = xx.range;
        let Zx = (px - xx.min) % gx;
        Zx < 0 && (Zx += gx);
        const Px = xx.span;
        return Math.floor(Zx / gx * Px + .5) % Px
      }
      if (px !== px) return 0;
      const gx = px < xx.min ? xx.min : px > xx.max ? xx.max : px;
      return Math.floor((gx - xx.min) / xx.range * xx.span + .5)
    }

    function Wp(xx, px) {
      return xx.min + px / xx.span * xx.range
    }

    function tp(xx) {
      const px = pp[xx.wire];
      return (gx, Zx, Px) => px(gx, Kp(xx, Zx), Px)
    }
    class Op {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(xx) {
        const px = Object.getPrototypeOf(xx);
        if (px !== BZ) {
          let gx = Op.inheritedTypes.get(px);
          gx || (gx = new Set, Op.inheritedTypes.set(px, gx)), gx.add(xx)
        }
      }
      static cache(xx) {
        let px = Op.cachedContexts.get(xx);
        return px || (px = new Op(xx), Op.cachedContexts.set(xx, px)), px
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
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(xx) && (this.types[px] = xx, null == xx[Symbol.metadata] && mp.initialize(xx), this.schemas.set(xx, px), !0)
      }
      getTypeId(xx) {
        return this.schemas.get(xx)
      }
      discoverTypes(xx) {
        if (!this.add(xx)) return;
        Op.inheritedTypes.get(xx)?.forEach((xx => {
          this.discoverTypes(xx)
        }));
        let px = xx;
        for (;
          (px = Object.getPrototypeOf(px)) && px !== BZ && px !== Function.prototype;) this.discoverTypes(px);
        const gx = xx[Symbol.metadata];
        (gx[Hx] || gx[Jx]) && (this.hasFilters = !0);
        for (const Zx in gx) {
          const xx = gx[Zx].type;
          if ("string" !== typeof xx && !Qp(xx))
            if ("function" === typeof xx) this.discoverTypes(xx);
            else {
              const px = Object.values(xx)[0];
              if ("string" === typeof px) continue;
              this.discoverTypes(px)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Vp(xx) {
      const px = Gp(xx);
      return px ? {
        complexTypeKlass: Yp[px],
        childType: xx[px]
      } : {
        complexTypeKlass: !1,
        childType: xx
      }
    }

    function Mp(xx, px) {
      const gx = Sp(xx),
        Zx = Gp(gx),
        Px = Zx && Gp(gx[Zx]);
      if (Px) throw new Error(`${px?`${px}: `:""}@colyseus/schema: nested collections are not supported ("${Zx}" of "${Px}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Px} in a Schema class.`);
      return gx
    }

    function Gp(xx) {
      return "object" === typeof xx && null !== xx ? Object.keys(xx).find((xx => void 0 !== Yp[xx])) : void 0
    }

    function Sp(xx) {
      if ("object" !== typeof xx || null === xx) return xx;
      if (Array.isArray(xx)) return {
        array: Sp(xx[0])
      };
      const px = function(xx) {
        const px = Object.keys(xx),
          gx = px.filter((xx => /\d+/.test(xx)));
        if (gx.length > 0 && gx.length === px.length / 2 && xx[xx[gx[0]]] == gx[0]) return "number";
        if (px.length > 0 && px.every((px => xx[px] === px))) return "string"
      }(xx);
      if (px) return px;
      if (Qp(xx)) return "string" === typeof xx.quantized.wire ? xx : {
        quantized: Jp(xx.quantized)
      };
      if (void 0 !== xx.type) return Sp(xx.type);
      const gx = Gp(xx);
      return gx && (xx[gx] = Sp(xx[gx])), xx
    }
    const ip = [Cx, ex, Xx, yx, Dx, Jx, Lx];

    function rp(xx, px, gx) {
      xx[px] || Object.defineProperty(xx, px, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), xx[px].push(gx)
    }
    const mp = {
        addField(xx, px, gx, Zx, Px) {
          if (px >= 63) throw new Error(`Can't define field '${gx}'.\nSchema instances may only have up to 63 fields.`);
          xx[px] = Object.assign(xx[px] || {}, {
            type: Zx,
            index: px,
            name: gx
          }), Object.defineProperty(xx, nx, {
            value: xx[nx] || {},
            enumerable: !1,
            configurable: !0
          }), xx[nx][gx] = Px || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(xx, Tx, {
            value: px,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(xx, gx, {
            value: px,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof xx[px].type || Qp(xx[px].type) || (void 0 === xx[Cx] && Object.defineProperty(xx, Cx, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), xx[Cx].push(px));
          const Ux = xx[px].type;
          if (Ux && "object" === typeof Ux && void 0 !== Ux.stream) {
            if (void 0 !== Ux.array) throw new Error(op);
            xx[px].stream = !0, xx[Jx] || Object.defineProperty(xx, Jx, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), xx[Jx].includes(px) || xx[Jx].push(px);
            const Px = Zx?.priority;
            "function" === typeof Px && mp.setStreamPriority(xx, gx, Px)
          }
        },
        setTag(xx, px, gx) {
          const Zx = xx[px];
          if (xx[Zx].tag = gx, xx[Hx] || (Object.defineProperty(xx, Hx, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(xx, Bx, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), xx[Hx].push(Zx), gx < 0) xx[Bx][gx] || (xx[Bx][gx] = []), xx[Bx][gx].push(Zx);
          else
            for (let Px = gx; Px > 0; Px &= Px - 1) {
              const px = Px & -Px;
              xx[Bx][px] || (xx[Bx][px] = []), xx[Bx][px].push(Zx)
            }
        },
        setUnreliable(xx, px) {
          const gx = xx[px];
          if ("string" !== typeof xx[gx].type) throw new Error(`@unreliable cannot be applied to ref-type field "${px}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          xx[gx].unreliable = !0, xx[ex] || Object.defineProperty(xx, ex, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[ex].push(gx)
        },
        setPatchOnly(xx, px) {
          const gx = xx[px];
          if (xx[gx].fullStateOnly) throw new Error(`field "${px}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          xx[gx].patchOnly = !0, rp(xx, Xx, gx), rp(xx, yx, gx)
        },
        setDeprecated(xx, px) {
          const gx = xx[px];
          xx[gx].deprecated = !0, rp(xx, yx, gx), Object.defineProperty(xx, gx, {
            value: xx[gx],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(xx, px) {
          const gx = xx[px];
          if (xx[gx].patchOnly) throw new Error(`field "${px}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          xx[gx].fullStateOnly = !0, rp(xx, Dx, gx)
        },
        setStream(xx, px) {
          const gx = xx[px];
          xx[gx].stream = !0, xx[Jx] || Object.defineProperty(xx, Jx, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[Jx].push(gx)
        },
        setStreamPriority(xx, px, gx) {
          const Zx = xx[px];
          xx[Qx] || Object.defineProperty(xx, Qx, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), xx[Qx][Zx] = gx
        },
        getStreamPriority: (xx, px) => xx?.[Qx]?.[px],
        defineField(xx, px, gx, Zx, Px) {
          const Ux = Mp(Px, `${xx.name}.${Zx}`),
            {
              complexTypeKlass: bx,
              childType: Fx
            } = Vp(Ux);
          mp.addField(px, gx, Zx, Ux, nZ(Zx, gx, Fx, bx)), px[nx][Zx] && Object.defineProperty(xx.prototype, Zx, px[nx][Zx]), ("string" === typeof Ux || Qp(Ux)) && (px[Lx] || Object.defineProperty(px, Lx, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), px[Lx][gx] = "string" === typeof Ux ? pp[Ux] : tp(Ux.quantized))
        },
        setFields(xx, px) {
          const gx = xx.prototype.constructor;
          Op.register(gx);
          const Zx = Object.getPrototypeOf(gx),
            Px = Zx && Zx[Symbol.metadata],
            Ux = mp.initialize(gx);
          gx[fx] || (gx[fx] = BZ[fx]), gx[zx] || (gx[zx] = BZ[zx]), gx[kx] || (gx[kx] = BZ[kx]), gx.prototype.toJSON || (gx.prototype.toJSON = BZ.prototype.toJSON);
          let bx = Ux[Tx] ?? (Px && Px[Tx]) ?? -1;
          bx++, Ux[Lx] || Object.defineProperty(Ux, Lx, {
            value: Px?.[Lx] ? [...Px[Lx]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Fx in px) {
            if (void 0 !== Ux[Fx]) throw new Error(`@colyseus/schema: Duplicate '${Fx}' definition on '${gx.name||"(anonymous)"}'.`);
            mp.defineField(gx, Ux, bx, Fx, px[Fx]), bx++
          }
          return xx
        },
        isDeprecated: (xx, px) => !0 === xx[px].deprecated,
        initialize(xx) {
          const px = Object.getPrototypeOf(xx),
            gx = px[Symbol.metadata];
          let Zx = xx[Symbol.metadata] ?? Object.create(null);
          if (px !== BZ && Zx === gx && (Zx = Object.create(null), gx)) {
            Object.setPrototypeOf(Zx, gx), Object.defineProperty(Zx, Tx, {
              value: gx[Tx],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== gx[Hx] && (Object.defineProperty(Zx, Hx, {
              value: [...gx[Hx]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Zx, Bx, {
              value: {
                ...gx[Bx]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const xx of ip) {
              const px = gx[xx];
              void 0 !== px && Object.defineProperty(Zx, xx, {
                value: [...px],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Zx, nx, {
              value: {
                ...gx[nx]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(xx, Symbol.metadata, {
            value: Zx,
            writable: !1,
            configurable: !0
          }), Zx
        },
        isValidInstance: xx => xx.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(xx.constructor[Symbol.metadata], Tx),
        getFields(xx) {
          const px = xx[Symbol.metadata],
            gx = {};
          for (let Zx = 0; Zx <= px[Tx]; Zx++) gx[px[Zx].name] = px[Zx].type;
          return gx
        },
        hasViewTagAtIndex: (xx, px) => xx?.[Hx]?.includes(px),
        hasUnreliableAtIndex: (xx, px) => xx?.[ex]?.includes(px),
        hasPatchOnlyAtIndex: (xx, px) => xx?.[Xx]?.includes(px),
        hasFullStateOnlyAtIndex: (xx, px) => xx?.[Dx]?.includes(px),
        hasStreamAtIndex: (xx, px) => xx?.[Jx]?.includes(px)
      },
      Ep = (xx, px, gx) => xx(px, gx);
    class jp {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(xx) {
        this.ops = new Uint8Array(Math.max(xx + 1, 1))
      }
      record(xx, px) {
        const gx = this.ops[xx];
        0 === gx ? this.ops[xx] = px : (gx === Px.DELETE || gx === Px.ADD && px === Px.DELETE_AND_ADD) && (this.ops[xx] = Px.DELETE_AND_ADD), xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      recordDelete(xx, px) {
        this.ops[xx] = px, xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      recordRaw(xx, px) {
        this.record(xx, px)
      }
      operationAt(xx) {
        const px = this.ops[xx];
        return 0 === px ? void 0 : px
      }
      setOperationAt(xx, px) {
        this.ops[xx] = px
      }
      forEach(xx) {
        this.forEachWithCtx(xx, Ep)
      }
      forEachWithCtx(xx, px) {
        let gx = this.dirtyLow,
          Zx = this.dirtyHigh;
        const Px = this.ops;
        for (; 0 !== gx;) {
          const Zx = gx & -gx,
            Ux = 31 - Math.clz32(Zx);
          gx ^= Zx, px(xx, Ux, Px[Ux])
        }
        for (; 0 !== Zx;) {
          const gx = Zx & -Zx,
            Ux = 31 - Math.clz32(gx) + 32;
          Zx ^= gx, px(xx, Ux, Px[Ux])
        }
      }
      size() {
        return Ap(this.dirtyLow) + Ap(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Rp {
      AN = new Map;
      pureOps = [];
      record(xx, px) {
        const gx = this.AN.get(xx);
        void 0 === gx ? this.AN.set(xx, px) : (gx === Px.DELETE || gx === Px.ADD && px === Px.DELETE_AND_ADD) && this.AN.set(xx, Px.DELETE_AND_ADD)
      }
      recordDelete(xx, px) {
        this.AN.set(xx, px)
      }
      recordRaw(xx, px) {
        this.AN.set(xx, px)
      }
      recordPure(xx) {
        this.pureOps.push([this.AN.size, xx])
      }
      operationAt(xx) {
        return this.AN.get(xx)
      }
      setOperationAt(xx, px) {
        this.AN.has(xx) && this.AN.set(xx, px)
      }
      forEach(xx) {
        this.forEachWithCtx(xx, Ep)
      }
      forEachWithCtx(xx, px) {
        const gx = this.pureOps;
        if (gx.length > 0) {
          let Zx = 0,
            Px = 0;
          for (const [Ux, bx] of this.AN) {
            for (; Zx < gx.length && gx[Zx][0] <= Px;) {
              const Px = gx[Zx++][1];
              px(xx, -Px, Px)
            }
            px(xx, Ux, bx), Px++
          }
          for (; Zx < gx.length;) {
            const Px = gx[Zx++][1];
            px(xx, -Px, Px)
          }
        } else
          for (const [Zx, Px] of this.AN) px(xx, Zx, Px)
      }
      size() {
        return this.AN.size + this.pureOps.length
      }
      has() {
        return this.AN.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.AN.clear(), this.pureOps.length = 0
      }
      shift(xx) {
        const px = new Map;
        for (const [gx, Zx] of this.AN) px.set(gx + xx, Zx);
        this.AN = px
      }
    }

    function Ap(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }

    function xg(xx) {
      if (void 0 === xx) return 0;
      let px = 0;
      for (let gx = 0, Zx = xx.length; gx < Zx; gx++) {
        const Zx = xx[gx];
        Zx < 32 && (px |= 1 << Zx)
      }
      return px
    }

    function pg(xx) {
      const px = xx.constructor;
      if (Object.prototype.hasOwnProperty.call(px, ox)) return px[ox];
      const gx = px[Symbol.metadata],
        Zx = mp.isValidInstance(xx),
        Px = (gx?.[Hx]?.length ?? 0) > 0,
        Ux = function(xx) {
          const px = [],
            gx = [],
            Zx = [],
            Px = [],
            Ux = xx?.[Tx];
          if (void 0 === Ux) return {
            names: px,
            types: gx,
            tags: Zx,
            encoders: Px
          };
          const bx = xx[Lx];
          for (let Fx = 0; Fx <= Ux; Fx++) {
            const Ux = xx[Fx];
            void 0 !== Ux ? (px[Fx] = Ux.name, gx[Fx] = Ux.type, Zx[Fx] = Ux.tag, Px[Fx] = bx?.[Fx]) : (px[Fx] = void 0, gx[Fx] = void 0, Zx[Fx] = void 0, Px[Fx] = void 0)
          }
          return {
            names: px,
            types: gx,
            tags: Zx,
            encoders: Px
          }
        }(gx),
        bx = Zx && !Px ? void 0 : px[sx],
        Fx = {
          encoder: px[zx],
          filter: bx,
          metadata: gx,
          isSchema: Zx,
          filterBitmask: Zx ? xg(gx?.[Hx]) : 0,
          hasAnyFullStateOnly: (gx?.[Dx]?.length ?? 0) > 0,
          hasAnyUnreliable: (gx?.[ex]?.length ?? 0) > 0,
          hasAnyStream: (gx?.[Jx]?.length ?? 0) > 0,
          hasAnyView: Px,
          fullStateOnlyBitmask: xg(gx?.[Dx]),
          unreliableBitmask: xg(gx?.[ex]),
          streamBitmask: xg(gx?.[Jx]),
          names: Ux.names,
          types: Ux.types,
          tags: Ux.tags,
          encoders: Ux.encoders
        };
      return Object.defineProperty(px, ox, {
        value: Fx,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Fx
    }

    function gg(xx, px) {
      if (void 0 !== xx.parentRef && px(xx.parentRef, xx._parentIndex)) return !0;
      for (let gx = xx.extraParents; void 0 !== gx; gx = gx.next)
        if (px(gx.ref, gx.index)) return !0;
      return !1
    }
    const Zg = (xx, px) => {
        xx.isFieldUnreliable(px) ? xx.ensureUnreliableRecorder().record(px, Px.ADD) : xx.record(px, Px.ADD)
      },
      Pg = (xx, px) => xx(px);

    function Ug(xx, px, gx) {
      const Zx = xx.refTarget;
      if (void 0 !== Zx[Ix]) {
        if (xx.isPatchOnly) return;
        if (Array.isArray(Zx.items)) {
          const xx = Zx.items;
          for (let Zx = 0, Px = xx.length; Zx < Px; Zx++) void 0 !== xx[Zx] && gx(px, Zx)
        } else if (void 0 !== Zx.journal)
          for (const [xx, Px] of Zx.journal.keyByIndex) Zx.$items.has(Px) && gx(px, xx);
        else if (void 0 !== Zx.$items)
          for (const xx of Zx.$items.keys()) gx(px, xx)
      } else {
        const Px = xx.metadata;
        if (!Px) return;
        const Ux = Px[Tx] ?? -1,
          bx = Px[yx],
          Fx = xx.encDescriptor.names;
        for (let xx = 0; xx <= Ux; xx++) {
          const Px = Fx[xx];
          if (void 0 === Px) continue;
          if (bx && bx.includes(xx)) continue;
          const Ux = Zx[Px];
          void 0 !== Ux && null !== Ux && gx(px, xx)
        }
      }
    }

    function bg(xx, px, gx, Zx) {
      ! function(xx, px, gx) {
        if (!px) return;
        const Zx = px[lx],
          Px = !Zx._isSchema;
        let Ux;
        Px ? (px = Zx.parent, gx = Zx.parentIndex, Ux = px?.[lx].metadata) : Ux = Zx.metadata;
        const bx = (Ux?.[Xx]?.includes(gx) ? Lg : 0) | (Ux?.[Dx]?.includes(gx) ? Tg : 0),
          Fx = Zx.flags & Bg | bx,
          fx = xx.flags;
        xx.flags = fx | Fx;
        Fx & ~fx & Tg && (xx.reset(), xx.unreliableRecorder?.reset());
        const zx = xx.root?.types;
        if (!zx?.hasFilters) return;
        const kx = Ux?.[Hx]?.includes(gx) ?? !1,
          sx = Ux?.[Jx]?.includes(gx) ?? !1,
          ax = Zx.isFiltered || kx || sx;
        if (xx.isFiltered = ax, sx && !Px) {
          xx.isStreamCollection = !0;
          const px = Tp(xx.ref);
          if (void 0 === px.priority) {
            const xx = mp.getStreamPriority(Ux, gx);
            void 0 !== xx && (px.priority = xx)
          }
          xx.root?.registerStream(xx.ref)
        }
        if (ax) {
          const px = fg(xx);
          xx.isVisibilitySharedWithParent = Zx.isFiltered && px && !sx && (!kx || Px && Ux[gx].tag !== lZ)
        }
      }(xx, px, gx), xx.isFullStateOnly || (xx.has() && xx.root?.enqueueChangeTree(xx), xx.unreliableRecorder?.has() && xx.root?.enqueueUnreliable(xx), xx.has() || xx.unreliableRecorder?.has() || xx.root?.enqueueChangeTree(xx))
    }

    function Fg(xx) {
      const px = xx.pendingFilterRefresh;
      for (let gx = 0; gx < px.length; gx++) {
        const xx = px[gx];
        0 !== (xx.flags & Hg) && zg(xx)
      }
      px.length = 0
    }

    function fg(xx) {
      return xx._isSchema || "string" !== typeof xx.refTarget[Ix]
    }

    function zg(xx) {
      xx.flags &= ~Hg;
      const px = xx.root;
      if (void 0 === px || void 0 === xx.parentRef) return;
      const gx = fg(xx);
      let Zx = Ng(xx, xx.parentRef, xx._parentIndex, gx);
      for (let Ux = xx.extraParents; void 0 !== Ux && Zx !== wg; Ux = Ux.next) Zx |= Ng(xx, Ux.ref, Ux.index, gx);
      if (0 === Zx) return;
      xx.isVisibilitySharedWithParent = 0 !== (Zx & ag);
      const Px = 0 === (Zx & sg);
      Px !== xx.isFiltered && (xx.isFiltered = Px, Px || xx.isFullStateOnly || (xx.forEachLiveWithCtx(xx, Zg), xx.has() && px.enqueueChangeTree(xx), xx.unreliableRecorder?.has() && px.enqueueUnreliable(xx)), xx.forEachChildWithCtx(xx, lg))
    }
    const kg = 1,
      sg = 2,
      ag = 4,
      wg = kg | sg | ag;

    function Ng(xx, px, gx, Zx) {
      const Px = px[lx];
      if (Px.root !== xx.root || ! function(xx, px, gx) {
          const Zx = px.refTarget;
          if (px.isArray) {
            const px = Zx.items,
              Px = px[gx];
            if (void 0 !== Px && Px[lx] === xx) return !0;
            for (let gx = 0, Zx = px.length; gx < Zx; gx++) {
              const Zx = px[gx];
              if (void 0 !== Zx && Zx[lx] === xx) return !0
            }
            return !1
          }
          const Px = px.getValue(gx);
          return void 0 !== Px && Px[lx] === xx
        }(xx, Px, gx)) return 0;
      Px.flags & Hg && zg(Px);
      let Ux = kg;
      if (Px._isSchema) {
        void 0 !== Px.encDescriptor.tags[gx] || Px.isFieldStream(gx) || (Px.isFiltered ? Zx && (Ux |= ag) : Ux |= sg)
      } else if (Px.isFiltered) {
        if (Zx && !Px.isStreamCollection) {
          const xx = Px.parent?.[lx];
          (xx?._isSchema ? xx.encDescriptor.tags[Px.parentIndex] : void 0) !== lZ && (Ux |= ag)
        }
      } else Ux |= sg;
      return Ux
    }
    const lg = (xx, px, gx) => {
      zg(px)
    };

    function Ig(xx, px, gx, Zx) {
      if (xx.addParent(px, Zx), !gx) return;
      const Px = gx.add(xx);
      gx !== xx.root && (xx.root = gx, bg(xx, px, Zx));
      const Ux = px?.[lx];
      if (void 0 !== Ux && void 0 !== Ux.subscribedViews && void 0 !== px[Ix] && function(xx, px, gx, Zx) {
          const Px = xx.subscribedViews;
          if (void 0 === Px) return;
          const Ux = xx.isStreamCollection,
            bx = Ux ? xx.ref : void 0,
            Fx = Ux ? void 0 : gx[lx];
          for (let fx = 0, zx = Px.length; fx < zx; fx++) {
            let xx = Px[fx];
            for (; 0 !== xx;) {
              const gx = xx & -xx;
              xx ^= gx;
              const zx = 32 * fx + (31 - Math.clz32(gx)),
                kx = Zx.activeViews.get(zx),
                sx = kx?.deref();
              void 0 !== sx ? Ux ? Xp(bx, zx, px) : void 0 !== Fx && sx.markVisible(Fx) : Px[fx] &= ~gx
            }
          }
        }(Ux, Zx, xx.ref, gx), Px) {
        let px = Yg[qg];
        void 0 === px && (px = {
          parentRef: void 0,
          root: void 0
        }, Yg[qg] = px), px.parentRef = xx.ref, px.root = gx, qg++, vg(xx, px, hg), qg--
      }
    }

    function cg(xx, px, gx) {
      xx(px, gx)
    }

    function vg(xx, px, gx) {
      const Zx = xx.refTarget;
      if (Zx[Ix]) {
        if ("string" !== typeof Zx[Ix]) {
          const xx = Zx.items;
          if (void 0 !== xx)
            for (let Zx = 0, Px = xx.length; Zx < Px; Zx++) {
              const Px = xx[Zx];
              Px && gx(px, Px[lx], Zx)
            } else {
              const xx = Zx.$items,
                Px = Zx._collectionIndexes;
              for (const Zx of xx.keys()) {
                const Ux = xx.get(Zx);
                Ux && gx(px, Ux[lx], Px?.[Zx] ?? Zx)
              }
            }
        }
      } else {
        const Px = xx.metadata,
          Ux = Px?.[Cx];
        if (!Ux) return;
        const bx = xx.encDescriptor.names;
        for (let xx = 0, Fx = Ux.length; xx < Fx; xx++) {
          const Px = Ux[xx],
            Fx = Zx[bx[Px]];
          Fx && gx(px, Fx[lx], Px)
        }
      }
    }

    function dg(xx, px, gx) {
      px.root !== xx ? px.setRoot(xx) : xx.add(px)
    }
    const Yg = [];
    let qg = 0;

    function hg(xx, px, gx) {
      if (px.root === xx.root) return xx.root.add(px), void xx.root.moveNextToParent(px);
      px.setParent(xx.parentRef, xx.root, gx)
    }

    function ng(xx, px, gx) {
      const Zx = (3 & gx) << 3;
      return gx < 4 ? xx >>> Zx & 255 : px >>> Zx & 255
    }
    const og = (xx, px, gx) => xx(px, gx);
    const Lg = 16,
      Tg = 32,
      Cg = 128,
      Hg = 256,
      Bg = Lg | Tg;
    class eg {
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
        return 0 !== (this.flags & Lg)
      }
      set isPatchOnly(xx) {
        this.flags = xx ? this.flags | Lg : this.flags & ~Lg
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Tg)
      }
      set isFullStateOnly(xx) {
        this.flags = xx ? this.flags | Tg : this.flags & ~Tg
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(xx) {
        this.flags = xx ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Cg)
      }
      set needsRestage(xx) {
        this.flags = xx ? this.flags | Cg : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new jp(this.metadata?.[Tx] ?? 0) : new Rp), this.unreliableRecorder
      }
      isFieldUnreliable(xx) {
        const px = this.encDescriptor;
        return !!px.hasAnyUnreliable && (xx < 32 ? 0 !== (px.unreliableBitmask & 1 << xx) : mp.hasUnreliableAtIndex(this.metadata, xx))
      }
      isFieldFullStateOnly(xx) {
        if (this.isFullStateOnly) return !0;
        const px = this.encDescriptor;
        return !!px.hasAnyFullStateOnly && (xx < 32 ? 0 !== (px.fullStateOnlyBitmask & 1 << xx) : mp.hasFullStateOnlyAtIndex(this.metadata, xx))
      }
      isFieldStream(xx) {
        const px = this.encDescriptor;
        return !!px.hasAnyStream && (xx < 32 ? 0 !== (px.streamBitmask & 1 << xx) : mp.hasStreamAtIndex(this.metadata, xx))
      }
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        this.ref = xx, this.refTarget = px;
        const gx = pg(xx);
        this.encDescriptor = gx, this.metadata = gx.metadata;
        const Zx = gx.isSchema;
        if (this._isSchema = Zx, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Zx) {
          const xx = this.metadata?.[Tx] ?? 0;
          xx > 7 && (this.ops = new Uint8Array(xx + 1))
        } else this.collDirty = new Map
      }
      _opAt(xx) {
        const px = this.ops;
        if (void 0 !== px) return px[xx];
        const gx = (3 & xx) << 3;
        return xx < 4 ? this.opsLow >>> gx & 255 : this.opsHigh >>> gx & 255
      }
      _opPut(xx, px) {
        const gx = this.ops;
        if (void 0 !== gx) return void(gx[xx] = px);
        const Zx = (3 & xx) << 3,
          Px = ~(255 << Zx);
        xx < 4 ? this.opsLow = this.opsLow & Px | px << Zx : this.opsHigh = this.opsHigh & Px | px << Zx
      }
      _markDirty(xx) {
        xx < 32 ? this.dirtyLow |= 1 << xx : this.dirtyHigh |= 1 << xx - 32
      }
      record(xx, px) {
        if (this._isSchema) {
          const gx = this._opAt(xx);
          0 === gx ? this._opPut(xx, px) : (gx === Px.DELETE || gx === Px.ADD && px === Px.DELETE_AND_ADD) && this._opPut(xx, Px.DELETE_AND_ADD), this._markDirty(xx)
        } else {
          const gx = this.collDirty,
            Zx = gx.get(xx);
          let Ux;
          Ux = void 0 === Zx ? px : Zx === Px.DELETE || Zx === Px.ADD && px === Px.DELETE_AND_ADD ? Px.DELETE_AND_ADD : Zx, gx.set(xx, Ux)
        }
      }
      recordDelete(xx, px) {
        this._isSchema ? (this._opPut(xx, px), this._markDirty(xx)) : this.collDirty.set(xx, px)
      }
      recordRaw(xx, px) {
        this._isSchema ? (this._opPut(xx, px), this._markDirty(xx)) : this.collDirty.set(xx, px)
      }
      recordPure(xx) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, xx])
      }
      operationAt(xx) {
        if (this._isSchema) {
          const px = this._opAt(xx);
          return 0 === px ? void 0 : px
        }
        return this.collDirty.get(xx)
      }
      setOperationAt(xx, px) {
        if (this._isSchema) this._opPut(xx, px);
        else {
          const gx = this.collDirty;
          gx.has(xx) && gx.set(xx, px)
        }
      }
      forEach(xx) {
        this.forEachWithCtx(xx, og)
      }
      forEachWithCtx(xx, px) {
        if (this._isSchema) {
          let gx = this.dirtyLow,
            Zx = this.dirtyHigh;
          const Px = this.ops;
          if (void 0 !== Px) {
            for (; 0 !== gx;) {
              const Zx = gx & -gx,
                Ux = 31 - Math.clz32(Zx);
              gx ^= Zx, px(xx, Ux, Px[Ux])
            }
            for (; 0 !== Zx;) {
              const gx = Zx & -Zx,
                Ux = 31 - Math.clz32(gx) + 32;
              Zx ^= gx, px(xx, Ux, Px[Ux])
            }
          } else {
            const Zx = this.opsLow,
              Px = this.opsHigh;
            for (; 0 !== gx;) {
              const Ux = gx & -gx,
                bx = 31 - Math.clz32(Ux);
              gx ^= Ux, px(xx, bx, ng(Zx, Px, bx))
            }
          }
          return
        }
        const gx = this.collDirty,
          Zx = this.collPureOps;
        if (void 0 !== Zx && Zx.length > 0) {
          let Px = 0,
            Ux = 0;
          for (const [bx, Fx] of gx) {
            for (; Px < Zx.length && Zx[Px][0] <= Ux;) {
              const gx = Zx[Px++][1];
              px(xx, -gx, gx)
            }
            px(xx, bx, Fx), Ux++
          }
          for (; Px < Zx.length;) {
            const gx = Zx[Px++][1];
            px(xx, -gx, gx)
          }
        } else
          for (const [Px, Ux] of gx) px(xx, Px, Ux)
      }
      size() {
        return this._isSchema ? Ap(this.dirtyLow) + Ap(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(xx, px) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const gx = this.collDirty,
          Zx = new Map,
          Ux = !this.paused && !this.isFullStateOnly;
        if (xx > 0)
          for (const [Px, bx] of gx) Px < xx && Zx.set(Px, bx);
        if (Ux)
          for (let bx = 0; bx < px; bx++) Zx.set(xx + bx, Px.ADD);
        for (const [Px, bx] of gx) Px >= xx && Zx.set(Px + px, bx);
        this.collDirty = Zx, Ux && this.root?.enqueueChangeTree(this)
      }
      removeAt(xx, px) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const gx = this.collDirty,
          Zx = xx + px;
        let Px = !1;
        for (const bx of gx.keys())
          if (bx >= Zx) {
            Px = !0;
            break
          } if (!Px) {
          for (let px = xx; px < Zx; px++) gx.delete(px);
          return
        }
        const Ux = new Map;
        for (const [bx, Fx] of gx) bx < xx ? Ux.set(bx, Fx) : bx >= Zx && Ux.set(bx - px, Fx);
        this.collDirty = Ux
      }
      unshift(xx) {
        this.insertAt(0, xx)
      }
      setRoot(xx) {
        ! function(xx, px) {
          xx.root = px;
          const gx = px.add(xx);
          bg(xx, xx.parent, xx.parentIndex), gx && vg(xx, px, dg)
        }(this, xx)
      }
      setParent(xx, px, gx) {
        Ig(this, xx, px, gx)
      }
      forEachChild(xx) {
        vg(this, xx, cg)
      }
      forEachChildWithCtx(xx, px) {
        vg(this, xx, px)
      }
      forEachLive(xx) {
        Ug(this, xx, Pg)
      }
      forEachLiveWithCtx(xx, px) {
        Ug(this, xx, px)
      }
      operation(xx) {
        this.paused || this.isFullStateOnly || (this.recordPure(xx), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(xx, px, gx) {
        if (!this.paused && !this.isFieldFullStateOnly(xx)) {
          if (this.isFieldUnreliable(xx) && !this.isNew) {
            const Zx = this.ensureUnreliableRecorder();
            return gx ? Zx.recordRaw(xx, px) : Zx.record(xx, px), void this.root?.enqueueUnreliable(this)
          }
          gx ? this.recordRaw(xx, px) : this.record(xx, px), this.root?.enqueueChangeTree(this)
        }
      }
      change(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.ADD;
        this._routeAndRecord(xx, px, !1)
      }
      indexedOperation(xx, px) {
        this._routeAndRecord(xx, px, !0)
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
        const px = this.paused;
        this.paused = !0;
        try {
          return xx()
        } finally {
          this.paused = px
        }
      }
      markDirty(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.ADD;
        const gx = this.paused;
        this.paused = !1;
        try {
          this.change(xx, px)
        } finally {
          this.paused = gx
        }
      }
      getValue(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[ax](xx, px)
      }
      delete(xx, px) {
        if (void 0 === xx) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${xx}'`)
          } catch (bP) {
            console.warn(bP)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(xx)) return this.getValue(xx);
        const gx = this.isFieldUnreliable(xx) && !this.isNew;
        gx ? this.ensureUnreliableRecorder().recordDelete(xx, px ?? Px.DELETE) : this.recordDelete(xx, px ?? Px.DELETE);
        const Zx = this.getValue(xx);
        return Zx && Zx[lx] && this.root?.remove(Zx[lx]), gx ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Zx
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[vx]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[vx]?.()
      }
      discard() {
        this._isSchema || this.refTarget[vx]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const xx = xx => {
          if (xx < 0) return;
          const px = this.getValue(xx);
          px && px[lx] && px[lx].discardAll()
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
      addParent(xx, px) {
        ! function(xx, px, gx) {
          if (xx.parentRef) {
            if (xx.parentRef[lx] === px[lx]) return void(xx._parentIndex = gx);
            if (gg(xx, ((xx, gx) => xx[lx] === px[lx]))) return void(xx._parentIndex = gx)
          }
          void 0 === xx.parentRef ? (xx.parentRef = px, xx._parentIndex = gx) : (xx.extraParents = {
            ref: xx.parentRef,
            index: xx._parentIndex,
            next: xx.extraParents
          }, xx.parentRef = px, xx._parentIndex = gx)
        }(this, xx, px)
      }
      setParentIndex(xx, px) {
        ! function(xx, px, gx) {
          if (void 0 !== xx.extraParents)
            if (xx.parentRef[lx] !== px[lx]) {
              for (let Zx = xx.extraParents; void 0 !== Zx; Zx = Zx.next)
                if (Zx.ref[lx] === px[lx]) return void(Zx.index = gx)
            } else xx._parentIndex = gx;
          else xx._parentIndex = gx
        }(this, xx, px)
      }
      removeParent() {
        return function(xx, px) {
          if (xx.parentRef && xx.parentRef[lx] === px[lx]) return xx.extraParents ? (xx.parentRef = xx.extraParents.ref, xx._parentIndex = xx.extraParents.index, xx.extraParents = xx.extraParents.next) : (xx.parentRef = void 0, xx._parentIndex = void 0), !0;
          let gx = xx.extraParents,
            Zx = null;
          for (; gx;) {
            if (gx.ref[lx] === px[lx]) return Zx ? Zx.next = gx.next : xx.extraParents = gx.next, !0;
            Zx = gx, gx = gx.next
          }
          return void 0 === xx.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(xx) {
        return function(xx, px) {
          if (void 0 !== xx.parentRef && px(xx.parentRef, xx._parentIndex)) return {
            ref: xx.parentRef,
            index: xx._parentIndex
          };
          for (let gx = xx.extraParents; void 0 !== gx; gx = gx.next)
            if (px(gx.ref, gx.index)) return {
              ref: gx.ref,
              index: gx.index
            }
        }(this, xx)
      }
      hasParent(xx) {
        return gg(this, xx)
      }
      indexInParent(xx) {
        return function(xx, px) {
          if (xx.parentRef && xx.parentRef[lx] === px[lx]) return xx._parentIndex;
          for (let gx = xx.extraParents; void 0 !== gx; gx = gx.next)
            if (gx.ref[lx] === px[lx]) return gx.index
        }(this, xx)
      }
      getAllParents() {
        return function(xx) {
          const px = [];
          xx.parentRef && px.push({
            ref: xx.parentRef,
            index: xx._parentIndex
          });
          let gx = xx.extraParents;
          for (; gx;) px.push({
            ref: gx.ref,
            index: gx.index
          }), gx = gx.next;
          return px
        }(this)
      }
    }
    class Xg {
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
        const px = this.ref;
        if (px[Ix]) {
          if ("string" !== typeof px[Ix])
            for (const [gx, Zx] of px.entries()) Zx && xx(Zx[lx], px._collectionIndexes?.[gx] ?? gx);
          return
        }
        const gx = px.constructor,
          Zx = gx?.[Symbol.metadata];
        if (!Zx) return;
        const Px = Zx[Cx] ?? [];
        for (let Ux = 0; Ux < Px.length; Ux++) {
          const gx = Px[Ux],
            bx = px[Zx[gx].name];
          bx && xx(bx[lx], gx)
        }
      }
      forEachChildWithCtx(xx, px) {
        this.forEachChild(((gx, Zx) => px(xx, gx, Zx)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function yg(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
      var gx;
      Object.defineProperty(xx, lx, {
        value: (gx = px, new Xg(gx)),
        enumerable: !1,
        writable: !0
      })
    }

    function Dg(xx, px, gx, Zx, Ux, bx, fx) {
      void 0 !== fx ? fx(px, Zx, bx) : "string" === typeof gx ? pp[gx]?.(px, Zx, bx) : null != gx[Symbol.metadata] ? (pp.number(px, Zx[Fx], bx), (Ux & Px.ADD) === Px.ADD && xx.tryEncodeTypeId(px, gx, Zx.constructor, bx)) : pp.number(px, Zx[Fx], bx)
    }
    const Jg = function(xx, px, gx, Zx, Ux, bx, Fx, fx) {
        if (px[bx.offset++] = 255 & (Zx | Ux), Ux === Px.DELETE) return;
        const zx = gx.encDescriptor,
          kx = gx.ref,
          sx = kx[qx][Zx] ?? kx[zx.names[Zx]];
        Dg(xx, px, zx.types[Zx], sx, Ux, bx, zx.encoders[Zx])
      },
      Qg = function(xx, px, gx, Zx, Ux, bx) {
        if (px[bx.offset++] = 255 & Ux, pp.number(px, Zx, bx), Ux === Px.DELETE) return;
        const Fx = gx.ref;
        if ((Ux & Px.ADD) === Px.ADD) {
          const xx = Fx.$indexes.get(Zx);
          pp.string(px, xx, bx)
        }
        Dg(xx, px, Fx[Ix], Fx[ax](Zx), Ux, bx)
      },
      Kg = function(xx, px, gx, Zx, Ux, bx) {
        if (px[bx.offset++] = 255 & Ux, pp.number(px, Zx, bx), Ux === Px.DELETE) return;
        const Fx = gx.ref;
        Dg(xx, px, Fx[Ix], Fx[ax](Zx), Ux, bx)
      },
      Wg = function(xx, px, gx, Zx, Ux, bx) {
        const Fx = gx.ref;
        (Ux & Px.ADD) === Px.ADD && "function" === typeof Fx.set ? Qg(xx, px, gx, Zx, Ux, bx) : Kg(xx, px, gx, Zx, Ux, bx)
      },
      tg = function(xx, px, gx, Zx, Ux, bx, fx, zx) {
        const kx = gx.refTarget,
          sx = kx[Ix],
          wx = "string" !== typeof sx;
        let Nx;
        if (zx && gx.isFiltered && wx) {
          const xx = kx.tmpItems[Zx];
          if (!xx) return;
          if (Nx = xx[Fx], Ux === Px.DELETE) Ux = Px.DELETE_BY_REFID;
          else if ((Ux & Px.ADD) === Px.ADD) Ux = Px.ADD_BY_REFID;
          else if ((Ux & Px.MOVE) === Px.MOVE) return
        } else if (Ux === Px.DELETE && wx) {
          const xx = kx.tmpItems[Zx];
          if (!xx) return;
          Nx = xx[Fx], Ux = Px.DELETE_BY_REFID
        } else Nx = Zx;
        if (px[bx.offset++] = 255 & Ux, pp.number(px, Nx, bx), Ux === Px.DELETE || Ux === Px.DELETE_BY_REFID) return;
        Dg(xx, px, sx, kx[ax](Zx, fx), Ux, bx)
      };

    function Og(xx, px, gx, Zx, Ux, bx, fx) {
      const zx = xx.resyncVisited;
      let kx = zx.get(xx.currentRefId);
      if (void 0 === kx && zx.set(xx.currentRefId, kx = new Set), kx.add(Zx), void 0 !== Ux && gx === Px.ADD && Ux !== bx) {
        const gx = Ux[Fx];
        void 0 !== gx && (xx.root.removeRef(gx), fx?.push({
          ref: px,
          refId: xx.currentRefId,
          op: Px.DELETE,
          dynamicIndex: Zx,
          value: void 0,
          previousValue: Ux
        }))
      }
    }

    function Vg(xx, px, gx, Zx) {
      const Px = px[Fx];
      if (void 0 === Px || gx.has(Px)) return;
      gx.add(Px);
      const Ux = px.constructor[Symbol.metadata],
        bx = Ux?.[Cx];
      if (void 0 === bx) return;
      const fx = Ux[Xx];
      for (let Fx = 0; Fx < bx.length; Fx++) {
        const Px = bx[Fx];
        if (void 0 !== fx && fx.includes(Px)) continue;
        const zx = Ux[Px],
          kx = px[zx.name];
        kx && (BZ.is(zx.type) ? Vg(xx, kx, gx, Zx) : Mg(xx, kx, gx, Zx))
      }
    }

    function Mg(xx, px, gx, Zx) {
      const Ux = px[cx] ?? px,
        bx = Ux[Fx];
      if (void 0 === bx || gx.has(bx)) return;
      gx.add(bx);
      const fx = xx.resyncVisited.get(bx);
      if (void 0 === fx) return;
      const zx = xx.root;
      Ux[Nx](fx, ((xx, gx) => {
        Zx?.push({
          ref: px,
          refId: bx,
          op: Px.DELETE,
          dynamicIndex: gx,
          value: void 0,
          previousValue: xx
        });
        const Ux = xx?.[Fx];
        void 0 !== Ux && zx.removeRef(Ux)
      }), (px => {
        BZ.isSchema(px) && Vg(xx, px, gx, Zx)
      }))
    }
    const Gg = 1,
      Sg = 2,
      ug = 3,
      ig = 4,
      rg = 5;

    function mg(xx, px, gx, Zx, Ux, bx, fx, zx, kx) {
      const sx = xx.root;
      let ax;
      if ((px & Px.DELETE) === Px.DELETE) {
        const xx = Ux?.[Fx];
        void 0 !== xx && sx.removeRef(xx), px !== Px.DELETE_AND_ADD && gx[wx](Zx), ax = void 0
      }
      if (px === Px.DELETE);
      else if ("string" === typeof bx) ax = dp[bx](fx, zx);
      else if (Qp(bx)) ax = function(xx, px, gx) {
        return Wp(xx, (0, dp[xx.wire])(px, gx))
      }(bx.quantized, fx, zx);
      else if (BZ.is(bx)) {
        const gx = dp.number(fx, zx);
        if (ax = sx.refs.get(gx), (px & Px.ADD) === Px.ADD) {
          const Zx = xx.getInstanceType(fx, zx, bx);
          ax || (ax = xx.createInstanceOfType(Zx)), sx.addRef(gx, ax, ax !== Ux || px === Px.DELETE_AND_ADD && ax === Ux)
        }
      } else {
        const gx = (Nx = Object.keys(bx)[0], Yp[Nx]),
          Zx = dp.number(fx, zx);
        null !== xx.resyncVisited && function(xx, px) {
          const gx = xx.resyncVisited;
          gx.has(px) || gx.set(px, new Set)
        }(xx, Zx);
        const wx = sx.refs.has(Zx) ? Ux || sx.refs.get(Zx) : gx.constructor.initializeForDecoder();
        if (ax = wx.clone(!0), ax[Ix] = Object.values(bx)[0], Ux) {
          let xx = Ux[Fx];
          if (void 0 !== xx && Zx !== xx) {
            (px & Px.DELETE) !== Px.DELETE && sx.removeRef(xx);
            const gx = Ux.entries();
            let Zx;
            for (;
              (Zx = gx.next()) && !Zx.done;) {
              const [px, gx] = Zx.value;
              "object" === typeof gx && (xx = gx[Fx]), kx?.push({
                ref: Ux,
                refId: xx,
                op: Px.DELETE,
                field: px,
                value: void 0,
                previousValue: gx
              })
            }
          }
        }
        sx.addRef(Zx, ax, wx !== Ux || px === Px.DELETE_AND_ADD && wx === Ux)
      }
      var Nx;
      return ax
    }
    const Eg = function(xx, px, gx, Zx, Px) {
        const Ux = px[gx.offset++],
          bx = Zx.constructor[Symbol.metadata],
          Fx = Ux >> 6 << 6,
          fx = Ux % (Fx || 255),
          zx = bx[fx];
        if (void 0 === zx) return console.warn("@colyseus/schema: field not defined at", {
          index: fx,
          ref: Zx.constructor.name,
          metadata: bx
        }), -1;
        const kx = !0 === zx.deprecated,
          sx = kx ? void 0 : Zx[ax](fx),
          wx = mg(xx, Fx, Zx, fx, sx, zx.type, px, gx, Px);
        kx || (null !== wx && void 0 !== wx && (Zx[zx.name] = wx), sx !== wx && Px?.push({
          ref: Zx,
          refId: xx.currentRefId,
          op: Fx,
          field: zx.name,
          value: wx,
          previousValue: sx
        }))
      },
      jg = function(xx, px, gx, Zx, Ux) {
        const bx = Zx[cx] ?? Zx,
          Fx = px[gx.offset++];
        if (Fx === Px.CLEAR) return xx.removeChildRefs(bx, Ux), void bx.clear();
        const fx = dp.number(px, gx),
          zx = bx[Ix],
          kx = bx.constructor.COLLECTION_KIND;
        let sx;
        (Fx & Px.ADD) === Px.ADD ? kx === Gg ? (sx = dp.string(px, gx), bx.setIndex(fx, sx)) : sx = fx : sx = bx.getIndex(fx);
        const wx = bx[ax](fx),
          Nx = mg(xx, Fx, Zx, fx, wx, zx, px, gx, Ux);
        if (null !== xx.resyncVisited && Og(xx, Zx, Fx, sx, wx, Nx, Ux), null !== Nx && void 0 !== Nx) switch (kx) {
          case Gg:
            bx.$items.set(sx, Nx);
            break;
          case Sg:
            bx.$setAt(fx, Nx, null !== xx.resyncVisited && Fx === Px.ADD ? Px.REPLACE : Fx);
            break;
          case ug:
          case ig:
          case rg:
            bx.$items.has(fx) || (bx.$items.set(fx, Nx), "number" === typeof bx.$refId && fx >= bx.$refId && (bx.$refId = fx + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${bx.constructor?.name} \u2014 item at index ${fx} was not stored.`)
        }
        wx !== Nx && Ux?.push({
          ref: Zx,
          refId: xx.currentRefId,
          op: Fx,
          dynamicIndex: sx,
          value: Nx,
          previousValue: wx
        })
      },
      Rg = function(xx, px, gx, Zx, Ux) {
        const bx = Zx[cx] ?? Zx;
        let Fx, fx = px[gx.offset++];
        if (fx === Px.CLEAR) return xx.removeChildRefs(bx, Ux), void bx.clear();
        if (fx === Px.REVERSE) return void bx.items.reverse();
        if (fx === Px.DELETE_BY_REFID) {
          const fx = dp.number(px, gx),
            zx = xx.root.refs.get(fx);
          if (void 0 === zx) return;
          if (xx.root.removeRef(fx), Fx = bx.findIndex((xx => xx === zx)), -1 === Fx) return;
          return bx[wx](Fx), void Ux?.push({
            ref: Zx,
            refId: xx.currentRefId,
            op: Px.DELETE,
            dynamicIndex: Fx,
            value: void 0,
            previousValue: zx
          })
        }
        if (fx === Px.ADD_BY_REFID) {
          const Zx = dp.number(px, gx),
            Px = xx.root.refs.get(Zx);
          Px && (Fx = bx.findIndex((xx => xx === Px))), -1 !== Fx && void 0 !== Fx || (Fx = bx.length)
        } else Fx = dp.number(px, gx);
        const zx = bx[Ix];
        let kx = Fx;
        const sx = bx.items[Fx],
          ax = mg(xx, fx, Zx, Fx, sx, zx, px, gx, Ux);
        null !== xx.resyncVisited && Og(xx, Zx, fx, Fx, sx, ax, Ux), null !== ax && void 0 !== ax && ax !== sx && bx.$setAt(Fx, ax, null !== xx.resyncVisited && fx === Px.ADD ? Px.REPLACE : fx), sx !== ax && Ux?.push({
          ref: Zx,
          refId: xx.currentRefId,
          op: fx,
          dynamicIndex: kx,
          value: ax,
          previousValue: sx
        })
      };
    class Ag extends Error {}

    function xZ(xx, px, gx, Zx) {
      if (!(xx instanceof px)) throw new Ag(`a '${px.name}' was expected, but '${xx&&xx.constructor.name}' was provided in ${gx.constructor.name}#${Zx}`)
    }
    const pZ = (xx, px) => {
        const gx = xx.toString(),
          Zx = px.toString();
        return gx < Zx ? -1 : gx > Zx ? 1 : 0
      },
      gZ = {
        get: (xx, px) => "symbol" === typeof px || isNaN(px) ? Reflect.get(xx, px) : xx.items[px],
        set: (xx, px, gx) => {
          if ("symbol" !== typeof px && !isNaN(px)) {
            if (void 0 === gx || null === gx) xx.$deleteAt(px);
            else {
              let Zx;
              if (gx[lx]) {
                xZ(gx, xx[Ix], xx, px);
                const Ux = xx.items[px];
                xx.isMovingItems ? (Zx = xx.$wireIndex(Number(px)), void 0 !== Ux ? gx[lx].isNew ? xx[lx].indexedOperation(Zx, Px.MOVE_AND_ADD) : (xx[lx].getChange(Zx) & Px.DELETE) === Px.DELETE ? xx[lx].indexedOperation(Zx, Px.DELETE_AND_MOVE) : xx[lx].indexedOperation(Zx, Px.MOVE) : gx[lx].isNew && xx[lx].indexedOperation(Zx, Px.ADD), gx[lx].setParent(xx, xx[lx].root, Zx)) : Zx = xx.$changeAt(Number(px), gx), void 0 !== Ux && Ux[lx].root?.remove(Ux[lx])
              } else Zx = xx.$changeAt(Number(px), gx);
              xx.items[px] = gx, void 0 !== Zx && (xx.tmpItems[Zx] = gx)
            }
            return !0
          }
          return Reflect.set(xx, px, gx)
        },
        deleteProperty: (xx, px) => ("number" === typeof px ? xx.$deleteAt(px) : delete xx[px], !0),
        has: (xx, px) => "symbol" === typeof px || isNaN(Number(px)) ? Reflect.has(xx, px) : Reflect.has(xx.items, px)
      };
    class ZZ {
      [lx];
      [Fx];
      [cx];
      [Ix];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[zx] = tg;
      static[kx] = Rg;
      static COLLECTION_KIND = Sg;
      static[sx](xx, px, gx) {
        if (!gx) return !0;
        const Zx = xx[cx] ?? xx;
        return "string" === typeof Zx[Ix] || gx.isChangeTreeVisible(Zx.tmpItems[px]?.[lx])
      }
      static is(xx) {
        return Array.isArray(xx) || void 0 !== xx.array
      }
      static from(xx) {
        return new ZZ(...Array.from(xx))
      }
      constructor() {
        this[Ix] = void 0, this[cx] = this;
        const xx = new Proxy(this, gZ);
        return Object.defineProperty(this, lx, {
          value: new eg(xx, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), xx
      }
      static initializeForDecoder() {
        const xx = Object.create(ZZ.prototype);
        xx.items = [], xx.isMovingItems = !1, xx._needsCompaction = !1, xx[Ix] = void 0, xx[cx] = xx;
        const px = new Proxy(xx, gZ);
        return yg(xx, px), px
      }
      set length(xx) {
        0 === xx ? this.clear() : xx < this.items.length ? this.splice(xx, this.length - xx) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[lx].pause()
      }
      resumeTracking() {
        this[lx].resume()
      }
      untracked(xx) {
        return this[lx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[lx].paused
      }
      push() {
        const xx = this[cx],
          px = xx.items,
          gx = xx.tmpItems,
          Zx = xx[lx],
          Ux = xx[Ix];
        let bx = gx.length;
        for (let Fx = 0, fx = arguments.length; Fx < fx; Fx++, bx++) {
          const fx = Fx < 0 || arguments.length <= Fx ? void 0 : arguments[Fx];
          if (void 0 === fx || null === fx) return;
          "object" === typeof fx && Ux && xZ(fx, Ux, xx, Fx), Zx.indexedOperation(bx, Px.ADD), px.push(fx), gx.push(fx), fx[lx]?.setParent(this, Zx.root, bx)
        }
        return bx
      }
      pop() {
        const xx = this[cx],
          px = xx.tmpItems,
          gx = xx.deletedIndexes;
        let Zx = -1;
        for (let Ux = px.length - 1; Ux >= 0; Ux--)
          if (!0 !== gx[Ux]) {
            Zx = Ux;
            break
          } if (Zx < 0) return;
        const Px = xx.$isUnsentAdd(Zx);
        return xx[lx].delete(Zx), Px ? xx.$cancelAdd(Zx) : gx[Zx] = !0, xx.items.pop()
      }
      at(xx) {
        return xx < 0 && (xx += this.length), this.items[xx]
      }
      $wireIndex(xx) {
        const px = this.deletedIndexes;
        if (0 === px.length) return xx;
        const gx = this.tmpItems;
        let Zx = 0;
        for (let Px = 0; Px < gx.length; Px++)
          if (!0 !== px[Px]) {
            if (Zx === xx) return Px;
            Zx++
          } return gx.length + (xx - Zx)
      }
      $isUnsentAdd(xx) {
        const px = this[lx];
        return 0 === (576 & px.flags) && !px.paused && "string" !== typeof this[Ix] && px.operationAt(xx) === Px.ADD
      }
      $cancelAdd(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gx = this[lx],
          Zx = this.tmpItems[xx];
        this.tmpItems.splice(xx, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(xx, 1), gx.removeAt(xx, 1);
        const Px = Zx?.[lx];
        void 0 !== Px && void 0 === Px.root && Px.removeParent(this), px && this.$reindexChildren(xx)
      }
      $reindexChildren(xx, px) {
        if (!this[lx].hasFilteredFields) return;
        if ("string" === typeof this[Ix]) return;
        const gx = this.tmpItems,
          Zx = gx.length;
        if (void 0 !== px)
          for (; xx < Zx && gx[xx] === px[xx];) xx++;
        for (let Px = xx; Px < Zx; Px++) gx[Px]?.[lx]?.setParentIndex(this, Px)
      }
      $changeAt(xx, px) {
        if (void 0 === px || null === px) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[xx] === px) return;
        const gx = void 0 !== this.items[xx] ? "object" === typeof px ? Px.DELETE_AND_ADD : Px.REPLACE : Px.ADD,
          Zx = this.$wireIndex(xx),
          Ux = this[lx];
        return Ux.change(Zx, gx), px[lx]?.setParent(this, Ux.root, Zx), Zx
      }
      $deleteAt(xx, px) {
        this[lx].delete(this.$wireIndex(xx), px)
      }
      $setAt(xx, px, gx) {
        gx === Px.ADD && void 0 !== this.items[xx] ? this.items.splice(xx, 0, px) : gx === Px.DELETE_AND_MOVE ? (this.items.splice(xx, 1), this.items[xx] = px) : (xx > this.items.length && (this._needsCompaction = !0), this.items[xx] = px)
      }
      clear() {
        const xx = this[cx];
        if (0 === xx.items.length) return;
        const px = xx[lx];
        px.forEachChild(((xx, gx) => {
          px.root?.remove(xx)
        })), px.discard(), px.operation(Px.CLEAR), xx.items.length = 0, xx.tmpItems.length = 0
      } [dx]() {
        const xx = this[cx] ?? this,
          px = xx[lx];
        if (px.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const gx = xx.items;
        for (let Zx = 0; Zx < gx.length; Zx++) gx[Zx]?.[dx]?.();
        xx.items.length = 0, xx.tmpItems.length = 0, xx.deletedIndexes.length = 0, px.recycle(), xx[Fx] = void 0
      }
      concat() {
        return new ZZ(...this.items.concat(...arguments))
      }
      join(xx) {
        return this.items.join(xx)
      }
      reverse() {
        const xx = this[cx],
          px = xx[lx];
        if (px.has() || xx.deletedIndexes.length > 0) {
          const px = xx.items.slice().reverse();
          return this.clear(), this.push(...px), this
        }
        return px.operation(Px.REVERSE), xx.items.reverse(), xx.tmpItems.reverse(), xx.$reindexChildren(0), this
      }
      shift() {
        const xx = this[cx],
          px = xx.items;
        if (0 === px.length) return;
        const gx = xx[lx],
          Zx = xx.deletedIndexes;
        let Ux = 0;
        for (; !0 === Zx[Ux];) Ux++;
        const bx = xx.$isUnsentAdd(Ux);
        return gx.delete(Ux, Px.DELETE), bx ? xx.$cancelAdd(Ux) : Zx[Ux] = !0, px.shift()
      }
      slice(xx, px) {
        const gx = new ZZ;
        return gx.push(...this.items.slice(xx, px)), gx
      }
      sort() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ;
        const px = this[cx];
        px.isMovingItems = !0;
        const gx = px[lx];
        return px.items.sort(xx).forEach(((xx, px) => gx.change(px, Px.REPLACE))), px.tmpItems.sort(xx), px.$reindexChildren(0), px.isMovingItems = !1, this
      }
      splice(xx, px) {
        const gx = this[cx],
          Zx = gx[lx],
          Ux = gx.items,
          bx = gx.tmpItems,
          Fx = gx.deletedIndexes,
          fx = Ux.length,
          zx = bx.length;
        for (var kx = arguments.length, sx = new Array(kx > 2 ? kx - 2 : 0), ax = 2; ax < kx; ax++) sx[ax - 2] = arguments[ax];
        const wx = sx.length,
          Nx = [];
        for (let Px = 0; Px < zx; Px++) !0 !== Fx[Px] && Nx.push(Px);
        let Ix;
        if (fx > xx) {
          void 0 === px && (px = fx - xx);
          for (let Ux = xx; Ux < xx + px; Ux++) {
            const xx = Nx[Ux],
              px = gx.$isUnsentAdd(xx);
            Zx.delete(xx, Px.DELETE), px ? (Ix ??= []).push(xx) : Fx[xx] = !0
          }
        } else px = 0;
        if (wx > 0) {
          const Ux = Nx[xx] ?? fx,
            zx = Math.min(wx, px);
          for (let xx = 0; xx < zx; xx++) {
            const px = Ux + xx;
            let gx;
            const fx = void 0 !== Ix ? Ix.indexOf(px) : -1; - 1 !== fx ? (Ix.splice(fx, 1), gx = Px.ADD) : gx = Fx[px] ? Px.DELETE_AND_ADD : Px.ADD, Zx.indexedOperation(px, gx), bx[px] = sx[xx], Fx[px] = !1, sx[xx][lx]?.setParent(this, Zx.root, px)
          }
          const kx = wx - zx;
          if (kx > 0) {
            const xx = Ux + zx;
            Zx.insertAt(xx, kx);
            for (let px = 0; px < kx; px++) sx[zx + px][lx]?.setParent(this, Zx.root, xx + px);
            Fx.length > 0 && Fx.splice(xx, 0, ...new Array(kx).fill(!1)), bx.splice(xx, 0, ...sx.slice(zx)), gx.$reindexChildren(xx + kx)
          }
        }
        if (void 0 !== Ix && Ix.length > 0) {
          for (let xx = Ix.length - 1; xx >= 0; xx--) gx.$cancelAdd(Ix[xx], !1);
          gx.$reindexChildren(Ix[0])
        }
        return Zx.root?.enqueueChangeTree(Zx), Ux.splice(xx, px, ...sx)
      }
      unshift() {
        const xx = this[cx],
          px = xx[lx];
        px.unshift(arguments.length);
        for (let Zx = 0; Zx < arguments.length; Zx++)(Zx < 0 || arguments.length <= Zx ? void 0 : arguments[Zx])?.[lx]?.setParent(this, px.root, Zx);
        const gx = xx.deletedIndexes;
        return gx.length > 0 && gx.unshift(...new Array(arguments.length).fill(!1)), xx.tmpItems.unshift(...arguments), xx.$reindexChildren(arguments.length), xx.items.unshift(...arguments)
      }
      indexOf(xx, px) {
        return this.items.indexOf(xx, px)
      }
      lastIndexOf(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(xx, px)
      }
      every(xx, px) {
        return this.items.every(xx, px)
      }
      some(xx, px) {
        return this.items.some(xx, px)
      }
      forEach(xx, px) {
        return this.items.forEach(xx, px)
      }
      map(xx, px) {
        return this.items.map(xx, px)
      }
      filter(xx, px) {
        return this.items.filter(xx, px)
      }
      reduce(xx, px) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(xx, px) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(xx, px) {
        return this.items.find(xx, px)
      }
      findIndex(xx, px) {
        return this.items.findIndex(xx, px)
      }
      fill(xx, px, gx) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(xx, px, gx) {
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
        return ZZ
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
      includes(xx, px) {
        return this.items.includes(xx, px)
      }
      flatMap(xx, px) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(xx) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(xx, px) {
        const gx = this.items.slice();
        return xx < 0 && (xx += this.length), gx[xx] = px, new ZZ(...gx)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(xx) {
        return this.items.slice().sort(xx)
      }
      toSpliced(xx, px) {
        for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px];
        const Ux = this.items.slice();
        return Ux.splice.apply(Ux, arguments), Ux
      }
      shuffle() {
        return this.move((xx => {
          let px = this.items.length;
          for (; 0 != px;) {
            let xx = Math.floor(Math.random() * px);
            px--, [this[px], this[xx]] = [this[xx], this[px]]
          }
        }))
      }
      move(xx) {
        return this.isMovingItems = !0, xx(this), this.isMovingItems = !1, this
      } [ax](xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this[cx] ?? this;
        return px || gx.deletedIndexes[xx] ? gx.items[xx] : gx.tmpItems[xx] || gx.items[xx]
      } [wx](xx) {
        const px = this[cx] ?? this;
        px.items[xx] = void 0, px._needsCompaction = !0
      } [vx]() {
        const xx = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, xx), this.deletedIndexes.length = 0)
      } [Yx]() {
        const xx = this[cx] ?? this;
        xx._needsCompaction && (xx._needsCompaction = !1, xx.items = xx.items.filter((xx => void 0 !== xx)))
      } [Nx](xx, px, gx) {
        const Zx = this[cx] ?? this,
          Px = Zx.items;
        let Ux = !1;
        for (let bx = 0; bx < Px.length; bx++) {
          const Fx = Px[bx];
          xx.has(bx) ? gx(Fx) : (Ux = !0, px(Fx, bx), Zx[wx](bx))
        }
        Ux && Zx[Yx]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((xx => "function" === typeof xx.toJSON ? xx.toJSON() : xx))
      }
      clone(xx) {
        let px;
        return xx ? (px = new ZZ, px.push(...this.items)) : px = new ZZ(...this.map((xx => xx[lx] ? xx.clone() : xx))), px
      }
    }
    hp("array", {
      constructor: ZZ
    });
    class PZ {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(xx) {
        const px = this.indexByKey[xx];
        return void 0 === px ? void 0 : px
      }
      assign(xx) {
        const px = this.nextIndex++;
        return this.indexByKey[xx] = px, this.keyByIndex.set(px, xx), px
      }
      snapshot(xx, px) {
        (this.snapshots ??= new Map).set(xx, px)
      }
      forgetSnapshot(xx) {
        this.snapshots?.delete(xx)
      }
      snapshotAt(xx) {
        return this.snapshots?.get(xx)
      }
      setIndex(xx, px) {
        this.keyByIndex.set(xx, px), this.indexByKey[px] = xx
      }
      keyOf(xx) {
        return this.keyByIndex.get(xx)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [xx] of this.snapshots) {
            const px = this.keyByIndex.get(xx);
            void 0 !== px && (delete this.indexByKey[px], this.keyByIndex.delete(xx))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class UZ {
      [lx];
      [Fx];
      childType;
      [Ix];
      $items = new Map;
      journal = new PZ;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= Lp()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= Lp()).priority = xx
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[zx] = Qg;
      static[kx] = jg;
      static COLLECTION_KIND = Gg;
      static[sx](xx, px, gx) {
        if (!gx || "string" === typeof xx[Ix]) return !0;
        const Zx = xx[ax](px) ?? xx.journal.snapshotAt(px);
        return gx.isChangeTreeVisible(Zx[lx])
      }
      static is(xx) {
        return void 0 !== xx.map
      }
      constructor(xx) {
        if (Object.defineProperty(this, lx, {
            value: new eg(this),
            enumerable: !1,
            writable: !0
          }), this[Ix] = void 0, xx)
          if (xx instanceof Map || xx instanceof UZ) xx.forEach(((xx, px) => this.set(px, xx)));
          else
            for (const px in xx) this.set(px, xx[px])
      }
      static initializeForDecoder() {
        const xx = Object.create(UZ.prototype);
        return xx.$items = new Map, xx.journal = new PZ, xx[Ix] = void 0, yg(xx), xx
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return UZ
      }
      set(xx, px) {
        if (void 0 === px || null === px) throw new Error(`MapSchema#set('${xx}', ${px}): trying to set ${px} value on '${xx}'.`);
        "object" === typeof px && this[Ix] && xZ(px, this[Ix], this, xx), xx = xx.toString();
        const gx = this[lx],
          Zx = void 0 !== px[lx],
          Ux = this.journal;
        let bx, Fx = Ux.indexOf(xx);
        if (void 0 !== Fx) {
          bx = Px.REPLACE;
          const gx = this.$items.get(xx);
          if (gx === px) return;
          Zx && (bx = Px.DELETE_AND_ADD, void 0 !== gx && gx[lx].root?.remove(gx[lx])), void 0 !== Ux.snapshotAt(Fx) && Ux.forgetSnapshot(Fx)
        } else Fx = Ux.assign(xx), bx = Px.ADD;
        return this.$items.set(xx, px), bx === Px.ADD && gx.isStreamCollection ? void 0 !== gx.root && Cp(this, gx.root, Fx) : gx.change(Fx, bx), Zx && px[lx].setParent(this, gx.root, Fx), this
      }
      get(xx) {
        return this.$items.get(xx)
      }
      getOrInsert(xx, px) {
        return this.$items.has(xx) ? this.$items.get(xx) : (this.set(xx, px), px)
      }
      getOrInsertComputed(xx, px) {
        if (this.$items.has(xx)) return this.$items.get(xx);
        const gx = px(xx);
        return this.set(xx, gx), gx
      }
      delete(xx) {
        if (!this.$items.has(xx)) return !1;
        const px = this.journal.indexOf(xx),
          gx = this.$items.get(xx),
          Zx = this[lx];
        if (Zx.isStreamCollection) {
          const Px = Zx.root;
          let Ux = !1;
          return void 0 !== Px && (Ux = Hp(this, Px, this[Fx], px)), void 0 !== gx?.[lx] && Px?.remove(gx[lx]), this.$items.delete(xx), Ux || this.journal.snapshot(px, gx), !0
        }
        return this.journal.snapshot(px, gx), Zx.delete(px), this.$items.delete(xx)
      }
      clear() {
        const xx = this[lx];
        xx.discard(), xx.forEachChild(((px, gx) => {
          xx.root?.remove(px)
        })), this.journal.reset(), this.$items.clear(), xx.operation(Px.CLEAR)
      } [dx]() {
        const xx = this[lx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[dx]?.())), this.$items.clear(), this.journal.reset(), xx.recycle(), this[Fx] = void 0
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
        this[lx].pause()
      }
      resumeTracking() {
        this[lx].resume()
      }
      untracked(xx) {
        return this[lx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[lx].paused
      }
      setIndex(xx, px) {
        this.journal.setIndex(xx, px)
      }
      getIndex(xx) {
        return this.journal.keyOf(xx)
      } [ax](xx) {
        const px = this.journal.keyOf(xx);
        return void 0 !== px ? this.$items.get(px) : void 0
      } [wx](xx) {
        const px = this.journal.keyOf(xx);
        void 0 !== px && (this.$items.delete(px), this.journal.keyByIndex.delete(xx))
      } [Nx](xx, px, gx) {
        let Zx = null;
        if (this.$items.forEach(((Px, Ux) => {
            xx.has(Ux) ? gx(Px) : ((Zx ??= new Set).add(Ux), px(Px, Ux))
          })), null !== Zx) {
          Zx.forEach((xx => {
            this.$items.delete(xx), delete this.journal.indexByKey[xx]
          }));
          const xx = [];
          this.journal.keyByIndex.forEach(((px, gx) => {
            Zx.has(px) && xx.push(gx)
          }));
          for (let px = 0; px < xx.length; px++) this.journal.keyByIndex.delete(xx[px])
        }
      } [vx]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(xx) {
        yp(this, xx)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (xx => {
          let [px, gx] = xx;
          return [px, "function" === typeof gx.toJSON ? gx.toJSON() : gx]
        })))
      }
      clone(xx) {
        let px;
        return xx ? px = Object.assign(new UZ, this) : (px = new UZ, this.forEach(((xx, gx) => {
          xx[lx] ? px.set(gx, xx.clone()) : px.set(gx, xx)
        }))), px
      }
    }
    hp("map", {
      constructor: UZ
    });
    class bZ {
      [lx];
      [Fx];
      [Ix];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= Lp()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= Lp()).priority = xx
      }
      static[zx] = Kg;
      static[kx] = jg;
      static COLLECTION_KIND = ig;
      static[sx](xx, px, gx) {
        return !gx || "string" === typeof xx[Ix] || gx.isChangeTreeVisible((xx[ax](px) ?? xx.deletedItems[px])[lx])
      }
      static is(xx) {
        return void 0 !== xx.collection
      }
      constructor(xx) {
        Object.defineProperty(this, lx, {
          value: new eg(this),
          enumerable: !1,
          writable: !0
        }), this[Ix] = void 0, xx && xx.forEach((xx => this.add(xx)))
      }
      static initializeForDecoder() {
        const xx = Object.create(bZ.prototype);
        return xx.$items = new Map, xx.deletedItems = {}, xx.$refId = 0, xx[Ix] = void 0, yg(xx), xx
      }
      add(xx) {
        const px = this.$refId++,
          gx = this[lx];
        return this.$items.set(px, xx), gx.isStreamCollection ? void 0 !== gx.root && Cp(this, gx.root, px) : gx.change(px), void 0 !== xx[lx] && xx[lx].setParent(this, gx.root, px), px
      }
      at(xx) {
        const px = Array.from(this.$items.keys())[xx];
        return this.$items.get(px)
      }
      entries() {
        return this.$items.entries()
      }
      delete(xx) {
        const px = this.$items.entries();
        let gx, Zx;
        for (;
          (Zx = px.next()) && !Zx.done;)
          if (xx === Zx.value[1]) {
            gx = Zx.value[0];
            break
          } if (void 0 === gx) return !1;
        const Px = this[lx];
        if (Px.isStreamCollection) {
          const xx = Px.root,
            px = this.$items.get(gx);
          return void 0 !== xx && Hp(this, xx, this[Fx], gx), void 0 !== px?.[lx] && xx?.remove(px[lx]), this.deletedItems[gx] = px, this.$items.delete(gx)
        }
        return this.deletedItems[gx] = Px.delete(gx), this.$items.delete(gx)
      }
      clear() {
        const xx = this[lx];
        xx.discard(), xx.forEachChild(((px, gx) => {
          xx.root?.remove(px)
        })), this.$items.clear(), xx.operation(Px.CLEAR)
      } [dx]() {
        const xx = this[lx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[dx]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, xx.recycle(), this[Fx] = void 0
      }
      has(xx) {
        return Array.from(this.$items.values()).some((px => px === xx))
      }
      forEach(xx) {
        this.$items.forEach(((px, gx, Zx) => xx(px, gx, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[lx].pause()
      }
      resumeTracking() {
        this[lx].resume()
      }
      untracked(xx) {
        return this[lx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[lx].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(xx, px) {}
      getIndex(xx) {
        return xx
      } [ax](xx) {
        return this.$items.get(xx)
      } [wx](xx) {
        this.$items.delete(xx)
      } [Nx](xx, px, gx) {
        let Zx = null;
        if (this.$items.forEach(((Px, Ux) => {
            xx.has(Ux) ? gx(Px) : ((Zx ??= []).push(Ux), px(Px, Ux))
          })), null !== Zx)
          for (let Px = 0; Px < Zx.length; Px++) this[wx](Zx[Px])
      } [vx]() {
        for (const xx in this.deletedItems) delete this.deletedItems[xx]
      }
      _dropView(xx) {
        yp(this, xx)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach(((px, gx) => {
          xx.push("function" === typeof px.toJSON ? px.toJSON() : px)
        })), xx
      }
      clone(xx) {
        let px;
        return xx ? px = Object.assign(new bZ, this) : (px = new bZ, this.forEach((xx => {
          xx[lx] ? px.add(xx.clone()) : px.add(xx)
        }))), px
      }
    }
    hp("collection", {
      constructor: bZ
    });
    class FZ {
      [lx];
      [Fx];
      [Ix];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= Lp()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= Lp()).priority = xx
      }
      static[zx] = Kg;
      static[kx] = jg;
      static COLLECTION_KIND = ug;
      static[sx](xx, px, gx) {
        return !gx || "string" === typeof xx[Ix] || gx.isVisible((xx[ax](px) ?? xx.deletedItems[px])[lx])
      }
      static is(xx) {
        return void 0 !== xx.set
      }
      constructor(xx) {
        Object.defineProperty(this, lx, {
          value: new eg(this),
          enumerable: !1,
          writable: !0
        }), this[Ix] = void 0, xx && xx.forEach((xx => this.add(xx)))
      }
      static initializeForDecoder() {
        const xx = Object.create(FZ.prototype);
        return xx.$items = new Map, xx.deletedItems = {}, xx.$refId = 0, xx[Ix] = void 0, yg(xx), xx
      }
      add(xx) {
        if (this.has(xx)) return !1;
        const px = this.$refId++,
          gx = this[lx];
        return this.$items.set(px, xx), gx.isStreamCollection ? void 0 !== gx.root && Cp(this, gx.root, px) : gx.change(px, Px.ADD), void 0 !== xx[lx] && xx[lx].setParent(this, gx.root, px), px
      }
      entries() {
        return this.$items.entries()
      }
      delete(xx) {
        const px = this.$items.entries();
        let gx, Zx;
        for (;
          (Zx = px.next()) && !Zx.done;)
          if (xx === Zx.value[1]) {
            gx = Zx.value[0];
            break
          } if (void 0 === gx) return !1;
        const Px = this[lx];
        if (Px.isStreamCollection) {
          const xx = Px.root,
            px = this.$items.get(gx);
          return void 0 !== xx && Hp(this, xx, this[Fx], gx), void 0 !== px?.[lx] && xx?.remove(px[lx]), this.deletedItems[gx] = px, this.$items.delete(gx)
        }
        return this.deletedItems[gx] = Px.delete(gx), this.$items.delete(gx)
      }
      clear() {
        const xx = this[lx];
        xx.discard(), this.$items.clear(), xx.operation(Px.CLEAR)
      } [dx]() {
        const xx = this[lx];
        if (xx.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((xx => xx?.[dx]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, xx.recycle(), this[Fx] = void 0
      }
      has(xx) {
        const px = this.$items.values();
        let gx, Zx = !1;
        for (;
          (gx = px.next()) && !gx.done;)
          if (xx === gx.value) {
            Zx = !0;
            break
          } return Zx
      }
      forEach(xx) {
        this.$items.forEach(((px, gx, Zx) => xx(px, gx, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[lx].pause()
      }
      resumeTracking() {
        this[lx].resume()
      }
      untracked(xx) {
        return this[lx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[lx].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(xx, px) {}
      getIndex(xx) {
        return xx
      } [ax](xx) {
        return this.$items.get(xx)
      } [wx](xx) {
        this.$items.delete(xx)
      } [Nx](xx, px, gx) {
        let Zx = null;
        if (this.$items.forEach(((Px, Ux) => {
            xx.has(Ux) ? gx(Px) : ((Zx ??= []).push(Ux), px(Px, Ux))
          })), null !== Zx)
          for (let Px = 0; Px < Zx.length; Px++) this[wx](Zx[Px])
      } [vx]() {
        for (const xx in this.deletedItems) delete this.deletedItems[xx]
      }
      _dropView(xx) {
        yp(this, xx)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach(((px, gx) => {
          xx.push("function" === typeof px.toJSON ? px.toJSON() : px)
        })), xx
      }
      clone(xx) {
        let px;
        return xx ? px = Object.assign(new FZ, this) : (px = new FZ, this.forEach((xx => {
          xx[lx] ? px.add(xx.clone()) : px.add(xx)
        }))), px
      }
    }
    hp("set", {
      constructor: FZ
    });
    class fZ {
      [lx];
      [Fx];
      [Ix];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(xx) {
        (this._stream ??= Lp()).maxPerTick = xx
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(xx) {
        (this._stream ??= Lp()).priority = xx
      }
      static $isStream = !0;
      static[zx] = Kg;
      static[kx] = jg;
      static COLLECTION_KIND = rg;
      static[sx](xx, px, gx) {
        if (!gx) return !0;
        const Zx = xx[ax](px);
        return void 0 !== Zx && gx.isVisible(Zx[lx])
      }
      static is(xx) {
        return xx && void 0 !== xx.stream
      }
      constructor() {
        Object.defineProperty(this, lx, {
          value: new eg(this),
          enumerable: !1,
          writable: !0
        }), this[Ix] = void 0
      }
      static initializeForDecoder() {
        const xx = Object.create(fZ.prototype);
        return xx.$items = new Map, xx.$nextPosition = 0, xx._itemIndex = new Map, xx[Ix] = void 0, yg(xx), xx
      }
      add(xx) {
        if (this._itemIndex.has(xx)) return -1;
        const px = this.$nextPosition++;
        this.$items.set(px, xx), this._itemIndex.set(xx, px);
        const gx = this[lx].root;
        return void 0 !== xx[lx] && xx[lx].setParent(this, gx, px), void 0 !== gx && Cp(this, gx, px), px
      }
      remove(xx) {
        const px = this._itemIndex.get(xx);
        if (void 0 === px) return !1;
        this._itemIndex.delete(xx), this.$items.delete(px);
        const gx = this[lx].root;
        return void 0 !== gx && (Hp(this, gx, this[Fx], px), void 0 !== xx[lx] && gx.remove(xx[lx])), !0
      }
      has(xx) {
        return this._itemIndex.has(xx)
      }
      clear() {
        const xx = this[lx].root;
        if (void 0 !== xx) {
          ! function(xx, px, gx) {
            const Zx = xx._stream;
            if (void 0 !== Zx) {
              Zx.broadcastPending.clear();
              for (const xx of Zx.sentBroadcast) Zx.broadcastDeletes.add(xx);
              Zx.sentBroadcast.clear(), px.forEachActiveView((xx => {
                Zx.pendingByView.get(xx.id)?.clear();
                const px = Zx.sentByView.get(xx.id);
                if (void 0 !== px && px.size > 0) {
                  let Zx = xx.changes.get(gx);
                  void 0 === Zx && (Zx = new Map, xx.changes.set(gx, Zx));
                  for (const xx of px) Zx.set(xx, Px.DELETE);
                  px.clear()
                }
              }))
            }
          }(this, xx, this[Fx]);
          for (const px of this.$items.values()) void 0 !== px[lx] && xx.remove(px[lx])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(xx) {
        for (const [px, gx] of this.$items) xx(gx, px, this)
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
      setIndex(xx, px) {}
      getIndex(xx) {
        return xx
      } [ax](xx) {
        return this.$items.get(xx)
      } [wx](xx) {
        const px = this.$items.get(xx);
        void 0 !== px && (this._itemIndex.delete(px), this.$items.delete(xx))
      } [Nx]() {} [vx]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const xx = [];
        return this.forEach((px => {
          xx.push("function" === typeof px?.toJSON ? px.toJSON() : px)
        })), xx
      }
      clone(xx) {
        if (xx) {
          return Object.assign(new fZ, this)
        }
        const px = new fZ;
        return px.maxPerTick = this.maxPerTick, this.forEach((xx => {
          px.add("function" === typeof xx?.clone ? xx.clone() : xx)
        })), px
      }
      _dropView(xx) {
        yp(this, xx)
      }
      _unregister() {}
    }
    hp("stream", {
      constructor: fZ
    });
    class zZ {
      [hx] = !0;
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
        if (xx && "object" === typeof xx && void 0 !== xx.array) throw new Error(op);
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

    function kZ(xx) {
      return null != xx && !0 === xx[hx]
    }

    function sZ(xx) {
      return () => new zZ(xx)
    }

    function aZ(xx) {
      if (kZ(xx)) {
        const px = xx._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof px?`use the type name instead: t.array("${px}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return xx
    }

    function wZ(xx) {
      return new zZ({
        quantized: Jp(xx)
      })
    }
    const NZ = Object.freeze({
        string: sZ("string"),
        number: sZ("number"),
        boolean: sZ("boolean"),
        int8: sZ("int8"),
        uint8: sZ("uint8"),
        int16: sZ("int16"),
        uint16: sZ("uint16"),
        int32: sZ("int32"),
        uint32: sZ("uint32"),
        int64: sZ("int64"),
        uint64: sZ("uint64"),
        float32: sZ("float32"),
        float64: sZ("float64"),
        bigint64: sZ("bigint64"),
        biguint64: sZ("biguint64"),
        ref: xx => new zZ(xx),
        array: xx => new zZ({
          array: aZ(xx)
        }),
        map: xx => new zZ({
          map: aZ(xx)
        }),
        set: xx => new zZ({
          set: aZ(xx)
        }),
        collection: xx => new zZ({
          collection: aZ(xx)
        }),
        stream: xx => {
          const px = new zZ({
            stream: aZ(xx)
          });
          return px._stream = !0, px
        },
        quantized: wZ,
        angle: xx => wZ({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: xx?.bits ?? 16
        })
      }),
      lZ = -1;

    function IZ(xx) {
      return Op.register(xx), xx
    }

    function cZ() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lZ;
      return function(px, gx) {
        const Zx = mp.initialize(px.constructor);
        mp.setTag(Zx, gx, xx)
      }
    }

    function vZ(xx, px) {
      const gx = mp.initialize(xx.constructor);
      mp.setUnreliable(gx, px)
    }

    function dZ(xx, px) {
      const gx = mp.initialize(xx.constructor);
      mp.setPatchOnly(gx, px)
    }

    function YZ(xx, px) {
      const gx = mp.initialize(xx.constructor);
      mp.setFullStateOnly(gx, px)
    }

    function qZ(xx, px) {
      return function(gx, Zx) {
        const Px = gx.constructor;
        if (!xx) throw new Error(`${Px.name}: @type() reference provided for "${Zx}" is undefined. Make sure you don't have any circular dependencies.`);
        xx = Mp(xx, `${Px.name}.${Zx}`), Op.register(Px);
        const Ux = Object.getPrototypeOf(Px)[Symbol.metadata],
          bx = mp.initialize(Px);
        let Fx = bx[Zx];
        if (void 0 !== bx[Fx]) {
          if (bx[Fx].deprecated) return;
          if (void 0 !== bx[Fx].type) {
            const xx = new Error(`@colyseus/schema: Duplicate '${Zx}' definition on '${Px.name}'.\nCheck @type() annotation`);
            throw new Error(`${xx.message} ${xx.stack.split("\n")[4].trim()}`)
          }
        } else Fx = bx[Tx] ?? (Ux && Ux[Tx]) ?? -1, Fx++;
        if (px && px.manual) mp.addField(bx, Fx, Zx, xx, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: px,
            childType: gx
          } = Vp(xx);
          mp.addField(bx, Fx, Zx, xx, nZ(Zx, Fx, gx, px))
        }
        bx[nx][Zx] && Object.defineProperty(gx, Zx, bx[nx][Zx]), ("string" === typeof xx || Qp(xx)) && (bx[Lx] || Object.defineProperty(bx, Lx, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), bx[Lx][Fx] = "string" === typeof xx ? pp[xx] : tp(xx.quantized))
      }
    }
    const hZ = {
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

    function nZ(xx, px, gx, Zx) {
      let Ux;
      return Ux = Zx ? function(xx, px, gx, Zx) {
        const Ux = Zx.constructor === ZZ,
          bx = Zx.constructor === UZ;
        return function(xx) {
          const Zx = this[qx],
            Fx = Zx[px];
          if (xx !== Fx) {
            if (void 0 !== xx && null !== xx) {
              if (!Ux || xx instanceof ZZ)
                if (!bx || xx instanceof UZ) xx[Ix] = gx;
                else {
                  const px = new UZ;
                  if (px[Ix] = gx, xx instanceof Map) xx.forEach(((xx, gx) => px.set(gx, xx)));
                  else
                    for (const gx in xx) px.set(gx, xx[gx]);
                  xx = px
                }
              else {
                const px = new ZZ;
                px[Ix] = gx, px.push(...xx), xx = px
              }
              const Zx = this[lx],
                zx = this.constructor;
              void 0 !== Fx && null !== Fx && Fx[lx] ? (Zx.root?.remove(Fx[lx]), zx[fx](Zx, px, Px.DELETE_AND_ADD)) : zx[fx](Zx, px, Px.ADD), xx[lx]?.setParent(this, Zx.root, px)
            } else void 0 !== Fx && null !== Fx && this[lx].delete(px);
            Zx[px] = xx
          }
        }
      }(0, px, gx, Zx) : "string" === typeof gx ? function(xx, px, gx) {
        const Zx = hZ[gx],
          Ux = "string" === gx,
          bx = "boolean" === gx;
        return function(gx) {
          const Fx = this[qx],
            zx = Fx[px];
          if (gx !== zx) {
            if (void 0 !== gx && null !== gx) {
              if (!bx && void 0 !== Zx && typeof gx !== Zx && (!Ux || null !== gx)) {
                const px = gx && gx.constructor ? ` (${gx.constructor.name})` : "";
                throw new Ag(`a '${Zx}' was expected, but '${JSON.stringify(gx)}'${px} was provided in ${this.constructor.name}#${xx}`)
              }
              this.constructor[fx](this[lx], px, Px.ADD)
            } else void 0 !== zx && null !== zx && this[lx].delete(px);
            Fx[px] = gx
          }
        }
      }(xx, px, gx) : Qp(gx) ? function(xx, px, gx) {
        return function(Zx) {
          const Ux = this[qx],
            bx = Ux[px];
          if (void 0 !== Zx && null !== Zx) {
            if ("number" !== typeof Zx) throw new Ag(`a 'number' was expected, but '${JSON.stringify(Zx)}' was provided in ${this.constructor.name}#${xx}`);
            if ((Zx = Wp(gx, Kp(gx, Zx))) === bx) return;
            this.constructor[fx](this[lx], px, Px.ADD)
          } else {
            if (Zx === bx) return;
            void 0 !== bx && null !== bx && this[lx].delete(px)
          }
          Ux[px] = Zx
        }
      }(xx, px, gx.quantized) : function(xx, px, gx) {
        return function(Zx) {
          const Ux = this[qx],
            bx = Ux[px];
          if (Zx !== bx) {
            if (void 0 !== Zx && null !== Zx) {
              xZ(Zx, gx, this, xx);
              const Ux = this[lx],
                Fx = this.constructor;
              void 0 !== bx && null !== bx && bx[lx] ? (Ux.root?.remove(bx[lx]), Fx[fx](Ux, px, Px.DELETE_AND_ADD)) : Fx[fx](Ux, px, Px.ADD), Zx[lx]?.setParent(this, Ux.root, px)
            } else void 0 !== bx && null !== bx && this[lx].delete(px);
            Ux[px] = Zx
          }
        }
      }(xx, px, gx), {
        get: function() {
          return this[qx][px]
        },
        set: Ux,
        enumerable: !0,
        configurable: !0
      }
    }

    function oZ() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(px, gx) {
        const Zx = mp.initialize(px.constructor);
        mp.setDeprecated(Zx, gx), xx && (Zx[nx] ??= {}, Zx[nx][gx] = {
          get: function() {
            throw new Error(`${gx} is deprecated.`)
          },
          set: function(xx) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(px, gx, Zx[nx][gx]))
      }
    }
    let LZ = !1;

    function TZ(xx, px, gx) {
      LZ || (LZ = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Zx in px) qZ(px[Zx], gx)(xx.prototype, Zx);
      return xx
    }

    function CZ(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BZ;
      if (null == xx || "object" !== typeof xx) throw new Error(`schema(): first argument must be a fields object (got ${typeof xx}).`);
      const Zx = {},
        Px = {},
        Ux = {},
        bx = {},
        Fx = (xx, px) => {
          if (px.hasDefault)((xx, px) => {
            "function" === typeof px ? bx[xx] = px : px && "function" === typeof px.clone ? bx[xx] = () => px.clone() : Ux[xx] = px
          })(xx, px.default);
          else if (!px.optional) {
            const gx = function(xx) {
              if (xx && "object" === typeof xx) {
                if (void 0 !== xx.array) return () => new ZZ;
                if (void 0 !== xx.map) return () => new UZ;
                if (void 0 !== xx.set) return () => new FZ;
                if (void 0 !== xx.collection) return () => new bZ;
                if (void 0 !== xx.stream) return () => new fZ
              } else if ("function" === typeof xx && BZ.is(xx) && (!xx.prototype.initialize || 0 === xx.prototype.initialize.length)) return () => new xx
            }(px.type);
            gx && (bx[xx] = gx)
          }
        },
        fx = {},
        zx = [],
        kx = [],
        sx = {},
        ax = [],
        wx = [],
        Nx = {},
        lx = [];
      for (const qx in xx) {
        const gx = xx[qx],
          Ux = `schema(${px?`'${px}'`:""}): field '${qx}'`;
        if (kZ(gx)) {
          const xx = gx.toDefinition();
          if (xx.noSync) {
            if (void 0 !== xx.view || xx.unreliable || xx.patchOnly || xx.fullStateOnly || xx.stream) throw new Error(`${Ux} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Fx(qx, xx);
            continue
          }
          if (xx.patchOnly && xx.fullStateOnly) throw new Error(`${Ux} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const px = Mp(xx.type, Ux);
          if ("function" === typeof px && !BZ.is(px)) throw new Error(`${Ux} is a synced ref to non-Schema class '${px.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Zx[qx] = px, void 0 !== xx.view && (fx[qx] = xx.view), xx.unreliable && zx.push(qx), xx.patchOnly && kx.push(qx), xx.deprecated && (sx[qx] = xx.deprecatedThrows), xx.fullStateOnly && ax.push(qx), xx.stream && wx.push(qx), void 0 !== xx.streamPriority && (Nx[qx] = xx.streamPriority), xx.optional && lx.push(qx), Fx(qx, xx)
        } else {
          if ("function" !== typeof gx) throw new Error(`${Ux} must be a t.* builder, Schema subclass, or method (got ${typeof gx}).`);
          BZ.is(gx) ? (Zx[qx] = gx, gx.prototype.initialize && 0 !== gx.prototype.initialize.length || (bx[qx] = () => new gx)) : Px[qx] = gx
        }
      }
      const Ix = xx => {
          for (const px in Ux) xx[px] = Ux[px];
          for (const px in bx) xx[px] = bx[px]()
        },
        cx = () => {
          const xx = {};
          return Ix(xx), xx
        },
        vx = "function" === typeof Px.initialize,
        dx = Px.initialize ?? gx._initialize,
        Yx = class extends gx {
          constructor() {
            for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
            const Px = px[0];
            void 0 === Px ? (super(), Ix(this)) : super(Object.assign(cx(), vx ? (xx => {
              const px = Object.keys(Zx),
                gx = {};
              for (const Zx in xx) px.includes(Zx) || (gx[Zx] = xx[Zx]);
              return gx
            })(Px) : Px)), dx && new.target === Yx && dx.apply(this, px)
          }
        };
      px && Object.defineProperty(Yx, "name", {
        value: px
      }), mp.setFields(Yx, Zx), Yx._getDefaultValues = cx, Yx._initialize = dx, Object.assign(Yx.prototype, Px);
      for (const qx in fx) cZ(fx[qx])(Yx.prototype, qx);
      for (const qx of zx) vZ(Yx.prototype, qx);
      for (const qx of kx) dZ(Yx.prototype, qx);
      for (const qx in sx) oZ(sx[qx])(Yx.prototype, qx);
      if (ax.length > 0 || wx.length > 0) {
        const xx = Yx[Symbol.metadata];
        for (const px of ax) mp.setFullStateOnly(xx, px);
        for (const px of wx) mp.setStream(xx, px);
        for (const px in Nx) mp.setStreamPriority(xx, px, Nx[px])
      }
      if (lx.length > 0) {
        const xx = Yx[Symbol.metadata];
        for (const px of lx) xx[xx[px]].optional = !0
      }
      return Yx.extend = (xx, px) => CZ(xx, px, Yx), Yx
    }

    function HZ(xx) {
      const px = xx[lx].root,
        gx = {
          ops: {},
          refs: []
        };
      let Zx = px.changes.next;
      for (; Zx;) {
        const xx = Zx.changeTree;
        void 0 !== xx ? (gx.refs.push(`refId#${xx.ref[Fx]}`), xx.forEach(((xx, px) => {
          if (xx < 0 || !px) return;
          const Zx = Px[px];
          gx.ops[Zx] || (gx.ops[Zx] = 0), gx.ops[Zx]++
        })), Zx = Zx.next) : Zx = Zx.next
      }
      return gx
    }
    class BZ {
      static[zx] = Jg;
      static[kx] = Eg;
      [Fx];
      [qx];
      static initialize(xx) {
        Object.defineProperty(xx, lx, {
          value: new eg(xx),
          enumerable: !1,
          writable: !0
        }), xx[qx] = []
      }
      static initializeForDecoder() {
        const xx = Object.create(this.prototype);
        return yg(xx), xx[qx] = [], xx
      }
      static reset(xx) {
        const px = xx?.[lx];
        if (void 0 === px || "function" !== typeof px.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== px.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${xx.constructor.name}) with multiple parents.`);
        xx[dx]()
      } [dx]() {
        const xx = this.constructor[Symbol.metadata],
          px = xx?.[Cx] ?? [],
          gx = this[qx];
        for (let Zx = 0; Zx < px.length; Zx++) {
          const xx = gx[px[Zx]];
          xx?.[dx]?.()
        }
        this[lx].recycle(), this[Fx] = void 0
      }
      static is(xx) {
        const px = xx[Symbol.metadata];
        return "object" === typeof px && null !== px
      }
      static isSchema(xx) {
        return "function" === typeof xx?.assign
      }
      static[fx](xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px.ADD;
        xx.change(px, gx)
      }
      static[sx](xx, px, gx) {
        const Zx = xx.constructor[Symbol.metadata],
          Px = Zx[px]?.tag;
        return void 0 === gx ? void 0 === Px : void 0 === Px || (Px === lZ ? gx.isChangeTreeVisible(xx[lx]) : gx.hasTagOnTree(xx[lx], Px))
      }
      constructor(xx) {
        BZ.initialize(this), xx && BZ.assignProps(this, xx)
      }
      assign(xx) {
        return BZ.assignProps(this, xx), this
      }
      static assignProps(xx, px) {
        const gx = xx.constructor[Symbol.metadata];
        if (gx && void 0 !== gx[Tx])
          for (let Px = 0; Px <= gx[Tx]; Px++) {
            const Zx = gx[Px];
            if (!Zx) continue;
            const Ux = px[Zx.name];
            void 0 !== Ux && (xx[Zx.name] = Ux)
          }
        const Zx = Object.keys(px);
        for (let Px = 0; Px < Zx.length; Px++) {
          const Ux = Zx[Px];
          gx && void 0 !== gx[Ux] || (xx[Ux] = px[Ux])
        }
      }
      restore(xx) {
        const px = this.constructor[Symbol.metadata];
        for (const gx in px) {
          const Zx = px[gx],
            Px = Zx.name,
            Ux = Zx.type,
            bx = xx[Px];
          if (void 0 !== bx && null !== bx)
            if ("string" === typeof Ux) this[Px] = bx;
            else if (BZ.is(Ux)) {
            const xx = new Ux;
            xx.restore(bx), this[Px] = xx
          } else if ("object" === typeof Ux) {
            const xx = Object.keys(Ux)[0],
              px = Ux[xx];
            if ("map" === xx) {
              const xx = this[Px];
              for (const gx in bx)
                if (BZ.is(px)) {
                  const Zx = new px;
                  Zx.restore(bx[gx]), xx.set(gx, Zx)
                } else xx.set(gx, bx[gx])
            } else if ("array" === xx) {
              const xx = this[Px];
              for (let gx = 0; gx < bx.length; gx++)
                if (BZ.is(px)) {
                  const Zx = new px;
                  Zx.restore(bx[gx]), xx.push(Zx)
                } else xx.push(bx[gx])
            }
          }
        }
        return this
      }
      setDirty(xx, px) {
        const gx = this.constructor[Symbol.metadata];
        this[lx].change(gx[gx[xx]].index, px)
      }
      pauseTracking() {
        this[lx].pause()
      }
      resumeTracking() {
        this[lx].resume()
      }
      untracked(xx) {
        return this[lx].untracked(xx)
      }
      get isTrackingPaused() {
        return this[lx].paused
      }
      clone() {
        const xx = Object.create(this.constructor.prototype);
        BZ.initialize(xx);
        const px = this.constructor[Symbol.metadata];
        for (const gx in px) {
          const Zx = px[gx].name;
          "object" === typeof this[Zx] && "function" === typeof this[Zx]?.clone ? xx[Zx] = this[Zx].clone() : xx[Zx] = this[Zx]
        }
        return xx
      }
      toJSON() {
        const xx = {},
          px = this.constructor[Symbol.metadata];
        for (const gx in px) {
          const Zx = px[gx],
            Px = Zx.name;
          Zx.deprecated || null === this[Px] || "undefined" === typeof this[Px] || (xx[Px] = "function" === typeof this[Px].toJSON ? this[Px].toJSON() : this[Px])
        }
        return xx
      }
      discardAllChanges() {
        this[lx].discardAll()
      } [ax](xx) {
        return this[this.constructor[Symbol.metadata][xx].name]
      } [wx](xx) {
        this[this.constructor[Symbol.metadata][xx].name] = void 0
      }
      static debugRefIds(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Ux = px ? ` - ${JSON.stringify(xx.toJSON())}` : "",
          bx = xx[lx],
          fx = xx[Fx],
          zx = Zx ? Zx.root.refCount[fx] : bx.refCount,
          kx = zx > 1 ? ` [\xd7${zx}]` : "";
        let sx = `${function(xx){return new Array(xx).fill(0).map(((px,gx)=>gx===xx-1?"\u2514\u2500 ":"   ")).join("")}(gx)}${Px}${xx.constructor.name} (refId: ${fx})${kx}${Ux}\n`;
        return bx.forEachChild(((Px, Ux) => {
          let bx = Ux;
          "number" === typeof Ux && xx.$indexes && (bx = xx.$indexes.get(Ux) ?? Ux);
          const Fx = void 0 !== xx.forEach && void 0 !== bx ? `["${bx}"]: ` : "";
          sx += this.debugRefIds(Px.ref, px, gx + 1, Zx, Fx)
        })), sx
      }
      static debugRefIdEncodingOrder(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const gx = [],
          Zx = xx[lx];
        if ("changes" === px) {
          let xx = Zx.root.changes?.next;
          for (; xx;) xx.changeTree && gx.push(xx.changeTree.ref[Fx]), xx = xx.next;
          return gx
        }
        const Px = "allFilteredChanges" === px,
          Ux = new Set,
          bx = xx => {
            Ux.has(xx) || (Ux.add(xx), xx.isFiltered === Px && gx.push(xx.ref[Fx]), xx.forEachChild(((xx, px) => bx(xx))))
          };
        return bx(Zx), gx
      }
      static debugRefIdsFromDecoder(xx) {
        return this.debugRefIds(xx.state, !1, 0, xx)
      }
      static debugChanges(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = xx[lx],
          Zx = px ? "allChanges" : "changes";
        let Ux = `${xx.constructor.name} (${xx[Fx]}) -> .${Zx}:\n`;
        return px ? gx.forEachLive((xx => {
          Ux += `- [${xx}]: ADD (${JSON.stringify(gx.getValue(Number(xx),!0))})\n`
        })) : gx.forEach(((xx, px) => {
          xx < 0 || !px || (Ux += `- [${xx}]: ${Px[px]} (${JSON.stringify(gx.getValue(Number(xx),!1))})\n`)
        })), Ux
      }
    }
    Ux(BZ);
    const eZ = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class XZ {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const xx = {};
        for (const px in this.changeTrees) xx[px] = this.changeTrees[px].refCount;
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
        this.types.hasFilters && (xx.flags & Hg || (xx.flags |= Hg, this.pendingFilterRefresh.push(xx)))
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
        const px = xx.id;
        for (const gx of this.streamTrees) gx._dropView(px)
      }
      forEachActiveView(xx) {
        for (const [px, gx] of this.activeViews) {
          const Zx = gx.deref();
          if (void 0 !== Zx) xx(Zx);
          else {
            this.activeViews.delete(px);
            for (const xx of this.streamTrees) xx._dropView(px)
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
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = xx, this.nextUniqueId = px
      }
      add(xx) {
        const px = xx.ref;
        void 0 === px[Fx] && (eZ.value = this.nextUniqueId++, Object.defineProperty(px, Fx, eZ));
        const gx = px[Fx],
          Zx = void 0 === this.changeTrees[gx];
        Zx && (this.changeTrees[gx] = xx), xx.needsRestage && (xx.needsRestage = !1, xx.forEachLiveWithCtx(xx, Zg));
        const Px = Zx ? 0 : xx.refCount;
        return xx.refCount = Px + 1, Px > 0 && this.enqueueFilterRefresh(xx), Zx
      }
      remove(xx) {
        const px = xx.refCount - 1;
        if (px <= 0) {
          if (xx.root = void 0, delete this.changeTrees[xx.ref[Fx]], xx.isStreamCollection) {
            const px = xx.ref;
            px._unregister?.(), this.unregisterStream(px)
          }
          this.removeFromQueue(xx), this.removeFromUnreliableQueue(xx), xx.refCount = 0, xx.needsRestage = !0, xx.forEachChild(((px, gx) => {
            px.removeParent(xx.ref) && (void 0 === px.parentRef || px.refCount > 0 ? this.remove(px) : this.moveNextToParent(px))
          }))
        } else xx.refCount = px, this.enqueueFilterRefresh(xx), this.recursivelyMoveNextToParent(xx);
        return px
      }
      recursivelyMoveNextToParent(xx) {
        this.moveNextToParent(xx), xx.forEachChild(((xx, px) => this.recursivelyMoveNextToParent(xx)))
      }
      moveNextToParent(xx) {
        xx.changesNode && this._moveNextToParentInList(this.changes, xx, xx.changesNode, "changesNode"), xx.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, xx, xx.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(xx, px, gx, Zx) {
        const Px = px.parent;
        if (!Px || !Px[lx]) return;
        const Ux = Px[lx][Zx];
        Ux && Ux !== gx && (gx.position > Ux.position || (gx.prev ? gx.prev.next = gx.next : xx.next = gx.next, gx.next ? gx.next.prev = gx.prev : xx.tail = gx.prev, gx.prev = xx.tail, gx.next = void 0, xx.tail.next = gx, xx.tail = gx, gx.position = xx.nextPosition++))
      }
      enqueueChangeTree(xx) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.changesNode) || (xx.changesNode = this._appendToList(this.changes, xx))
      }
      enqueueUnreliable(xx) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.unreliableChangesNode) || (xx.unreliableChangesNode = this._appendToList(this.unreliableChanges, xx))
      }
      _appendToList(xx, px) {
        const gx = this._nodePool;
        let Zx;
        return gx.length > 0 ? (Zx = gx.pop(), Zx.changeTree = px, Zx.next = void 0, Zx.prev = void 0) : Zx = {
          changeTree: px,
          next: void 0,
          prev: void 0,
          position: 0
        }, xx.next ? (Zx.prev = xx.tail, xx.tail.next = Zx, xx.tail = Zx) : (xx.nextPosition = 0, xx.next = Zx, xx.tail = Zx), Zx.position = xx.nextPosition++, Zx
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
      _removeNode(xx, px, gx, Zx) {
        return !(!gx || gx.changeTree !== px) && (gx.prev ? gx.prev.next = gx.next : xx.next = gx.next, gx.next ? gx.next.prev = gx.prev : xx.tail = gx.prev, px[Zx] = void 0, this.releaseNode(gx), !0)
      }
    }

    function yZ(xx, px) {
      if (-1 === px || px >= xx.length) return !1;
      const gx = xx.length - 1;
      for (let Zx = px; Zx < gx; Zx++) xx[Zx] = xx[Zx + 1];
      return xx.length = gx, !0
    }

    function DZ(xx, px, gx) {
      const Zx = ~gx,
        Px = xx.changeTrees;
      for (const Ux in Px) {
        const xx = Px[Ux],
          gx = xx.visibleViews;
        void 0 !== gx && px < gx.length && (gx[px] &= Zx);
        const bx = xx.subscribedViews;
        void 0 !== bx && px < bx.length && (bx[px] &= Zx);
        const Fx = xx.tagViews;
        void 0 !== Fx && Fx.forEach((xx => {
          px < xx.length && (xx[px] &= Zx)
        }))
      }
    }
    const JZ = new FinalizationRegistry((xx => {
      let {
        root: px,
        id: gx,
        slot: Zx,
        bit: Px
      } = xx;
      DZ(px, Zx, Px), px.activeViews.delete(gx);
      for (const Ux of px.streamTrees) Ux._dropView(gx);
      px.releaseViewId(gx)
    }));

    function QZ(xx) {
      if (void 0 === xx) return "undefined";
      if (null === xx) return "null";
      const px = typeof xx;
      return "string" === px ? JSON.stringify(xx.length > 30 ? `${xx.slice(0,30)}\u2026` : xx) : "object" !== px && "function" !== px ? `${px} ${String(xx)}` : Array.isArray(xx) ? `Array(${xx.length})` : xx.constructor?.name ?? "Object"
    }
    class KZ {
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
        void 0 === this._root && (this._root = xx, this.id = xx.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), xx.registerView(this), JZ.register(this, {
          root: xx,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), DZ(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), JZ.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(xx) {
        const px = xx.visibleViews,
          gx = this._slot;
        return void 0 !== px && gx < px.length && 0 !== (px[gx] & this._bit)
      }
      markVisible(xx) {
        const px = this._slot;
        let gx = xx.visibleViews;
        for (void 0 === gx && (gx = xx.visibleViews = []); gx.length <= px;) gx.push(0);
        gx[px] |= this._bit
      }
      unmarkVisible(xx) {
        const px = xx.visibleViews;
        if (void 0 === px) return;
        const gx = this._slot;
        gx < px.length && (px[gx] &= ~this._bit)
      }
      isSubscribed(xx) {
        const px = xx.subscribedViews,
          gx = this._slot;
        return void 0 !== px && gx < px.length && 0 !== (px[gx] & this._bit)
      }
      _setSubscribed(xx) {
        const px = this._slot;
        let gx = xx.subscribedViews;
        for (void 0 === gx && (gx = xx.subscribedViews = []); gx.length <= px;) gx.push(0);
        gx[px] |= this._bit
      }
      _clearSubscribed(xx) {
        const px = xx.subscribedViews;
        if (void 0 === px) return;
        const gx = this._slot;
        gx < px.length && (px[gx] &= ~this._bit)
      }
      hasTagOnTree(xx, px) {
        const gx = xx.tagViews;
        if (void 0 === gx) return !1;
        const Zx = this._slot,
          Px = this._bit;
        for (let Ux = px; 0 !== Ux; Ux &= Ux - 1) {
          const xx = gx.get(Ux & -Ux);
          if (void 0 !== xx && Zx < xx.length && 0 !== (xx[Zx] & Px)) return !0
        }
        return !1
      }
      addTag(xx, px) {
        if (px === lZ) return;
        let gx = xx.tagViews;
        void 0 === gx && (gx = xx.tagViews = new Map);
        const Zx = this._slot,
          Px = this._bit;
        for (let Ux = px; Ux > 0; Ux &= Ux - 1) {
          const xx = Ux & -Ux;
          let px = gx.get(xx);
          for (void 0 === px && (px = [], gx.set(xx, px)); px.length <= Zx;) px.push(0);
          px[Zx] |= Px
        }
      }
      removeTag(xx, px) {
        if (px === lZ) return;
        const gx = xx.tagViews;
        if (void 0 === gx) return;
        const Zx = this._slot,
          Px = ~this._bit;
        for (let Ux = px; Ux > 0; Ux &= Ux - 1) {
          const xx = gx.get(Ux & -Ux);
          void 0 !== xx && Zx < xx.length && (xx[Zx] &= Px)
        }
      }
      removeAllTagsOnTree(xx) {
        const px = xx.tagViews;
        if (void 0 === px) return;
        const gx = this._slot,
          Zx = ~this._bit;
        px.forEach((xx => {
          gx < xx.length && (xx[gx] &= Zx)
        }))
      }
      add(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lZ,
          gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(xx, px, gx, !1)
      }
      _addImmediate(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lZ;
        this._add(xx, px, !0, !0)
      }
      _add(xx, px, gx, Zx) {
        const Ux = xx?.[lx];
        if (!Ux) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${QZ(xx)}`), !1;
        const bx = Ux.parent;
        if (!bx && 0 !== xx[Fx]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Ux.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Ux.root && this._bindRoot(Ux.root);
        const fx = bx?.[lx];
        if (!Zx && fx?.isStreamCollection) return Xp(bx, this.id, Ux.parentIndex), !0;
        const zx = xx.constructor[Symbol.metadata],
          kx = this.isVisible(Ux);
        if (!this.iterable || !gx || kx && -1 !== this.items.indexOf(xx) || this.items.push(xx), this.markVisible(Ux), gx && bx && this.addParentOf(Ux, px), !Zx && Ux.isStreamCollection) return !0;
        if (px === lZ && Ux.isNew) return this._markSubtreeVisible(Ux, px), !1;
        let sx = this.changes.get(xx[Fx]);
        void 0 === sx && (sx = new Map, this.changes.set(xx[Fx], sx));
        let ax = !1;
        const wx = Ux.encDescriptor.tags;
        if (Ux.forEachChild(((xx, gx) => {
            const Zx = wx[gx];
            if (void 0 !== Zx) {
              if (!(Zx === lZ || px !== lZ && 0 !== (Zx & px))) return
            }
            this.add(xx.ref, px, !1) && (ax = !0)
          })), px !== lZ) {
          this.addTag(Ux, px);
          const xx = zx?.[Bx];
          if (void 0 !== xx)
            for (let gx = px; gx > 0; gx &= gx - 1) xx[gx & -gx]?.forEach((xx => {
              Ux.getChange(xx) !== Px.DELETE && sx.set(xx, Px.ADD)
            }))
        }
        if ((px === lZ || !kx) && (!Ux.isNew || ax))
          if (Ux.isArray && "string" !== typeof Ux.refTarget[Ix]) Ux.refTarget.items.length > 0 && (sx.set(-1, Px.ADD), ax = !0);
          else {
            const xx = Ux.encDescriptor.tags;
            Ux.forEachLive((gx => {
              const Zx = xx[gx];
              (void 0 === Zx || Zx === lZ || px !== lZ && 0 !== (Zx & px)) && (sx.set(gx, Px.ADD), ax = !0)
            }))
          } return ax
      }
      _markSubtreeVisible(xx, px) {
        const gx = xx.encDescriptor.tags;
        xx.forEachChild(((xx, Zx) => {
          const Px = gx[Zx];
          if (void 0 !== Px) {
            if (!(Px === lZ || px !== lZ && 0 !== (Px & px))) return
          }
          xx.isNew ? (this.markVisible(xx), this._markSubtreeVisible(xx, px)) : this._add(xx.ref, px, !1, !1)
        }))
      }
      addParentOf(xx, px) {
        const gx = xx.parent[lx],
          Zx = xx.parentIndex;
        this.isVisible(gx) || this.markVisible(gx);
        const Ux = gx.parent?.[lx];
        if (Ux && this.addParentOf(gx, px), gx.hasFilteredFields && gx.getChange(Zx) !== Px.DELETE) {
          let Ux = this.changes.get(gx.ref[Fx]);
          void 0 === Ux && (Ux = new Map, this.changes.set(gx.ref[Fx], Ux));
          const bx = gx.encDescriptor.tags[Zx];
          void 0 !== bx && bx !== lZ && 0 !== (bx & px) && this.addTag(gx, px), Ux.set(gx.isArray ? xx : Zx, Px.ADD)
        }
      }
      _touchAncestorsOf(xx) {
        let px = xx.parent?.[lx];
        if (void 0 === px) return;
        const gx = [];
        for (; void 0 !== px;) {
          if (px.hasFilteredFields) {
            const xx = px.ref[Fx];
            if (this.changes.has(xx)) break;
            gx.push(px)
          }
          px = px.parent?.[lx]
        }
        for (let Zx = gx.length - 1; Zx >= 0; Zx--) this.changes.set(gx[Zx].ref[Fx], new Map)
      }
      remove(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lZ,
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = xx?.[lx];
        if (!Zx) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${QZ(xx)}`), this;
        const Ux = Zx.parent?.[lx];
        if (Ux?.isStreamCollection) return this.unmarkVisible(Zx), this.iterable && !gx && yZ(this.items, this.items.indexOf(xx)),
          function(xx, px, gx, Zx, Ux) {
            const bx = xx._stream;
            if (void 0 === bx) return !1;
            const Fx = bx.pendingByView.get(px);
            if (Fx?.has(Zx)) return Fx.delete(Zx), !1;
            const fx = bx.sentByView.get(px);
            if (fx?.has(Zx)) {
              fx.delete(Zx);
              let xx = Ux.get(gx);
              return void 0 === xx && (xx = new Map, Ux.set(gx, xx)), xx.set(Zx, Px.DELETE), !0
            }
          }(Zx.parent, this.id, Zx.parent[Fx], Zx.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Zx), this;
        if (Zx.isStreamCollection) {
          this.unmarkVisible(Zx), this.iterable && !gx && yZ(this.items, this.items.indexOf(xx));
          const px = Zx.ref,
            Ux = px._stream;
          if (void 0 !== Ux) {
            Ux.pendingByView.get(this.id)?.clear();
            const xx = Ux.sentByView.get(this.id);
            if (void 0 !== xx && xx.size > 0) {
              const gx = px[Fx];
              let Zx = this.changes.get(gx);
              void 0 === Zx && (Zx = new Map, this.changes.set(gx, Zx));
              for (const px of xx) Zx.set(px, Px.DELETE);
              xx.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Zx), this.iterable && !gx && yZ(this.items, this.items.indexOf(xx));
        const bx = Zx.ref,
          fx = bx.constructor[Symbol.metadata],
          zx = bx[Fx];
        this._touchAncestorsOf(Zx);
        let kx = this.changes.get(zx);
        if (void 0 === kx && (kx = new Map, this.changes.set(zx, kx)), px === lZ) {
          const xx = Zx.parent;
          if (xx && !mp.isValidInstance(xx) && Zx.isFiltered) {
            const px = Ux.isArray ? Zx : Zx.parentIndex,
              gx = xx[Fx];
            let bx = this.changes.get(gx);
            void 0 === bx ? (bx = new Map, this.changes.set(gx, bx)) : bx.get(px) === Px.ADD && this._dropPendingEntries(Zx), bx.set(px, Px.DELETE), this._recursiveDeleteVisibleChangeTree(Zx)
          } else fx?.[Hx]?.forEach((xx => this._removeViewField(Zx, kx, xx)))
        } else {
          const xx = fx?.[Bx];
          if (void 0 !== xx)
            for (let gx = px; gx > 0; gx &= gx - 1) xx[gx & -gx]?.forEach((xx => this._removeViewField(Zx, kx, xx)))
        }
        return void 0 === px ? this.removeAllTagsOnTree(Zx) : this.removeTag(Zx, px), this
      }
      has(xx) {
        return this.isVisible(xx[lx])
      }
      hasTag(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lZ;
        return this.hasTagOnTree(xx[lx], px)
      }
      subscribe(xx, px) {
        const gx = xx?.[lx];
        if (!gx) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${QZ(xx)}`), this;
        if (void 0 === this._root && void 0 !== gx.root && this._bindRoot(gx.root), void 0 !== px)
          if (gx.isStreamCollection) {
            const gx = Tp(xx);
            null === px ? gx.priorityByView?.delete(this.id) : (gx.priorityByView ??= new Map).set(this.id, px)
          } else {
            const px = xx?.constructor?.name ?? "collection",
              Zx = gx.parent;
            if (void 0 === Zx) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${px} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const xx = Zx?.constructor?.[Symbol.metadata]?.[gx.parentIndex]?.name,
                Px = xx ? `${Zx.constructor.name}#${xx}` : px;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Px} is a ${px}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(gx)) return this;
        const Zx = void 0 !== gx.parent && !this.isVisible(gx);
        if (Zx ? (this.addParentOf(gx, lZ), this._add(xx, lZ, !1, !1)) : this.markVisible(gx), this._setSubscribed(gx), gx.isStreamCollection) {
          const px = xx;
          gx.forEachChild(((xx, gx) => {
            Xp(px, this.id, gx)
          }))
        } else Zx || gx.forEachChild((xx => {
          this.markVisible(xx)
        }));
        return this
      }
      unsubscribe(xx) {
        const px = xx?.[lx];
        if (!px) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${QZ(xx)}`), this;
        if (!this.isSubscribed(px)) return this;
        this._clearSubscribed(px);
        const gx = px.ref[Fx];
        if (px.isStreamCollection) {
          const px = xx._stream;
          if (void 0 !== px) {
            px.pendingByView.get(this.id)?.clear();
            const xx = px.sentByView.get(this.id);
            if (void 0 !== xx && xx.size > 0) {
              let px = this.changes.get(gx);
              void 0 === px && (px = new Map, this.changes.set(gx, px));
              for (const gx of xx) px.set(gx, Px.DELETE);
              xx.clear()
            }
          }
        } else {
          const xx = px.isArray;
          let Zx = this.changes.get(gx);
          px.forEachChild(((px, Ux) => {
            void 0 === Zx && (Zx = new Map, this.changes.set(gx, Zx)), Zx.set(xx ? px : Ux, Px.DELETE), this.unmarkVisible(px)
          }))
        }
        return this.unmarkVisible(px), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let xx = 0, px = this.items.length; xx < px; xx++) this.remove(this.items[xx], lZ, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(xx) {
        let px = this.isVisible(xx);
        if (!px && xx.isVisibilitySharedWithParent)
          if (this.isVisible(xx.parent[lx])) this.markVisible(xx), px = !0;
          else
            for (let gx = xx.extraParents; void 0 !== gx; gx = gx.next) {
              const Zx = gx.ref[lx];
              if (Zx.isFiltered && this.isVisible(Zx)) {
                this.markVisible(xx), px = !0;
                break
              }
            }
        return px
      }
      _recursiveDeleteVisibleChangeTree(xx) {
        xx.forEachChild((xx => {
          this.unmarkVisible(xx), this._recursiveDeleteVisibleChangeTree(xx)
        }))
      }
      _dropPendingEntries(xx) {
        this.changes.delete(xx.ref[Fx]), xx.forEachChild((xx => this._dropPendingEntries(xx)))
      }
      _removeViewField(xx, px, gx) {
        const Zx = px.get(gx) === Px.ADD;
        px.set(gx, Px.DELETE);
        const Ux = xx.ref[xx.encDescriptor.names[gx]],
          bx = Ux?.[lx];
        bx && (this.unmarkVisible(bx), this._recursiveDeleteVisibleChangeTree(bx), Zx && this._dropPendingEntries(bx))
      }
    }

    function WZ(xx) {
      xx.structSwitchEmitted || (xx.shouldEmitSwitch && (xx.buffer[xx.it.offset++] = 255, pp.number(xx.buffer, xx.ref[Fx], xx.it)), xx.structSwitchEmitted = !0)
    }

    function tZ(xx, px) {
      MZ(xx, px, Px.ADD)
    }

    function OZ(xx, px) {
      if (px._fullSyncGen === xx.gen) return;
      px._fullSyncGen = xx.gen;
      if (!xx.hasView || xx.view.isChangeTreeVisible(px)) {
        const gx = px.encDescriptor;
        xx.changeTree = px, xx.ref = px.ref, xx.encoder = gx.encoder, xx.filter = gx.filter, xx.metadata = gx.metadata, xx.treeIsFiltered = px.isFiltered, xx.isSchema = gx.isSchema, xx.filterBitmask = gx.filterBitmask, xx.tags = gx.tags, xx.structSwitchEmitted = !1, xx.shouldEmitSwitch = xx.hasView || xx.it.offset > xx.initialOffset || px !== xx.rootChangeTree, px.isArray && px.collDirty.size > 0 && (px.flags |= 512), Ug(px, xx, tZ)
      }
      vg(px, xx, VZ)
    }

    function VZ(xx, px, gx) {
      OZ(xx, px)
    }

    function MZ(xx, px, gx) {
      if (px < 0) {
        if (xx.treeIsFiltered !== xx.emitFiltered) return;
        return WZ(xx), void(xx.buffer[xx.it.offset++] = 255 & Math.abs(px))
      }
      if ((xx.isSchema ? xx.treeIsFiltered || (px < 32 ? 0 !== (xx.filterBitmask & 1 << px) : void 0 !== xx.tags[px]) : xx.treeIsFiltered) !== xx.emitFiltered) return;
      const Zx = xx.isEncodeAll ? Px.ADD : gx;
      void 0 !== Zx && (void 0 === xx.filter || xx.filter(xx.ref, px, xx.view)) && (WZ(xx), xx.encoder(xx.self, xx.buffer, xx.changeTree, px, Zx, xx.it, xx.isEncodeAll, xx.hasView, xx.metadata))
    }

    function GZ(xx, px) {
      const gx = new Uint8Array(xx.length + px.length);
      return gx.set(xx, 0), gx.set(px, xx.length), gx
    }
    class SZ {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(SZ.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(xx, px) {
        this.context = Op.cache(xx.constructor), this.root = px ?? new XZ(this.context), this.setState(xx)
      }
      setState(xx) {
        this.state = xx, this.state[lx].setRoot(this.root)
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
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.offset;
        return this._encodeChannel(xx, px, gx, Zx, !1)
      }
      encodeUnreliable() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.offset;
        return this._encodeChannel(xx, px, gx, Zx, !0)
      }
      _encodeChannel(xx, px, gx, Zx, Px) {
        this.root.pendingFilterRefresh.length > 0 && Fg(this.root);
        const Ux = void 0 !== px,
          bx = this.state[lx],
          Fx = this._encodeCtx;
        Fx.self = this, Fx.buffer = gx, Fx.it = xx, Fx.view = px, Fx.isEncodeAll = !1, Fx.hasView = Ux, Fx.emitFiltered = Ux;
        let fx = Px ? this.root.unreliableChanges : this.root.changes;
        for (; fx = fx.next;) {
          const gx = fx.changeTree;
          if (Ux && !px.isChangeTreeVisible(gx)) continue;
          const zx = Px ? gx.unreliableRecorder : gx;
          if (!zx || !zx.has()) continue;
          const kx = gx.encDescriptor;
          Fx.changeTree = gx, Fx.ref = gx.ref, Fx.encoder = kx.encoder, Fx.filter = kx.filter, Fx.metadata = kx.metadata, Fx.treeIsFiltered = gx.isFiltered, Fx.isSchema = kx.isSchema, Fx.filterBitmask = kx.filterBitmask, Fx.tags = kx.tags, Fx.structSwitchEmitted = !1, Fx.isRootTree = gx === bx, Fx.shouldEmitSwitch = Ux || xx.offset > Zx || !Fx.isRootTree, zx.forEachWithCtx(Fx, MZ)
        }
        return Px || Ux || !this._isStreamBroadcastMode || this._emitStreamBroadcast(gx, xx), xx.offset > gx.byteLength ? (gx = this._resizeBuffer(gx, xx.offset), xx.offset = Zx, this._encodeChannel(xx, px, gx, Zx, Px)) : gx.subarray(0, xx.offset)
      }
      encodeFullSync(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.offset;
        this.root.pendingFilterRefresh.length > 0 && Fg(this.root);
        const Ux = void 0 !== Zx,
          bx = this.state[lx],
          Fx = this._encodeCtx;
        return Fx.self = this, Fx.buffer = px, Fx.it = xx, Fx.view = Zx, Fx.isEncodeAll = !0, Fx.hasView = Ux, Fx.emitFiltered = gx, Fx.gen = ++this._fullSyncGen, Fx.initialOffset = Px, Fx.rootChangeTree = bx, OZ(Fx, bx), xx.offset > px.byteLength ? (px = this._resizeBuffer(px, xx.offset), xx.offset = Px, this.encodeFullSync(xx, px, gx, Zx, Px)) : px.subarray(0, xx.offset)
      }
      _resizeBuffer(xx, px) {
        const gx = Math.ceil(px / SZ.BUFFER_SIZE) * SZ.BUFFER_SIZE,
          Zx = new Uint8Array(gx);
        return Zx.set(xx), xx === this.sharedBuffer && (this.sharedBuffer = Zx), Zx
      }
      encodeAll() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(xx, px, !1)
      }
      encodeAllView(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Px = gx.offset;
        return Zx = this.encodeFullSync(gx, Zx, !0, xx, Px), GZ(Zx.subarray(0, px), Zx.subarray(Px, gx.offset))
      }
      ensureCapacity(xx, px) {
        if (px + SZ.BUFFER_SIZE <= xx.byteLength) return xx;
        const gx = Math.ceil((px + SZ.BUFFER_SIZE) / SZ.BUFFER_SIZE) * SZ.BUFFER_SIZE,
          Zx = new Uint8Array(gx);
        return Zx.set(xx.subarray(0, px)), xx === this.sharedBuffer && (this.sharedBuffer = Zx), Zx
      }
      encodeView(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Ux = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const bx = gx.offset;
        this._emitStreamPriority(xx);
        for (const fx of xx.changes.keys()) {
          const px = xx.changes.get(fx),
            Ux = this.root.changeTrees[fx];
          if (void 0 === Ux) {
            xx.changes.delete(fx);
            continue
          }
          if (0 === px.size) continue;
          const bx = Ux.encDescriptor,
            zx = bx.encoder,
            kx = bx.metadata,
            sx = Ux.ref,
            wx = Ux.refTarget;
          Zx = this.ensureCapacity(Zx, gx.offset), Zx[gx.offset++] = 255, pp.number(Zx, sx[Fx], gx);
          for (const [fx, Nx] of px) {
            let px;
            if (-1 === fx) {
              const xx = wx.tmpItems,
                px = wx.deletedIndexes;
              for (let bx = 0; bx < xx.length; bx++) void 0 !== xx[bx] && !0 !== px[bx] && zx(this, Zx, Ux, bx, Px.ADD, gx, !1, !0, kx);
              continue
            }
            if ("number" === typeof fx) px = fx;
            else {
              const gx = fx.indexInParent(sx);
              if (void 0 === gx) continue;
              if (px = gx, Nx === Px.ADD && Ux.getChange(px) === Px.DELETE) {
                xx.changes.delete(fx.ref[Fx]);
                continue
              }
            }
            zx(this, Zx, Ux, px, void 0 !== wx[ax](px) && Nx || Px.DELETE, gx, !1, !0, kx)
          }
        }
        return xx.changes.clear(), Zx = this.encode(gx, xx, Zx), Ux ? GZ(Zx.subarray(0, px), Zx.subarray(bx, gx.offset)) : Zx.subarray(bx, gx.offset)
      }
      encodeUnreliableView(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Px = gx.offset;
        return Zx = this.encodeUnreliable(gx, xx, Zx, Px), GZ(Zx.subarray(0, px), Zx.subarray(Px, gx.offset))
      }
      _emitStreamBroadcast(xx, px) {
        const gx = this.root.streamTrees;
        for (const Zx of gx) {
          const gx = Zx,
            Ux = gx[lx],
            bx = gx[Fx];
          if (void 0 === bx) continue;
          const fx = gx._stream,
            zx = fx.broadcastDeletes,
            kx = fx.broadcastPending,
            sx = fx.sentBroadcast,
            wx = zx.size > 0,
            Nx = kx.size > 0,
            Ix = Ux.encDescriptor,
            cx = Ix.encoder,
            vx = Ix.metadata;
          if (wx || Nx) {
            if (xx[px.offset++] = 255, pp.number(xx, bx, px), wx) {
              for (const gx of zx) cx(this, xx, Ux, gx, Px.DELETE, px, !1, !1, vx);
              zx.clear()
            }
            const Zx = fx.maxPerTick,
              Nx = [];
            let Ix = 0;
            const dx = [];
            for (const bx of kx) {
              if (Ix >= Zx) break;
              const Fx = gx[ax](bx);
              void 0 !== Fx ? (cx(this, xx, Ux, bx, Px.ADD, px, !1, !1, vx), sx.add(bx), Nx.push(Fx), dx.push(bx), Ix++) : dx.push(bx)
            }
            for (const xx of dx) kx.delete(xx);
            for (const gx of Nx) {
              const Zx = gx[lx];
              if (void 0 === Zx) continue;
              const Ux = gx[Fx];
              if (void 0 === Ux) continue;
              xx[px.offset++] = 255, pp.number(xx, Ux, px);
              const bx = Zx.encDescriptor,
                fx = bx.encoder,
                zx = bx.metadata;
              Zx.forEachLive((gx => {
                mp.hasUnreliableAtIndex(zx, gx) || fx(this, xx, Zx, gx, Px.ADD, px, !1, !1, zx)
              }))
            }
          }
          for (const Zx of sx) {
            const Px = gx[ax](Zx);
            if (void 0 === Px) continue;
            const Ux = Px[lx];
            if (void 0 === Ux || !Ux.has()) continue;
            const bx = Px[Fx];
            if (void 0 === bx) continue;
            xx[px.offset++] = 255, pp.number(xx, bx, px);
            const fx = Ux.encDescriptor,
              zx = fx.encoder,
              kx = fx.metadata;
            Ux.forEach(((gx, Zx) => {
              gx < 0 || mp.hasUnreliableAtIndex(kx, gx) || zx(this, xx, Ux, gx, Zx, px, !1, !1, kx)
            }))
          }
        }
      }
      _emitStreamPriority(xx) {
        const px = this.root.streamTrees;
        if (0 === px.size) return;
        const gx = xx.id;
        for (const Zx of px) {
          const px = Zx,
            Ux = px._stream,
            bx = Ux.pendingByView.get(gx);
          if (void 0 === bx || 0 === bx.size) continue;
          const fx = Ux.priorityByView?.get(gx),
            zx = void 0 !== fx,
            kx = Ux.priority,
            sx = Ux.maxPerTick,
            wx = [],
            Nx = [];
          if (zx || void 0 !== kx) {
            const gx = [],
              Zx = [];
            let Px = 0;
            for (const Ux of bx) {
              const bx = px[ax](Ux);
              if (void 0 === bx) {
                Nx.push(Ux);
                continue
              }
              const Fx = zx ? fx(bx) : kx(xx, bx);
              if (Px < sx) {
                let xx = Px++;
                for (; xx > 0 && Zx[xx - 1] < Fx;) Zx[xx] = Zx[xx - 1], gx[xx] = gx[xx - 1], xx--;
                Zx[xx] = Fx, gx[xx] = Ux
              } else if (Fx > Zx[sx - 1]) {
                let xx = sx - 1;
                for (; xx > 0 && Zx[xx - 1] < Fx;) Zx[xx] = Zx[xx - 1], gx[xx] = gx[xx - 1], xx--;
                Zx[xx] = Fx, gx[xx] = Ux
              }
            }
            for (let xx = 0; xx < Px; xx++) wx.push(gx[xx])
          } else
            for (const xx of bx) {
              if (wx.length >= sx) break;
              wx.push(xx)
            }
          for (const xx of Nx) bx.delete(xx);
          const Ix = wx.length;
          let cx = Ux.sentByView.get(gx);
          void 0 === cx && (cx = new Set, Ux.sentByView.set(gx, cx));
          for (let gx = 0; gx < Ix; gx++) {
            const Zx = wx[gx],
              Ux = px[ax](Zx);
            if (void 0 === Ux) {
              bx.delete(Zx);
              continue
            }
            xx._addImmediate(Ux);
            const fx = Ux[lx];
            if (void 0 !== fx) {
              const px = Ux[Fx];
              let gx = xx.changes.get(px);
              void 0 === gx && (gx = new Map, xx.changes.set(px, gx));
              const Zx = fx.metadata;
              fx.forEachLive((xx => {
                mp.hasUnreliableAtIndex(Zx, xx) || gx.set(xx, Px.ADD)
              }))
            }
            bx.delete(Zx), cx.add(Zx)
          }
        }
      }
      discardChanges() {
        const xx = this.root.changes;
        let px = xx.next;
        const gx = this.root;
        for (; px;) {
          const xx = px.next;
          px.changeTree.endEncode(), gx.releaseNode(px), px = xx
        }
        xx.next = void 0, xx.tail = void 0
      }
      discardUnreliableChanges() {
        const xx = this.root.unreliableChanges;
        let px = xx.next;
        const gx = this.root;
        for (; px;) {
          const xx = px.next;
          px.changeTree.endEncodeUnreliable(), gx.releaseNode(px), px = xx
        }
        xx.next = void 0, xx.tail = void 0
      }
      tryEncodeTypeId(xx, px, gx, Zx) {
        const Px = this.context.getTypeId(px),
          Ux = this.context.getTypeId(gx);
        void 0 !== Ux ? Px !== Ux && (xx[Zx.offset++] = 213, pp.number(xx, Ux, Zx)) : console.warn(`@colyseus/schema WARNING: Class "${gx.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const px = 0 === xx.activeViews.size;
        for (const gx of xx.streamTrees)
          if (px ? ep(gx) : Bp(gx, xx)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class uZ extends Error {
      constructor(xx) {
        super(xx), this.name = "DecodingWarning"
      }
    }
    const iZ = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class rZ {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(xx, px), void 0 === px[Fx] ? (iZ.value = xx, Object.defineProperty(px, Fx, iZ)) : px[Fx] !== xx && (px[Fx] = xx), gx && (this.refCount[xx] = (this.refCount[xx] || 0) + 1), this.deletedRefs.has(xx) && this.deletedRefs.delete(xx)
      }
      removeRef(xx) {
        const px = this.refCount[xx];
        if (void 0 !== px)
          if (0 !== px)(this.refCount[xx] = px - 1) <= 0 && this.deletedRefs.add(xx);
          else try {
            const px = this.refs.get(xx);
            throw new uZ(`trying to remove refId '${xx}' with 0 refCount (${px.constructor.name}: ${JSON.stringify(px)})`)
          } catch (bP) {
            console.warn(bP)
          } else try {
            throw new uZ("trying to remove refId that doesn't exist: " + xx)
          } catch (bP) {
            console.warn(bP)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((xx => {
          if (this.refCount[xx] > 0) return;
          const px = this.refs.get(xx),
            gx = px.constructor[Symbol.metadata];
          if (null != gx)
            for (const Zx in gx) {
              const xx = px[gx[Zx].name];
              if ("object" === typeof xx && xx) {
                const px = xx[Fx];
                void 0 === px || this.deletedRefs.has(px) || this.removeRef(px)
              }
            } else "function" === typeof px[Ix] && Array.from(px.values()).forEach((xx => {
              const px = xx[Fx];
              void 0 === px || this.deletedRefs.has(px) || this.removeRef(px)
            }));
          this.refs.delete(xx), delete this.refCount[xx], delete this.callbacks[xx]
        })), this.deletedRefs.clear()
      }
      addCallback(xx, px, gx) {
        if (void 0 === xx) {
          const xx = "number" === typeof px ? Px[px] : px;
          throw new Error(`Can't addCallback on '${xx}' (refId is undefined)`)
        }
        return this.callbacks[xx] || (this.callbacks[xx] = {}), this.callbacks[xx][px] || (this.callbacks[xx][px] = []), this.callbacks[xx][px].push(gx), () => this.removeCallback(xx, px, gx)
      }
      removeCallback(xx, px, gx) {
        const Zx = this.callbacks?.[xx]?.[px]?.indexOf(gx);
        void 0 !== Zx && -1 !== Zx && yZ(this.callbacks[xx][px], Zx)
      }
    }
    class mZ {
      context;
      state;
      root;
      currentRefId = 0;
      LO;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(xx, px) {
        this.setState(xx), this.context = px || new Op(xx.constructor)
      }
      setState(xx) {
        this.state = xx, this.root = new rZ, this.root.addRef(0, xx)
      }
      decode(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Px = void 0 !== this.LO ? [] : null,
          Ux = this.root,
          bx = xx.byteLength;
        let Fx = gx.constructor[kx];
        for (this.currentRefId = 0; px.offset < bx;) {
          if (xx[px.offset] == Zx) {
            px.offset++, gx[Yx]?.();
            const Zx = dp.number(xx, px),
              Px = Ux.refs.get(Zx);
            Px ? (gx = Px, Fx = gx.constructor[kx], this.currentRefId = Zx) : (console.error(`"refId" not found: ${Zx}`, {
              previousRef: gx,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(xx, px, bx));
            continue
          } - 1 !== Fx(this, xx, px, gx, Px) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(xx, px, bx))
        }
        return gx[Yx]?.(), null !== this.resyncVisited && function(xx, px) {
          xx.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Vg(xx, xx.state, new Set, px)
        }(this, Px), null !== Px && this.LO?.(Px), Ux.garbageCollectDeletedRefs(), Px
      }
      decodeResync(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(xx, px)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(xx, px, gx) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Px = {
          offset: px.offset
        };
        for (; px.offset < gx && (xx[px.offset] !== Zx || (Px.offset = px.offset + 1, !this.root.refs.has(dp.number(xx, Px))));) px.offset++
      }
      getInstanceType(xx, px, gx) {
        let Zx;
        if (213 === xx[px.offset]) {
          px.offset++;
          const gx = dp.number(xx, px);
          Zx = this.context.get(gx)
        }
        return Zx || gx
      }
      createInstanceOfType(xx) {
        return xx.initializeForDecoder()
      }
      removeChildRefs(xx, px) {
        const gx = "string" !== typeof xx[Ix],
          Zx = xx[Fx];
        xx.forEach(((Ux, bx) => {
          px?.push({
            ref: xx,
            refId: Zx,
            op: Px.DELETE,
            field: bx,
            value: void 0,
            previousValue: Ux
          }), gx && this.root.removeRef(Ux[Fx])
        }))
      }
    }
    const EZ = CZ({
        min: NZ.float64(),
        max: NZ.float64(),
        bits: NZ.uint8(),
        mode: NZ.uint8()
      }, "QuantizedDescriptor"),
      jZ = CZ({
        name: NZ.string(),
        type: NZ.string(),
        referencedType: NZ.number(),
        childPrimitive: NZ.string(),
        quantized: NZ.ref(EZ).optional()
      }, "ReflectionField"),
      RZ = CZ({
        id: NZ.number(),
        extendsId: NZ.number(),
        fields: NZ.array(jZ)
      }, "ReflectionType"),
      AZ = CZ({
        types: NZ.array(RZ),
        rootType: NZ.number()
      }, "Reflection");

    function xP(xx) {
      const px = xx.root,
        gx = px.callbacks,
        Zx = new WeakMap;
      let Ux;

      function bx(xx, gx) {
        let zx = gx.instance?.constructor[Symbol.metadata] || xx,
          kx = gx.instance && "function" === typeof gx.instance.forEach || xx && !BZ.is(xx);
        if (zx && !kx) {
          const xx = function(xx, Px, bx, fx) {
            return fx && void 0 !== gx.instance[Px] && !Zx.has(Ux) && bx(gx.instance[Px], void 0), px.addCallback(xx[Fx], Px, bx)
          };
          return new Proxy({
            listen: function(px, Px) {
              let bx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (gx.instance) return xx(gx.instance, px, Px, bx);
              {
                let Fx = () => {};
                return gx.onInstanceAvailable(((gx, fx) => {
                  Fx = xx(gx, px, Px, bx && fx && !Zx.has(Ux))
                })), () => Fx()
              }
            },
            onChange: function(xx) {
              return px.addCallback(gx.instance[Fx], Px.REPLACE, xx)
            },
            bindTo: function(xx, Zx) {
              return Zx || (Zx = Object.keys(zx).map((xx => zx[xx].name))), px.addCallback(gx.instance[Fx], Px.REPLACE, (() => {
                Zx.forEach((px => xx[px] = gx.instance[px]))
              }))
            }
          }, {
            get(xx, px) {
              const Zx = zx[zx[px]];
              if (Zx) {
                const xx = gx.instance?.[px],
                  Px = Zx => {
                    const Px = fx(gx.instance).listen(px, ((xx, px) => {
                      Zx(xx, !1), Px?.()
                    }), !1);
                    void 0 !== xx?.[Fx] && Zx(xx, !0)
                  };
                return bx(Zx.type, {
                  instance: void 0 !== xx?.[Fx] && xx,
                  parentInstance: gx.instance,
                  onInstanceAvailable: Px
                })
              }
              return xx[px]
            },
            has: (xx, px) => void 0 !== zx[px],
            set(xx, px, gx) {
              throw new Error("not allowed")
            },
            deleteProperty(xx, px) {
              throw new Error("not allowed")
            }
          })
        } {
          const xx = function(xx, gx, bx) {
              return bx && xx.forEach(((xx, px) => gx(xx, px))), px.addCallback(xx[Fx], Px.ADD, ((xx, px) => {
                Zx.set(gx, !0), Ux = gx, gx(xx, px), Zx.delete(gx), Ux = void 0
              }))
            },
            bx = function(xx, gx) {
              return px.addCallback(xx[Fx], Px.DELETE, gx)
            },
            fx = function(xx, gx) {
              return px.addCallback(xx[Fx], Px.REPLACE, gx)
            };
          return new Proxy({
            mC: function(px) {
              let Px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (gx.instance) return xx(gx.instance, px, Px && !Zx.has(Ux));
              if (gx.onInstanceAvailable) {
                let bx = () => {};
                return gx.onInstanceAvailable(((gx, Fx) => {
                  bx = xx(gx, px, Px && Fx && !Zx.has(Ux))
                })), () => bx()
              }
            },
            fW: function(xx) {
              if (gx.instance) return bx(gx.instance, xx);
              if (gx.onInstanceAvailable) {
                let px = () => {};
                return gx.onInstanceAvailable((gx => {
                  px = bx(gx, xx)
                })), () => px()
              }
            },
            onChange: function(xx) {
              if (gx.instance) return fx(gx.instance, xx);
              if (gx.onInstanceAvailable) {
                let px = () => {};
                return gx.onInstanceAvailable((gx => {
                  px = fx(gx, xx)
                })), () => px()
              }
            }
          }, {
            get(xx, px) {
              if (!xx[px]) throw new Error(`Can't access '${px}' through callback proxy. access the instance directly.`);
              return xx[px]
            },
            has: (xx, px) => void 0 !== xx[px],
            set(xx, px, gx) {
              throw new Error("not allowed")
            },
            deleteProperty(xx, px) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function fx(xx) {
        return bx(void 0, {
          instance: xx
        })
      }
      return xx.LO = function(xx) {
        const px = new Set;
        for (let Zx = 0, Ux = xx.length; Zx < Ux; Zx++) {
          const Ux = xx[Zx],
            bx = Ux.refId,
            fx = Ux.ref,
            zx = gx[bx];
          if (zx) {
            if ((Ux.op & Px.DELETE) === Px.DELETE && BZ.isSchema(Ux.previousValue)) {
              const xx = gx[Ux.previousValue[Fx]]?.[Px.DELETE];
              for (let px = xx?.length - 1; px >= 0; px--) xx[px]()
            }
            if (BZ.isSchema(fx)) {
              if (!px.has(bx)) {
                const xx = zx?.[Px.REPLACE];
                for (let px = xx?.length - 1; px >= 0; px--) xx[px]()
              }
              if (zx.hasOwnProperty(Ux.field)) {
                const xx = zx[Ux.field];
                for (let px = xx?.length - 1; px >= 0; px--) xx[px](Ux.value, Ux.previousValue)
              }
            } else {
              if ((Ux.op & Px.DELETE) === Px.DELETE) {
                if (void 0 !== Ux.previousValue) {
                  const xx = zx[Px.DELETE];
                  for (let px = xx?.length - 1; px >= 0; px--) xx[px](Ux.previousValue, Ux.dynamicIndex ?? Ux.field)
                }
                if ((Ux.op & Px.ADD) === Px.ADD) {
                  const xx = zx[Px.ADD];
                  for (let px = xx?.length - 1; px >= 0; px--) xx[px](Ux.value, Ux.dynamicIndex ?? Ux.field)
                }
              } else if ((Ux.op & Px.ADD) === Px.ADD && Ux.previousValue !== Ux.value) {
                const xx = zx[Px.ADD];
                for (let px = xx?.length - 1; px >= 0; px--) xx[px](Ux.value, Ux.dynamicIndex ?? Ux.field)
              }
              if (Ux.value !== Ux.previousValue && (void 0 !== Ux.value || void 0 !== Ux.previousValue)) {
                const xx = zx[Px.REPLACE];
                for (let px = xx?.length - 1; px >= 0; px--) xx[px](Ux.value, Ux.dynamicIndex ?? Ux.field)
              }
            }
            px.add(bx)
          }
        }
      }, fx
    }

    function pP(xx, px) {
      xx.LO = px
    }
    AZ.encode = function(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const gx = xx.context,
        Zx = new AZ,
        Px = new SZ(Zx),
        Ux = gx.schemas.get(xx.state.constructor);
      Ux > 0 && (Zx.rootType = Ux);
      const bx = new Set,
        Fx = {},
        fx = xx => {
          if (void 0 === xx.extendsId || bx.has(xx.extendsId)) {
            bx.add(xx.id), Zx.types.push(xx);
            const px = Fx[xx.id];
            void 0 !== px && (delete Fx[xx.id], px.forEach((xx => fx(xx))))
          } else void 0 === Fx[xx.extendsId] && (Fx[xx.extendsId] = []), Fx[xx.extendsId].push(xx)
        };
      gx.schemas.forEach(((xx, px) => {
        const Zx = new RZ;
        Zx.id = Number(xx);
        const Px = Object.getPrototypeOf(px);
        Px !== BZ && (Zx.extendsId = gx.schemas.get(Px));
        const Ux = px[Symbol.metadata];
        if (Ux !== Px[Symbol.metadata]) {
          const xx = Ux[Tx] ?? -1;
          for (let px = 0; px <= xx; px++) {
            const xx = Ux[px];
            if (void 0 === xx) continue;
            const Px = xx.name;
            if (!Object.prototype.hasOwnProperty.call(Ux, Px)) continue;
            const bx = new jZ;
            let Fx;
            if (bx.name = Px, "string" === typeof xx.type) Fx = xx.type;
            else if (Qp(xx.type)) {
              const px = xx.type.quantized;
              Fx = "quantized";
              const gx = new EZ;
              gx.min = px.min, gx.max = px.max, gx.bits = px.bits, gx.mode = px.wrap ? 1 : 0, bx.quantized = gx
            } else {
              let px;
              BZ.is(xx.type) ? (Fx = "ref", px = xx.type) : (Fx = Object.keys(xx.type)[0], "string" === typeof xx.type[Fx] ? bx.childPrimitive = xx.type[Fx] : px = xx.type[Fx]), bx.referencedType = px ? gx.getTypeId(px) : -1
            }
            bx.type = Fx, Zx.fields.push(bx)
          }
        }
        fx(Zx)
      }));
      for (const zx in Fx) Fx[zx].forEach((xx => Zx.types.push(xx)));
      return Px.encodeAll(px).slice(0, px.offset)
    }, AZ.decode = function(xx, px) {
      const gx = new AZ;
      new mZ(gx).decode(xx, px);
      const Zx = new Op;
      gx.types.forEach((xx => {
        const px = Zx.get(xx.extendsId) ?? BZ,
          gx = class extends px {};
        Op.register(gx), Zx.add(gx, xx.id)
      }), {});
      gx.types.forEach((xx => {
        const px = Zx.get(xx.id),
          Px = mp.initialize(px),
          Ux = [];
        let bx = xx;
        do {
          Ux.push(bx), bx = gx.types.find((xx => xx.id === bx.extendsId))
        } while (bx);
        let Fx = 0;
        Ux.reverse().forEach((xx => {
          ((xx, px, gx) => {
            px.fields.forEach(((px, Px) => {
              const Ux = gx + Px;
              if (void 0 !== px.quantized) {
                const gx = px.quantized;
                mp.addField(xx, Ux, px.name, {
                  quantized: Jp({
                    min: gx.min,
                    max: gx.max,
                    bits: gx.bits,
                    mode: 1 === gx.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== px.referencedType) {
                const gx = px.type,
                  Px = Zx.get(px.referencedType) ?? px.childPrimitive;
                "ref" === gx ? mp.addField(xx, Ux, px.name, Px) : mp.addField(xx, Ux, px.name, {
                  [gx]: Px
                })
              } else mp.addField(xx, Ux, px.name, px.type)
            }))
          })(Px, xx, Fx), Fx += xx.fields.length
        }))
      }));
      const Px = new(Zx.get(gx.rootType || 0));
      return new mZ(Px, Zx)
    }, AZ.makeEncodable = function(xx) {
      const px = xx[Symbol.metadata];
      if (!px) return xx;
      const gx = px[Tx];
      if (void 0 === gx) return xx;
      for (let Zx = 0; Zx <= gx; Zx++) {
        const gx = px[Zx];
        gx && mp.defineField(xx, px, Zx, gx.name, gx.type)
      }
      return Object.prototype.hasOwnProperty.call(xx, ox) && delete xx[ox], xx
    };
    class gP {
      zs;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(xx) {
        this.zs = xx, this.zs.LO = this.LO.bind(this)
      }
      get callbacks() {
        return this.zs.root.callbacks
      }
      get state() {
        return this.zs.state
      }
      addCallback(xx, px, gx) {
        return this.zs.root.addCallback(xx, px, gx)
      }
      addCallbackOrWaitCollectionAvailable(xx, px, gx, Zx) {
        let Ux = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bx = () => {};
        const fx = () => bx(),
          zx = xx[px];
        if (zx && void 0 !== zx[Fx]) return Ux = Ux && !1 === this.isTriggering, gx === Px.ADD && Ux && zx.forEach(((xx, px) => {
          Zx(xx, px)
        })), this.addCallback(zx[Fx], gx, Zx);
        {
          let Px;
          return Px = this.addCallback(xx[Fx], px, ((xx, px) => {
            null !== xx && void 0 !== xx && (Px(), bx = this.addCallback(xx[Fx], gx, Zx))
          })), bx = Px, fx
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(xx, px, gx) {
        let Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Zx = Zx && !1 === this.isTriggering;
        const Px = xx[px];
        return Zx && null !== Px && void 0 !== Px && gx(Px, void 0), this.addCallback(xx[Fx], px, gx)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const xx = arguments.length <= 0 ? void 0 : arguments[0],
            px = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(xx[Fx], Px.REPLACE, px)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Px.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Px.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      mC() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Px.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Px.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      fW() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Px.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Px.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(xx, px, gx) {
        let Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Ux = xx.constructor[Symbol.metadata];
        gx || (gx = Object.keys(Ux).filter((xx => !isNaN(Number(xx)))).map((xx => Ux[xx].name)));
        const bx = () => {
          for (const Zx of gx) {
            const gx = xx[Zx];
            void 0 !== gx && (px[Zx] = gx)
          }
        };
        return Zx && bx(), this.addCallback(xx[Fx], Px.REPLACE, bx)
      }
      LO(xx) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let px = 0, gx = xx.length; px < gx; px++) {
          const gx = xx[px],
            Zx = gx.refId,
            Ux = gx.ref,
            bx = this.callbacks[Zx];
          if (bx) {
            if ((gx.op & Px.DELETE) === Px.DELETE && BZ.isSchema(gx.previousValue)) {
              const xx = gx.previousValue[Fx],
                px = this.callbacks[xx]?.[Px.DELETE];
              if (px)
                for (let gx = px.length - 1; gx >= 0; gx--) try {
                  px[gx]()
                } catch (bP) {
                  console.error(bP)
                }
            }
            if (BZ.isSchema(Ux)) {
              if (!this.uniqueRefIds.has(Zx)) {
                const xx = bx[Px.REPLACE];
                if (xx)
                  for (let px = xx.length - 1; px >= 0; px--) try {
                    xx[px]()
                  } catch (bP) {
                    console.error(bP)
                  }
              }
              const xx = bx[gx.field];
              if (xx)
                for (let px = xx.length - 1; px >= 0; px--) try {
                  xx[px](gx.value, gx.previousValue)
                } catch (bP) {
                  console.error(bP)
                }
            } else {
              const xx = gx.dynamicIndex ?? gx.field;
              if ((gx.op & Px.DELETE) === Px.DELETE) {
                if (void 0 !== gx.previousValue) {
                  const px = bx[Px.DELETE];
                  if (px)
                    for (let Zx = px.length - 1; Zx >= 0; Zx--) try {
                      px[Zx](gx.previousValue, xx)
                    } catch (bP) {
                      console.error(bP)
                    }
                }
                if ((gx.op & Px.ADD) === Px.ADD) {
                  const px = bx[Px.ADD];
                  if (px)
                    for (let Zx = px.length - 1; Zx >= 0; Zx--) try {
                      px[Zx](gx.value, xx)
                    } catch (bP) {
                      console.error(bP)
                    }
                }
              } else if ((gx.op & Px.ADD) === Px.ADD && gx.previousValue !== gx.value) {
                const px = bx[Px.ADD];
                if (px)
                  for (let Zx = px.length - 1; Zx >= 0; Zx--) try {
                    px[Zx](gx.value, xx)
                  } catch (bP) {
                    console.error(bP)
                  }
              }
              if (gx.value !== gx.previousValue) {
                const px = bx[Px.REPLACE];
                if (px)
                  for (let Zx = px.length - 1; Zx >= 0; Zx--) try {
                    px[Zx](xx, gx.value)
                  } catch (bP) {
                    console.error(bP)
                  }
              }
            }
            this.uniqueRefIds.add(Zx)
          }
        }
        this.isTriggering = !1
      }
    }
    const ZP = {
      get(xx) {
        if (xx instanceof mZ) return new gP(xx);
        if ("zs" in xx.JY) return new gP(xx.JY.zs);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(xx) {
        if (xx instanceof mZ) return xP(xx);
        if ("zs" in xx.JY) return xP(xx.JY.zs);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (xx, px) => pP(xx, px)
    };
    class PP {
      _free = [];
      _factory;
      _maxSize;
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = xx, this._maxSize = px.maxSize ?? 1 / 0;
        const gx = px.preallocate ?? 0;
        for (let Zx = 0; Zx < gx; Zx++) this._free.push(xx())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(xx) {
        BZ.reset(xx), this._free.length < this._maxSize && this._free.push(xx)
      }
      get size() {
        return this._free.length
      }
    }

    function UP(xx) {
      return new PP((() => new xx), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    hp("map", {
      constructor: UZ
    }), hp("array", {
      constructor: ZZ
    }), hp("set", {
      constructor: FZ
    }), hp("collection", {
      constructor: bZ
    })
  },
  11528: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      __addDisposableResource: () => Qx,
      __assign: () => Ux,
      __asyncDelegator: () => Lx,
      __asyncGenerator: () => ox,
      __asyncValues: () => Tx,
      __await: () => nx,
      __awaiter: () => Nx,
      __classPrivateFieldGet: () => yx,
      __classPrivateFieldIn: () => Jx,
      __classPrivateFieldSet: () => Dx,
      __createBinding: () => Ix,
      __decorate: () => Fx,
      __disposeResources: () => Wx,
      __esDecorate: () => zx,
      __exportStar: () => cx,
      __extends: () => Px,
      __generator: () => lx,
      __importDefault: () => Xx,
      __importStar: () => ex,
      __makeTemplateObject: () => Cx,
      __metadata: () => wx,
      __param: () => fx,
      __propKey: () => sx,
      __read: () => dx,
      __rest: () => bx,
      __rewriteRelativeImportExtension: () => tx,
      __runInitializers: () => kx,
      __setFunctionName: () => ax,
      __spread: () => Yx,
      __spreadArray: () => hx,
      __spreadArrays: () => qx,
      __values: () => vx,
      default: () => Ox
    });
    var Zx = function(xx, px) {
      return Zx = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(xx, px) {
        xx.__proto__ = px
      } || function(xx, px) {
        for (var gx in px) Object.prototype.hasOwnProperty.call(px, gx) && (xx[gx] = px[gx])
      }, Zx(xx, px)
    };

    function Px(xx, px) {
      if ("function" !== typeof px && null !== px) throw new TypeError("Class extends value " + String(px) + " is not a constructor or null");

      function gx() {
        this.constructor = xx
      }
      Zx(xx, px), xx.prototype = null === px ? Object.create(px) : (gx.prototype = px.prototype, new gx)
    }
    var Ux = function() {
      return Ux = Object.assign || function(xx) {
        for (var px, gx = 1, Zx = arguments.length; gx < Zx; gx++)
          for (var Px in px = arguments[gx]) Object.prototype.hasOwnProperty.call(px, Px) && (xx[Px] = px[Px]);
        return xx
      }, Ux.apply(this, arguments)
    };

    function bx(xx, px) {
      var gx = {};
      for (var Zx in xx) Object.prototype.hasOwnProperty.call(xx, Zx) && px.indexOf(Zx) < 0 && (gx[Zx] = xx[Zx]);
      if (null != xx && "function" === typeof Object.getOwnPropertySymbols) {
        var Px = 0;
        for (Zx = Object.getOwnPropertySymbols(xx); Px < Zx.length; Px++) px.indexOf(Zx[Px]) < 0 && Object.prototype.propertyIsEnumerable.call(xx, Zx[Px]) && (gx[Zx[Px]] = xx[Zx[Px]])
      }
      return gx
    }

    function Fx(xx, px, gx, Zx) {
      var Px, Ux = arguments.length,
        bx = Ux < 3 ? px : null === Zx ? Zx = Object.getOwnPropertyDescriptor(px, gx) : Zx;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) bx = Reflect.decorate(xx, px, gx, Zx);
      else
        for (var Fx = xx.length - 1; Fx >= 0; Fx--)(Px = xx[Fx]) && (bx = (Ux < 3 ? Px(bx) : Ux > 3 ? Px(px, gx, bx) : Px(px, gx)) || bx);
      return Ux > 3 && bx && Object.defineProperty(px, gx, bx), bx
    }

    function fx(xx, px) {
      return function(gx, Zx) {
        px(gx, Zx, xx)
      }
    }

    function zx(xx, px, gx, Zx, Px, Ux) {
      function bx(xx) {
        if (void 0 !== xx && "function" !== typeof xx) throw new TypeError("Function expected");
        return xx
      }
      for (var Fx, fx = Zx.kind, zx = "getter" === fx ? "get" : "setter" === fx ? "set" : "value", kx = !px && xx ? Zx.static ? xx : xx.prototype : null, sx = px || (kx ? Object.getOwnPropertyDescriptor(kx, Zx.name) : {}), ax = !1, wx = gx.length - 1; wx >= 0; wx--) {
        var Nx = {};
        for (var lx in Zx) Nx[lx] = "access" === lx ? {} : Zx[lx];
        for (var lx in Zx.access) Nx.access[lx] = Zx.access[lx];
        Nx.addInitializer = function(xx) {
          if (ax) throw new TypeError("Cannot add initializers after decoration has completed");
          Ux.push(bx(xx || null))
        };
        var Ix = (0, gx[wx])("accessor" === fx ? {
          get: sx.get,
          set: sx.set
        } : sx[zx], Nx);
        if ("accessor" === fx) {
          if (void 0 === Ix) continue;
          if (null === Ix || "object" !== typeof Ix) throw new TypeError("Object expected");
          (Fx = bx(Ix.get)) && (sx.get = Fx), (Fx = bx(Ix.set)) && (sx.set = Fx), (Fx = bx(Ix.init)) && Px.unshift(Fx)
        } else(Fx = bx(Ix)) && ("field" === fx ? Px.unshift(Fx) : sx[zx] = Fx)
      }
      kx && Object.defineProperty(kx, Zx.name, sx), ax = !0
    }

    function kx(xx, px, gx) {
      for (var Zx = arguments.length > 2, Px = 0; Px < px.length; Px++) gx = Zx ? px[Px].call(xx, gx) : px[Px].call(xx);
      return Zx ? gx : void 0
    }

    function sx(xx) {
      return "symbol" === typeof xx ? xx : "".concat(xx)
    }

    function ax(xx, px, gx) {
      return "symbol" === typeof px && (px = px.description ? "[".concat(px.description, "]") : ""), Object.defineProperty(xx, "name", {
        configurable: !0,
        value: gx ? "".concat(gx, " ", px) : px
      })
    }

    function wx(xx, px) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(xx, px)
    }

    function Nx(xx, px, gx, Zx) {
      return new(gx || (gx = Promise))((function(Px, Ux) {
        function bx(xx) {
          try {
            fx(Zx.next(xx))
          } catch (px) {
            Ux(px)
          }
        }

        function Fx(xx) {
          try {
            fx(Zx.throw(xx))
          } catch (px) {
            Ux(px)
          }
        }

        function fx(xx) {
          var px;
          xx.done ? Px(xx.value) : (px = xx.value, px instanceof gx ? px : new gx((function(xx) {
            xx(px)
          }))).then(bx, Fx)
        }
        fx((Zx = Zx.apply(xx, px || [])).next())
      }))
    }

    function lx(xx, px) {
      var gx, Zx, Px, Ux = {
          label: 0,
          sent: function() {
            if (1 & Px[0]) throw Px[1];
            return Px[1]
          },
          trys: [],
          ops: []
        },
        bx = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return bx.next = Fx(0), bx.throw = Fx(1), bx.return = Fx(2), "function" === typeof Symbol && (bx[Symbol.iterator] = function() {
        return this
      }), bx;

      function Fx(Fx) {
        return function(fx) {
          return function(Fx) {
            if (gx) throw new TypeError("Generator is already executing.");
            for (; bx && (bx = 0, Fx[0] && (Ux = 0)), Ux;) try {
              if (gx = 1, Zx && (Px = 2 & Fx[0] ? Zx.return : Fx[0] ? Zx.throw || ((Px = Zx.return) && Px.call(Zx), 0) : Zx.next) && !(Px = Px.call(Zx, Fx[1])).done) return Px;
              switch (Zx = 0, Px && (Fx = [2 & Fx[0], Px.value]), Fx[0]) {
                case 0:
                case 1:
                  Px = Fx;
                  break;
                case 4:
                  return Ux.label++, {
                    value: Fx[1],
                    done: !1
                  };
                case 5:
                  Ux.label++, Zx = Fx[1], Fx = [0];
                  continue;
                case 7:
                  Fx = Ux.ops.pop(), Ux.trys.pop();
                  continue;
                default:
                  if (!(Px = (Px = Ux.trys).length > 0 && Px[Px.length - 1]) && (6 === Fx[0] || 2 === Fx[0])) {
                    Ux = 0;
                    continue
                  }
                  if (3 === Fx[0] && (!Px || Fx[1] > Px[0] && Fx[1] < Px[3])) {
                    Ux.label = Fx[1];
                    break
                  }
                  if (6 === Fx[0] && Ux.label < Px[1]) {
                    Ux.label = Px[1], Px = Fx;
                    break
                  }
                  if (Px && Ux.label < Px[2]) {
                    Ux.label = Px[2], Ux.ops.push(Fx);
                    break
                  }
                  Px[2] && Ux.ops.pop(), Ux.trys.pop();
                  continue
              }
              Fx = px.call(xx, Ux)
            } catch (fx) {
              Fx = [6, fx], Zx = 0
            } finally {
              gx = Px = 0
            }
            if (5 & Fx[0]) throw Fx[1];
            return {
              value: Fx[0] ? Fx[1] : void 0,
              done: !0
            }
          }([Fx, fx])
        }
      }
    }
    var Ix = Object.create ? function(xx, px, gx, Zx) {
      void 0 === Zx && (Zx = gx);
      var Px = Object.getOwnPropertyDescriptor(px, gx);
      Px && !("get" in Px ? !px.__esModule : Px.writable || Px.configurable) || (Px = {
        enumerable: !0,
        get: function() {
          return px[gx]
        }
      }), Object.defineProperty(xx, Zx, Px)
    } : function(xx, px, gx, Zx) {
      void 0 === Zx && (Zx = gx), xx[Zx] = px[gx]
    };

    function cx(xx, px) {
      for (var gx in xx) "default" === gx || Object.prototype.hasOwnProperty.call(px, gx) || Ix(px, xx, gx)
    }

    function vx(xx) {
      var px = "function" === typeof Symbol && Symbol.iterator,
        gx = px && xx[px],
        Zx = 0;
      if (gx) return gx.call(xx);
      if (xx && "number" === typeof xx.length) return {
        next: function() {
          return xx && Zx >= xx.length && (xx = void 0), {
            value: xx && xx[Zx++],
            done: !xx
          }
        }
      };
      throw new TypeError(px ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function dx(xx, px) {
      var gx = "function" === typeof Symbol && xx[Symbol.iterator];
      if (!gx) return xx;
      var Zx, Px, Ux = gx.call(xx),
        bx = [];
      try {
        for (;
          (void 0 === px || px-- > 0) && !(Zx = Ux.next()).done;) bx.push(Zx.value)
      } catch (Fx) {
        Px = {
          error: Fx
        }
      } finally {
        try {
          Zx && !Zx.done && (gx = Ux.return) && gx.call(Ux)
        } finally {
          if (Px) throw Px.error
        }
      }
      return bx
    }

    function Yx() {
      for (var xx = [], px = 0; px < arguments.length; px++) xx = xx.concat(dx(arguments[px]));
      return xx
    }

    function qx() {
      for (var xx = 0, px = 0, gx = arguments.length; px < gx; px++) xx += arguments[px].length;
      var Zx = Array(xx),
        Px = 0;
      for (px = 0; px < gx; px++)
        for (var Ux = arguments[px], bx = 0, Fx = Ux.length; bx < Fx; bx++, Px++) Zx[Px] = Ux[bx];
      return Zx
    }

    function hx(xx, px, gx) {
      if (gx || 2 === arguments.length)
        for (var Zx, Px = 0, Ux = px.length; Px < Ux; Px++) !Zx && Px in px || (Zx || (Zx = Array.prototype.slice.call(px, 0, Px)), Zx[Px] = px[Px]);
      return xx.concat(Zx || Array.prototype.slice.call(px))
    }

    function nx(xx) {
      return this instanceof nx ? (this.v = xx, this) : new nx(xx)
    }

    function ox(xx, px, gx) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Zx, Px = gx.apply(xx, px || []),
        Ux = [];
      return Zx = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), bx("next"), bx("throw"), bx("return", (function(xx) {
        return function(px) {
          return Promise.resolve(px).then(xx, zx)
        }
      })), Zx[Symbol.asyncIterator] = function() {
        return this
      }, Zx;

      function bx(xx, px) {
        Px[xx] && (Zx[xx] = function(px) {
          return new Promise((function(gx, Zx) {
            Ux.push([xx, px, gx, Zx]) > 1 || Fx(xx, px)
          }))
        }, px && (Zx[xx] = px(Zx[xx])))
      }

      function Fx(xx, px) {
        try {
          (gx = Px[xx](px)).value instanceof nx ? Promise.resolve(gx.value.v).then(fx, zx) : kx(Ux[0][2], gx)
        } catch (Zx) {
          kx(Ux[0][3], Zx)
        }
        var gx
      }

      function fx(xx) {
        Fx("next", xx)
      }

      function zx(xx) {
        Fx("throw", xx)
      }

      function kx(xx, px) {
        xx(px), Ux.shift(), Ux.length && Fx(Ux[0][0], Ux[0][1])
      }
    }

    function Lx(xx) {
      var px, gx;
      return px = {}, Zx("next"), Zx("throw", (function(xx) {
        throw xx
      })), Zx("return"), px[Symbol.iterator] = function() {
        return this
      }, px;

      function Zx(Zx, Px) {
        px[Zx] = xx[Zx] ? function(px) {
          return (gx = !gx) ? {
            value: nx(xx[Zx](px)),
            done: !1
          } : Px ? Px(px) : px
        } : Px
      }
    }

    function Tx(xx) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var px, gx = xx[Symbol.asyncIterator];
      return gx ? gx.call(xx) : (xx = vx(xx), px = {}, Zx("next"), Zx("throw"), Zx("return"), px[Symbol.asyncIterator] = function() {
        return this
      }, px);

      function Zx(gx) {
        px[gx] = xx[gx] && function(px) {
          return new Promise((function(Zx, Px) {
            (function(xx, px, gx, Zx) {
              Promise.resolve(Zx).then((function(px) {
                xx({
                  value: px,
                  done: gx
                })
              }), px)
            })(Zx, Px, (px = xx[gx](px)).done, px.value)
          }))
        }
      }
    }

    function Cx(xx, px) {
      return Object.defineProperty ? Object.defineProperty(xx, "raw", {
        value: px
      }) : xx.raw = px, xx
    }
    var Hx = Object.create ? function(xx, px) {
        Object.defineProperty(xx, "default", {
          enumerable: !0,
          value: px
        })
      } : function(xx, px) {
        xx.default = px
      },
      Bx = function(xx) {
        return Bx = Object.getOwnPropertyNames || function(xx) {
          var px = [];
          for (var gx in xx) Object.prototype.hasOwnProperty.call(xx, gx) && (px[px.length] = gx);
          return px
        }, Bx(xx)
      };

    function ex(xx) {
      if (xx && xx.__esModule) return xx;
      var px = {};
      if (null != xx)
        for (var gx = Bx(xx), Zx = 0; Zx < gx.length; Zx++) "default" !== gx[Zx] && Ix(px, xx, gx[Zx]);
      return Hx(px, xx), px
    }

    function Xx(xx) {
      return xx && xx.__esModule ? xx : {
        default: xx
      }
    }

    function yx(xx, px, gx, Zx) {
      if ("a" === gx && !Zx) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof px ? xx !== px || !Zx : !px.has(xx)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === gx ? Zx : "a" === gx ? Zx.call(xx) : Zx ? Zx.value : px.get(xx)
    }

    function Dx(xx, px, gx, Zx, Px) {
      if ("m" === Zx) throw new TypeError("Private method is not writable");
      if ("a" === Zx && !Px) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof px ? xx !== px || !Px : !px.has(xx)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Zx ? Px.call(xx, gx) : Px ? Px.value = gx : px.set(xx, gx), gx
    }

    function Jx(xx, px) {
      if (null === px || "object" !== typeof px && "function" !== typeof px) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof xx ? px === xx : xx.has(px)
    }

    function Qx(xx, px, gx) {
      if (null !== px && void 0 !== px) {
        if ("object" !== typeof px && "function" !== typeof px) throw new TypeError("Object expected.");
        var Zx, Px;
        if (gx) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Zx = px[Symbol.asyncDispose]
        }
        if (void 0 === Zx) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Zx = px[Symbol.dispose], gx && (Px = Zx)
        }
        if ("function" !== typeof Zx) throw new TypeError("Object not disposable.");
        Px && (Zx = function() {
          try {
            Px.call(this)
          } catch (xx) {
            return Promise.reject(xx)
          }
        }), xx.stack.push({
          value: px,
          dispose: Zx,
          async: gx
        })
      } else gx && xx.stack.push({
        async: !0
      });
      return px
    }
    var Kx = "function" === typeof SuppressedError ? SuppressedError : function(xx, px, gx) {
      var Zx = new Error(gx);
      return Zx.name = "SuppressedError", Zx.error = xx, Zx.suppressed = px, Zx
    };

    function Wx(xx) {
      function px(px) {
        xx.error = xx.hasError ? new Kx(px, xx.error, "An error was suppressed during disposal.") : px, xx.hasError = !0
      }
      var gx, Zx = 0;
      return function Px() {
        for (; gx = xx.stack.pop();) try {
          if (!gx.async && 1 === Zx) return Zx = 0, xx.stack.push(gx), Promise.resolve().then(Px);
          if (gx.dispose) {
            var Ux = gx.dispose.call(gx.value);
            if (gx.async) return Zx |= 2, Promise.resolve(Ux).then(Px, (function(xx) {
              return px(xx), Px()
            }))
          } else Zx |= 1
        } catch (bx) {
          px(bx)
        }
        if (1 === Zx) return xx.hasError ? Promise.reject(xx.error) : Promise.resolve();
        if (xx.hasError) throw xx.error
      }()
    }

    function tx(xx, px) {
      return "string" === typeof xx && /^\.\.?\//.test(xx) ? xx.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(xx, gx, Zx, Px, Ux) {
        return gx ? px ? ".jsx" : ".js" : !Zx || Px && Ux ? Zx + Px + "." + Ux.toLowerCase() + "js" : xx
      })) : xx
    }
    const Ox = {
      __extends: Px,
      __assign: Ux,
      __rest: bx,
      __decorate: Fx,
      __param: fx,
      __esDecorate: zx,
      __runInitializers: kx,
      __propKey: sx,
      __setFunctionName: ax,
      __metadata: wx,
      __awaiter: Nx,
      __generator: lx,
      __createBinding: Ix,
      __exportStar: cx,
      __values: vx,
      __read: dx,
      __spread: Yx,
      __spreadArrays: qx,
      __spreadArray: hx,
      __await: nx,
      __asyncGenerator: ox,
      __asyncDelegator: Lx,
      __asyncValues: Tx,
      __makeTemplateObject: Cx,
      __importStar: ex,
      __importDefault: Xx,
      __classPrivateFieldGet: yx,
      __classPrivateFieldSet: Dx,
      __classPrivateFieldIn: Jx,
      __addDisposableResource: Qx,
      __disposeResources: Wx,
      __rewriteRelativeImportExtension: tx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);