(() => {
	var e = {
			873: (e, t, n) => {
				var o = n(325).Symbol;
				e.exports = o;
			},
			932: (e) => {
				e.exports = function (e, t) {
					for (
						var n = -1, o = null == e ? 0 : e.length, r = Array(o);
						++n < o;

					)
						r[n] = t(e[n], n, e);
					return r;
				};
			},
			882: (e) => {
				e.exports = function (e, t, n, o) {
					var r = -1,
						i = null == e ? 0 : e.length;
					for (o && i && (n = e[++r]); ++r < i; )
						n = t(n, e[r], r, e);
					return n;
				};
			},
			74: (e) => {
				e.exports = function (e) {
					return e.split('');
				};
			},
			733: (e) => {
				var t = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
				e.exports = function (e) {
					return e.match(t) || [];
				};
			},
			552: (e, t, n) => {
				var o = n(873),
					r = n(659),
					i = n(350),
					a = o ? o.toStringTag : void 0;
				e.exports = function (e) {
					return null == e
						? void 0 === e
							? '[object Undefined]'
							: '[object Null]'
						: a && a in Object(e)
							? r(e)
							: i(e);
				};
			},
			171: (e) => {
				e.exports = function (e) {
					return function (t) {
						return null == e ? void 0 : e[t];
					};
				};
			},
			160: (e) => {
				e.exports = function (e, t, n) {
					var o = -1,
						r = e.length;
					t < 0 && (t = -t > r ? 0 : r + t),
						(n = n > r ? r : n) < 0 && (n += r),
						(r = t > n ? 0 : (n - t) >>> 0),
						(t >>>= 0);
					for (var i = Array(r); ++o < r; ) i[o] = e[o + t];
					return i;
				};
			},
			556: (e, t, n) => {
				var o = n(873),
					r = n(932),
					i = n(449),
					a = n(394),
					s = o ? o.prototype : void 0,
					l = s ? s.toString : void 0;
				e.exports = function e(t) {
					if ('string' == typeof t) return t;
					if (i(t)) return r(t, e) + '';
					if (a(t)) return l ? l.call(t) : '';
					var n = t + '';
					return '0' == n && 1 / t == -1 / 0 ? '-0' : n;
				};
			},
			754: (e, t, n) => {
				var o = n(160);
				e.exports = function (e, t, n) {
					var r = e.length;
					return (
						(n = void 0 === n ? r : n),
						!t && n >= r ? e : o(e, t, n)
					);
				};
			},
			507: (e, t, n) => {
				var o = n(754),
					r = n(698),
					i = n(912),
					a = n(222);
				e.exports = function (e) {
					return function (t) {
						t = a(t);
						var n = r(t) ? i(t) : void 0,
							s = n ? n[0] : t.charAt(0),
							l = n ? o(n, 1).join('') : t.slice(1);
						return s[e]() + l;
					};
				};
			},
			539: (e, t, n) => {
				var o = n(882),
					r = n(828),
					i = n(645),
					a = RegExp("['’]", 'g');
				e.exports = function (e) {
					return function (t) {
						return o(i(r(t).replace(a, '')), e, '');
					};
				};
			},
			647: (e, t, n) => {
				var o = n(171)({
					À: 'A',
					Á: 'A',
					Â: 'A',
					Ã: 'A',
					Ä: 'A',
					Å: 'A',
					à: 'a',
					á: 'a',
					â: 'a',
					ã: 'a',
					ä: 'a',
					å: 'a',
					Ç: 'C',
					ç: 'c',
					Ð: 'D',
					ð: 'd',
					È: 'E',
					É: 'E',
					Ê: 'E',
					Ë: 'E',
					è: 'e',
					é: 'e',
					ê: 'e',
					ë: 'e',
					Ì: 'I',
					Í: 'I',
					Î: 'I',
					Ï: 'I',
					ì: 'i',
					í: 'i',
					î: 'i',
					ï: 'i',
					Ñ: 'N',
					ñ: 'n',
					Ò: 'O',
					Ó: 'O',
					Ô: 'O',
					Õ: 'O',
					Ö: 'O',
					Ø: 'O',
					ò: 'o',
					ó: 'o',
					ô: 'o',
					õ: 'o',
					ö: 'o',
					ø: 'o',
					Ù: 'U',
					Ú: 'U',
					Û: 'U',
					Ü: 'U',
					ù: 'u',
					ú: 'u',
					û: 'u',
					ü: 'u',
					Ý: 'Y',
					ý: 'y',
					ÿ: 'y',
					Æ: 'Ae',
					æ: 'ae',
					Þ: 'Th',
					þ: 'th',
					ß: 'ss',
					Ā: 'A',
					Ă: 'A',
					Ą: 'A',
					ā: 'a',
					ă: 'a',
					ą: 'a',
					Ć: 'C',
					Ĉ: 'C',
					Ċ: 'C',
					Č: 'C',
					ć: 'c',
					ĉ: 'c',
					ċ: 'c',
					č: 'c',
					Ď: 'D',
					Đ: 'D',
					ď: 'd',
					đ: 'd',
					Ē: 'E',
					Ĕ: 'E',
					Ė: 'E',
					Ę: 'E',
					Ě: 'E',
					ē: 'e',
					ĕ: 'e',
					ė: 'e',
					ę: 'e',
					ě: 'e',
					Ĝ: 'G',
					Ğ: 'G',
					Ġ: 'G',
					Ģ: 'G',
					ĝ: 'g',
					ğ: 'g',
					ġ: 'g',
					ģ: 'g',
					Ĥ: 'H',
					Ħ: 'H',
					ĥ: 'h',
					ħ: 'h',
					Ĩ: 'I',
					Ī: 'I',
					Ĭ: 'I',
					Į: 'I',
					İ: 'I',
					ĩ: 'i',
					ī: 'i',
					ĭ: 'i',
					į: 'i',
					ı: 'i',
					Ĵ: 'J',
					ĵ: 'j',
					Ķ: 'K',
					ķ: 'k',
					ĸ: 'k',
					Ĺ: 'L',
					Ļ: 'L',
					Ľ: 'L',
					Ŀ: 'L',
					Ł: 'L',
					ĺ: 'l',
					ļ: 'l',
					ľ: 'l',
					ŀ: 'l',
					ł: 'l',
					Ń: 'N',
					Ņ: 'N',
					Ň: 'N',
					Ŋ: 'N',
					ń: 'n',
					ņ: 'n',
					ň: 'n',
					ŋ: 'n',
					Ō: 'O',
					Ŏ: 'O',
					Ő: 'O',
					ō: 'o',
					ŏ: 'o',
					ő: 'o',
					Ŕ: 'R',
					Ŗ: 'R',
					Ř: 'R',
					ŕ: 'r',
					ŗ: 'r',
					ř: 'r',
					Ś: 'S',
					Ŝ: 'S',
					Ş: 'S',
					Š: 'S',
					ś: 's',
					ŝ: 's',
					ş: 's',
					š: 's',
					Ţ: 'T',
					Ť: 'T',
					Ŧ: 'T',
					ţ: 't',
					ť: 't',
					ŧ: 't',
					Ũ: 'U',
					Ū: 'U',
					Ŭ: 'U',
					Ů: 'U',
					Ű: 'U',
					Ų: 'U',
					ũ: 'u',
					ū: 'u',
					ŭ: 'u',
					ů: 'u',
					ű: 'u',
					ų: 'u',
					Ŵ: 'W',
					ŵ: 'w',
					Ŷ: 'Y',
					ŷ: 'y',
					Ÿ: 'Y',
					Ź: 'Z',
					Ż: 'Z',
					Ž: 'Z',
					ź: 'z',
					ż: 'z',
					ž: 'z',
					Ĳ: 'IJ',
					ĳ: 'ij',
					Œ: 'Oe',
					œ: 'oe',
					ŉ: "'n",
					ſ: 's',
				});
				e.exports = o;
			},
			840: (e, t, n) => {
				var o =
					'object' == typeof n.g &&
					n.g &&
					n.g.Object === Object &&
					n.g;
				e.exports = o;
			},
			659: (e, t, n) => {
				var o = n(873),
					r = Object.prototype,
					i = r.hasOwnProperty,
					a = r.toString,
					s = o ? o.toStringTag : void 0;
				e.exports = function (e) {
					var t = i.call(e, s),
						n = e[s];
					try {
						e[s] = void 0;
						var o = !0;
					} catch (e) {}
					var r = a.call(e);
					return o && (t ? (e[s] = n) : delete e[s]), r;
				};
			},
			698: (e) => {
				var t = RegExp(
					'[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]'
				);
				e.exports = function (e) {
					return t.test(e);
				};
			},
			434: (e) => {
				var t =
					/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
				e.exports = function (e) {
					return t.test(e);
				};
			},
			350: (e) => {
				var t = Object.prototype.toString;
				e.exports = function (e) {
					return t.call(e);
				};
			},
			325: (e, t, n) => {
				var o = n(840),
					r =
						'object' == typeof self &&
						self &&
						self.Object === Object &&
						self,
					i = o || r || Function('return this')();
				e.exports = i;
			},
			912: (e, t, n) => {
				var o = n(74),
					r = n(698),
					i = n(54);
				e.exports = function (e) {
					return r(e) ? i(e) : o(e);
				};
			},
			54: (e) => {
				var t = '\\ud800-\\udfff',
					n = '[' + t + ']',
					o = '[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]',
					r = '\\ud83c[\\udffb-\\udfff]',
					i = '[^' + t + ']',
					a = '(?:\\ud83c[\\udde6-\\uddff]){2}',
					s = '[\\ud800-\\udbff][\\udc00-\\udfff]',
					l = '(?:' + o + '|' + r + ')?',
					c = '[\\ufe0e\\ufe0f]?',
					u =
						c +
						l +
						'(?:\\u200d(?:' +
						[i, a, s].join('|') +
						')' +
						c +
						l +
						')*',
					d = '(?:' + [i + o + '?', o, a, s, n].join('|') + ')',
					h = RegExp(r + '(?=' + r + ')|' + d + u, 'g');
				e.exports = function (e) {
					return e.match(h) || [];
				};
			},
			225: (e) => {
				var t = '\\ud800-\\udfff',
					n = '\\u2700-\\u27bf',
					o = 'a-z\\xdf-\\xf6\\xf8-\\xff',
					r = 'A-Z\\xc0-\\xd6\\xd8-\\xde',
					i =
						'\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000',
					a = '[' + i + ']',
					s = '\\d+',
					l = '[' + n + ']',
					c = '[' + o + ']',
					u = '[^' + t + i + s + n + o + r + ']',
					d = '(?:\\ud83c[\\udde6-\\uddff]){2}',
					h = '[\\ud800-\\udbff][\\udc00-\\udfff]',
					p = '[' + r + ']',
					f = '(?:' + c + '|' + u + ')',
					g = '(?:' + p + '|' + u + ')',
					m = "(?:['’](?:d|ll|m|re|s|t|ve))?",
					v = "(?:['’](?:D|LL|M|RE|S|T|VE))?",
					b =
						'(?:[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]|\\ud83c[\\udffb-\\udfff])?',
					y = '[\\ufe0e\\ufe0f]?',
					w =
						y +
						b +
						'(?:\\u200d(?:' +
						['[^' + t + ']', d, h].join('|') +
						')' +
						y +
						b +
						')*',
					_ = '(?:' + [l, d, h].join('|') + ')' + w,
					k = RegExp(
						[
							p +
								'?' +
								c +
								'+' +
								m +
								'(?=' +
								[a, p, '$'].join('|') +
								')',
							g +
								'+' +
								v +
								'(?=' +
								[a, p + f, '$'].join('|') +
								')',
							p + '?' + f + '+' + m,
							p + '+' + v,
							'\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])',
							'\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])',
							s,
							_,
						].join('|'),
						'g'
					);
				e.exports = function (e) {
					return e.match(k) || [];
				};
			},
			58: (e, t, n) => {
				var o = n(792),
					r = n(539)(function (e, t, n) {
						return (t = t.toLowerCase()), e + (n ? o(t) : t);
					});
				e.exports = r;
			},
			792: (e, t, n) => {
				var o = n(222),
					r = n(808);
				e.exports = function (e) {
					return r(o(e).toLowerCase());
				};
			},
			828: (e, t, n) => {
				var o = n(647),
					r = n(222),
					i = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
					a = RegExp(
						'[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]',
						'g'
					);
				e.exports = function (e) {
					return (e = r(e)) && e.replace(i, o).replace(a, '');
				};
			},
			449: (e) => {
				var t = Array.isArray;
				e.exports = t;
			},
			346: (e) => {
				e.exports = function (e) {
					return null != e && 'object' == typeof e;
				};
			},
			394: (e, t, n) => {
				var o = n(552),
					r = n(346);
				e.exports = function (e) {
					return (
						'symbol' == typeof e ||
						(r(e) && '[object Symbol]' == o(e))
					);
				};
			},
			222: (e, t, n) => {
				var o = n(556);
				e.exports = function (e) {
					return null == e ? '' : o(e);
				};
			},
			808: (e, t, n) => {
				var o = n(507)('toUpperCase');
				e.exports = o;
			},
			645: (e, t, n) => {
				var o = n(733),
					r = n(434),
					i = n(222),
					a = n(225);
				e.exports = function (e, t, n) {
					return (
						(e = i(e)),
						void 0 === (t = n ? void 0 : t)
							? r(e)
								? a(e)
								: o(e)
							: e.match(t) || []
					);
				};
			},
		},
		t = {};
	function n(o) {
		var r = t[o];
		if (void 0 !== r) return r.exports;
		var i = (t[o] = { exports: {} });
		return e[o](i, i.exports, n), i.exports;
	}
	(n.n = (e) => {
		var t = e && e.__esModule ? () => e.default : () => e;
		return n.d(t, { a: t }), t;
	}),
		(n.d = (e, t) => {
			for (var o in t)
				n.o(t, o) &&
					!n.o(e, o) &&
					Object.defineProperty(e, o, { enumerable: !0, get: t[o] });
		}),
		(n.g = (function () {
			if ('object' == typeof globalThis) return globalThis;
			try {
				return this || new Function('return this')();
			} catch (e) {
				if ('object' == typeof window) return window;
			}
		})()),
		(n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
		(() => {
			'use strict';
			var e = n(58),
				t = n.n(e);
			const o = (e) => {
					const t = document.querySelector('.main-nav'),
						n = t ? t.offsetHeight : 0,
						o =
							'string' == typeof e
								? document.querySelector(e)
								: e;
					o &&
						window.scrollTo({
							top: o.offsetTop - n,
							behavior: 'smooth',
						});
				},
				r = (e) => {
					const t = document.getElementById(e);
					if (!t) throw Error('Cannot find ' + e);
					return JSON.parse(t.innerHTML);
				},
				i = (e) => {
					const t = document.createElement('li');
					return (
						t.classList.add('side-links-list__item'),
						(t.innerHTML = `\n        <a href="${e.url}"\n           class="side-links-list__link"\n           target="_blank">\n            ${e.title}\n        </a>\n        <button class="side-links-list__remove-btn side-links-list__remove-btn--${e.type}"\n                aria-label="Poista tämä linkki"\n                ${'custom' === e.type ? `data-custom-link-name="${e.title}" data-custom-link-url="${e.url}"` : `data-link-url="${e.url}"`}>\n            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">\n              <g fill="none" fill-rule="evenodd">\n                <rect width="24" height="24"></rect>\n                <path fill="currentColor" d="M12,3 C7.02943725,3 3,7.02943725 3,12 C3,16.9705627 7.02943725,21 12,21 C16.9705627,21 21,16.9705627 21,12 C21,7.02943725 16.9705627,3 12,3 Z M15,7.5 L16.5,9 L13.5,12 L16.5,15 L15,16.5 L12,13.5 L9,16.5 L7.5,15 L10.5,12 L7.5,9 L9,7.5 L12,10.5 L15,7.5 Z"></path>\n              </g>\n            </svg>\n        </button>\n    `),
						t
					);
				},
				a = document.querySelector('.side-links-list__edit-link'),
				s = document.querySelector('.side-links-list-box'),
				l = a?.querySelector('span'),
				c = document.querySelector(
					'.side-links-list__reset-btn--final'
				),
				u = document.querySelector('.own-links__submit-btn'),
				d = document.querySelector('#own-link-name'),
				h = document.querySelector('#own-link-url'),
				p = document.querySelector(
					'.own-links__add-new-form-notifications'
				),
				f = document.querySelector('#own-links__add-new-form'),
				g = document.querySelector('.side-links-list'),
				m = r('opehuone-variables'),
				v = ({
					btnClass: e,
					urlAttr: t,
					nameAttr: n = null,
					action: o,
				}) => {
					document.addEventListener('click', (r) => {
						const i = r.target.closest(e);
						if (!i) return;
						if (
							(r.preventDefault(),
							!confirm('Haluatko varmasti poistaa tämän linkin?'))
						)
							return;
						const a = i.getAttribute(t),
							s = n ? i.getAttribute(n) : null,
							l = i.closest('.side-links-list__item');
						l && l.remove();
						const c = {
							action: o,
							userId: m.userId,
							url: a,
							nonce: m.opehuoneNonce,
						};
						s && (c.urlName = s),
							fetch(m.ajaxUrl, {
								method: 'POST',
								headers: {
									'Content-Type':
										'application/x-www-form-urlencoded',
								},
								body: new URLSearchParams(c),
							})
								.then((e) => {
									if (!e.ok)
										throw new Error(
											`HTTP error! Status: ${e.status}`
										);
									return e.json();
								})
								.catch((e) => console.error('AJAX Error:', e));
					});
				},
				b = () => {
					(() => {
						if (!a || !s || !l) return;
						const e = l.textContent;
						a.addEventListener('click', () => {
							s.classList.toggle(
								'side-links-list-box--modification-ongoing'
							),
								(l.textContent =
									l.textContent === e
										? 'Poistu muokkaustilasta'
										: e);
						});
					})(),
						f &&
							f.addEventListener('submit', (e) => {
								e.preventDefault();
								let t = !0,
									n = d.value.trim();
								const o = h.value.trim();
								n || (t = !1),
									((e) => {
										let t;
										try {
											t = new URL(e);
										} catch (e) {
											return !1;
										}
										return (
											'http:' === t.protocol ||
											'https:' === t.protocol
										);
									})(o) || (t = !1),
									n.length > 50 && (n = n.slice(0, 50)),
									(p.style.display = 'block'),
									t
										? ((p.textContent =
												'Uutta linkkiä lisätään...'),
											u.classList.add('is-disabled'),
											fetch(m.ajaxUrl, {
												method: 'POST',
												headers: {
													'Content-Type':
														'application/x-www-form-urlencoded',
												},
												body: new URLSearchParams({
													action: 'add_new_own_link',
													userId: m.userId,
													urlName: n,
													url: o,
													nonce: m.opehuoneNonce,
												}),
											})
												.then((e) => {
													if (!e.ok)
														throw new Error(
															`HTTP error! Status: ${e.status}`
														);
													return e.json();
												})
												.then((e) => {
													u.classList.remove(
														'is-disabled'
													),
														(d.value = ''),
														(h.value = '');
													const t = e.data;
													if (!t || !t.title)
														throw new Error(
															'Invalid Ajax response: missing link data'
														);
													const n = Array.from(
														g.querySelectorAll(
															'.side-links-list__item'
														)
													);
													let o = !1;
													n.forEach((e) => {
														if (o) return;
														const n = e
															.querySelector(
																'.side-links-list__link'
															)
															.textContent.trim();
														t.title.localeCompare(
															n,
															'fi',
															{
																sensitivity:
																	'base',
															}
														) < 0 &&
															(g.insertBefore(
																i(t),
																e
															),
															(o = !0));
													}),
														o ||
															g.appendChild(i(t)),
														setTimeout(() => {
															(p.innerHTML =
																'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M21 7L10 18L4.5 12.5L6 11L10 15L19.5 5.5L21 7Z" fill="black"/></svg> Linkki lisätty.'),
																setTimeout(
																	() => {
																		p.style.display =
																			'none';
																	},
																	3e3
																);
														}, 1e3);
												})
												.catch((e) => {
													console.error(
														'AJAX Error:',
														e
													),
														(p.innerHTML =
															'Tapahtui virhe linkkiä lisättäessä.');
												}))
										: (p.innerHTML =
												'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M18 7.5L13.5 12L18 16.5L16.5 18L12 13.5L7.5 18L6 16.5L10.5 12L6 7.5L7.5 6L12 10.5L16.5 6L18 7.5Z" fill="black"/></svg> Linkin lisääminen ei onnistunut. Annoithan linkille nimen ja osoitteen. Huomaathan, että linkin pitää alkaa joko http:// tai https://.');
							}),
						v({
							btnClass: '.side-links-list__remove-btn--custom',
							urlAttr: 'data-custom-link-url',
							nameAttr: 'data-custom-link-name',
							action: 'remove_custom_link',
						}),
						v({
							btnClass: '.side-links-list__remove-btn--default',
							urlAttr: 'data-link-url',
							action: 'remove_default_link',
						}),
						c &&
							c.addEventListener('click', (e) => {
								e.preventDefault(),
									confirm(
										'Haluatko varmasti palauttaa kaikki linkit?'
									) &&
										fetch(m.ajaxUrl, {
											method: 'POST',
											headers: {
												'Content-Type':
													'application/x-www-form-urlencoded',
											},
											body: new URLSearchParams({
												action: 'reset_own_links',
												user_id: m.userId,
												nonce: m.opehuoneNonce,
											}),
										})
											.then((e) => {
												if (!e.ok)
													throw new Error(
														`HTTP error! Status: ${e.status}`
													);
												return e.json();
											})
											.then(() => {
												location.reload();
											})
											.catch((e) =>
												console.error('AJAX Error:', e)
											);
							});
				},
				y = r('opehuone-variables'),
				w = (e) => {
					const t =
						'true' === e.getAttribute('aria-expanded')
							? 'false'
							: 'true';
					e.setAttribute('aria-expanded', t);
				},
				_ = () => {
					document
						.querySelectorAll(
							'#sidebar-nav .sidemenu-current-page-ancestor, #sidebar-nav .sidemenu-current-page'
						)
						.forEach((e) => {
							e.classList.add('sidemenu-page-item--opened');
							const t = e.querySelector(
								'button[data-page-nav-toggle="sub-menu"]'
							);
							t && w(t);
						}),
						document
							.querySelectorAll('.sidemenu-toggle')
							.forEach((e) => {
								e.addEventListener('click', (e) => {
									e.preventDefault();
									const t = e.currentTarget,
										n = t.closest('li.sidemenu-page-item');
									n &&
										n.classList.toggle(
											'sidemenu-page-item--opened'
										),
										w(t);
								});
							});
				},
				k = r('opehuone-variables'),
				x = (e, t) => {
					if (
						e &&
						(e.addEventListener('change', (t) => {
							E(e, t.target);
						}),
						t)
					) {
						const t = e.querySelector(
							'.front-page-posts-filter__checkbox-input:checked'
						);
						t && E(e, t);
					}
				},
				E = (e, t) => {
					const n = e.getAttribute('data-target');
					if (
						!t.classList.contains(
							'front-page-posts-filter__checkbox-input'
						)
					)
						return;
					const o = Array.from(
							e.querySelectorAll(
								'.front-page-posts-filter__checkbox-input:checked'
							)
						).map((e) => e.value),
						r =
							document.querySelector('article.content')?.dataset
								.currentPageId;
					if (0 === o.length)
						return (
							console.log(
								'Ei valintoja, palautetaan alkuperäinen valikko'
							),
							void fetch(window.location.href)
								.then((e) => e.text())
								.then((e) => {
									const t = new DOMParser()
											.parseFromString(e, 'text/html')
											.querySelector('aside'),
										n = document.querySelector('aside');
									t &&
										n &&
										((n.innerHTML = t.innerHTML), _());
								})
								.catch((e) =>
									console.error(
										'Virhe alkuperäisen valikon palautuksessa:',
										e
									)
								)
						);
					fetch(k.ajaxUrl, {
						method: 'POST',
						headers: {
							'Content-Type': 'application/x-www-form-urlencoded',
						},
						body: new URLSearchParams({
							action: `update_front_page_${n}`,
							cornerLabels: o,
							userId: k.userId,
							currentPageId: r,
						}),
					})
						.then((e) => {
							if (!e.ok)
								throw new Error(
									`HTTP error! Status: ${e.status}`
								);
							return e.json();
						})
						.then((e) => {
							const t =
									'posts' === n
										? '.b-posts-row'
										: 'training' === n
											? '.b-training-row'
											: 'aside',
								o = document.querySelector(t);
							o &&
								((o.innerHTML = e.data.output),
								'pages' === n && _());
						})
						.catch((e) => console.error('AJAX Error:', e));
				};
			document.addEventListener('DOMContentLoaded', () => {
				if (!document.querySelector('#front-page-filter-pages')) return;
				const e = document.querySelectorAll(
					'input[name="cornerlabels[]"]'
				);
				e.forEach((t) => {
					t.addEventListener('change', () => {
						const t = new URLSearchParams(window.location.search),
							n = Array.from(e)
								.filter((e) => e.checked)
								.map((e) => e.value);
						n.length > 0
							? t.set('cornerlabels', n.join(','))
							: t.delete('cornerlabels');
						const o = window.location.pathname + '?' + t.toString();
						window.history.replaceState({}, '', o);
					});
				});
			});
			const S = document.querySelector('.profile-opener'),
				T = document.querySelector('.profile-opener-dropdown'),
				j = () => {
					jQuery('.services-column__link').on('click', (e) => {
						const t = jQuery(e.currentTarget).attr('data-post-id');
						t &&
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'update_service_open_count',
									postId: t,
									metaKey: '_service_clicks',
								},
								success: function () {},
							});
					});
				},
				D = () => {
					jQuery('.all-services-toggler').on('click', (e) => {
						e.preventDefault();
						const t = jQuery(e.currentTarget),
							n = jQuery('.services-row--inactive');
						t.toggleClass('all-services-toggler--open'),
							t.attr('aria-expanded', (e, t) =>
								'true' === t ? 'false' : 'true'
							),
							n.slideToggle(800);
					});
				},
				C = () => {
					jQuery(document).on(
						'click',
						'.services-item-dropdown__link--add',
						(e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget);
							t.addClass('disabled');
							const n = t.attr('data-item-id'),
								o = jQuery('.services-row--active'),
								r = t.closest('.services-column');
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'add_service_to_favorites',
									service_id: n,
									user_id: opehuone_js.user_id,
								},
								success: function (e) {
									r.fadeOut(), o.html(e), O();
								},
							});
						}
					);
				},
				L = () => {
					const e = jQuery('.services-row--inactive');
					e.hide(),
						jQuery(document).on(
							'click',
							'.services-item-dropdown__link--remove',
							(t) => {
								t.preventDefault();
								const n = jQuery(t.currentTarget);
								n.addClass('disabled');
								const o = n.attr('data-item-id'),
									r = n.closest('.services-column');
								jQuery.ajax({
									url: opehuone_js.ajax_url,
									type: 'POST',
									data: {
										action: 'remove_service_from_favorites',
										service_id: o,
										user_id: opehuone_js.user_id,
									},
									success: function (t) {
										r.fadeOut(), e.html(t);
									},
								}),
									O();
							}
						);
				},
				A = () => {
					jQuery(document).on(
						'click',
						'.services-column__toggler',
						(e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget);
							jQuery('.services-column__toggler').each(
								function () {
									const e = jQuery(this),
										n = e.next('.services-item-dropdown');
									if (e.is(t)) {
										const t = n.hasClass(
											'services-item-dropdown--open'
										);
										if (
											(n.toggleClass(
												'services-item-dropdown--open',
												!t
											),
											e.attr('aria-expanded', String(!t)),
											t)
										)
											n.css({ left: '', right: '' });
										else {
											n.css({ left: '', right: '' });
											const e =
												n[0].getBoundingClientRect();
											e.left < 0
												? n.css({
														left: '0',
														right: 'auto',
													})
												: e.right > window.innerWidth &&
													n.css({
														right: '0',
														left: 'auto',
													});
										}
									} else
										n.removeClass(
											'services-item-dropdown--open'
										),
											e.attr('aria-expanded', 'false'),
											n.css({ left: '', right: '' });
								}
							);
						}
					),
						jQuery(document).on('click', function (e) {
							jQuery(e.target).closest(
								'.services-column__toggler'
							).length ||
								jQuery(e.target).closest(
									'.services-item-dropdown'
								).length ||
								(jQuery('.services-item-dropdown').removeClass(
									'services-item-dropdown--open'
								),
								jQuery('.services-column__toggler').attr(
									'aria-expanded',
									'false'
								),
								jQuery('.services-item-dropdown').css({
									left: '',
									right: '',
								}));
						}),
						O();
				};
			function O() {
				const e = jQuery(
						'.services-row--active .services-column:visible'
					).length,
					t = jQuery(
						'.services-row--inactive .services-column__toggler'
					);
				e >= 10
					? t.each(function () {
							const e = jQuery(this),
								t = e.next('ul');
							1 === t.find('li').length
								? e
										.prop('disabled', !0)
										.attr('aria-hidden', 'true')
										.css('display', 'none')
								: t
										.find(
											'.services-item-dropdown__link--pin-own'
										)
										.closest('li')
										.hide();
						})
					: t.each(function () {
							const e = jQuery(this),
								t = e.next('ul').find('li');
							e
								.prop('disabled', !1)
								.removeAttr('aria-hidden')
								.css('display', ''),
								t.show();
						});
			}
			const I = document.getElementById('mindfullness-music'),
				P = jQuery('body'),
				M = jQuery('.concentration-opener__list-item-button'),
				N = jQuery('.concentration'),
				Q = jQuery('.start-concentration'),
				q = jQuery('.concentration__loading'),
				R = jQuery('.concentration__text-wrapper'),
				H = jQuery('.concentration__text'),
				F = jQuery('.stop-concentration'),
				$ = jQuery('.concentration__text-close'),
				B = jQuery('.mute-concentration'),
				X = jQuery('.concentration-opener');
			let z;
			const U = () => {
					I.muted = !1;
				},
				Y = (e = !1) => {
					W(),
						(I.src = ''),
						e
							? (N.fadeOut(3e3),
								setTimeout(() => {
									N.removeAttr('style'),
										N.removeClass('concentration--open'),
										R.html(''),
										H.removeClass(
											'concentration__text--open'
										);
								}, 3100))
							: (R.html(''),
								H.removeClass('concentration__text--open'),
								N.css('background-image', 'none'),
								N.removeClass('concentration--open')),
						P.removeClass(
							'concentration-settings-opened mindfullness-ongoing'
						),
						B.removeClass('concentration__action-button--active'),
						U(),
						document.exitFullscreen
							? document.exitFullscreen()
							: document.mozCancelFullScreen
								? document.mozCancelFullScreen()
								: document.webkitExitFullscreen
									? document.webkitExitFullscreen()
									: document.msExitFullscreen &&
										document.msExitFullscreen(),
						clearTimeout(z);
				},
				W = () => {
					Q.attr('disabled', !0),
						M.each((e, t) => {
							const n = jQuery(t);
							n.attr('aria-pressed', 'false'),
								n.removeClass(
									'concentration-opener__list-item-button--selected'
								);
						});
				},
				G = () => {
					(() => {
						const e = jQuery(
							'.actions-wrapper__list-item--concentration'
						);
						e.on('click', (t) => {
							t.preventDefault(),
								e.toggleClass('open'),
								X.toggle();
						});
					})(),
						M.on('click', (e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget);
							var n;
							Q.attr('disabled', !1),
								M.each((e, t) => {
									const n = jQuery(t);
									n.attr('aria-pressed', 'false'),
										n.removeClass(
											'concentration-opener__list-item-button--selected'
										);
								}),
								t.addClass(
									'concentration-opener__list-item-button--selected'
								),
								t.attr('aria-pressed', 'true'),
								(n = t.attr('data-track-url')),
								jQuery('#mindfullness-music > source').attr(
									'src',
									n
								);
						}),
						Q.on('click', (e) => {
							e.preventDefault(),
								(() => {
									const e =
										document.querySelector(
											'#concentration'
										);
									e.requestFullscreen
										? e.requestFullscreen()
										: e.mozRequestFullScreen
											? e.mozRequestFullScreen()
											: e.webkitRequestFullscreen
												? e.webkitRequestFullscreen()
												: e.msRequestFullscreen &&
													e.msRequestFullscreen();
								})();
							const t = jQuery(
								'.concentration-opener__list-item-button[aria-pressed="true"]'
							).attr('data-post-id');
							q.show(),
								P.toggleClass('concentration-settings-opened'),
								W(),
								P.toggleClass('concentration-settings-opened'),
								N.toggleClass('concentration--open'),
								jQuery.ajax({
									url: opehuone_js.ajax_url,
									type: 'POST',
									data: {
										action: 'load_concentration',
										postId: t,
									},
									success: function (e) {
										const t = JSON.parse(e);
										q.hide(),
											R.html(t.content),
											H.addClass(
												'concentration__text--open'
											),
											N.css(
												'background-image',
												'url(' + t.bg_url + ')'
											),
											(I.src = t.track_url),
											I.play(),
											P.addClass('mindfullness-ongoing'),
											(z = setTimeout(
												() => {
													Y(!0);
												},
												60 * t.duration * 1e3
											));
									},
								});
						}),
						F.on('click', (e) => {
							e.preventDefault(), Y();
						}),
						$.on('click', (e) => {
							e.preventDefault(),
								H.removeClass('concentration__text--open');
						}),
						B.on('click', (e) => {
							e.preventDefault(),
								jQuery(e.currentTarget).toggleClass(
									'concentration__action-button--active'
								),
								!1 === I.muted ? (I.muted = !0) : U();
						});
				},
				Z = jQuery('.services-row--active'),
				V = jQuery('.services-row--inactive'),
				J = jQuery('#service-name-input'),
				K = jQuery('#service-url-input'),
				ee = document.querySelector('.add-new-service-toggler'),
				te = document.querySelector('#add-new-service-modal'),
				ne = te?.querySelector('.close'),
				oe = te?.querySelector('.add-new-service-form__btn--cancel');
			ee?.addEventListener('click', () => {
				te.classList.add('is-visible');
			}),
				ne &&
					oe &&
					[ne, oe].forEach((e) =>
						e.addEventListener('click', () => {
							te.classList.remove('is-visible');
						})
					),
				te?.addEventListener('click', (e) => {
					e.target === te && te.classList.remove('is-visible');
				});
			const re = () => {
				(() => {
					const e = jQuery('#add-new-service-form'),
						t = jQuery('.add-new-service-form__notifications');
					e.submit(function (n) {
						n.preventDefault(), t.hide();
						const o = J.val(),
							r = K.val();
						if (!o || !r)
							return (
								t.show(),
								void t.text(opehuone_js.add_new_form_errors)
							);
						e.addClass('form-loading'),
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'add_new_own_service',
									service_details: {
										serviceName: o,
										serviceUrl: r,
									},
									user_id: opehuone_js.user_id,
									nonce: opehuone_js.opehuone_nonce,
								},
								success: function (n) {
									t.show(),
										e.removeClass('form-loading'),
										t.text(opehuone_js.new_service_added),
										t.addClass('success'),
										V.html(n),
										J.val(''),
										K.val(''),
										O(),
										setTimeout(() => {
											t.fadeOut(),
												t.removeClass('success');
										}, 5e3);
								},
							});
					});
				})(),
					jQuery(document).on(
						'click',
						'.services-item-dropdown__link--remove-own',
						(e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget),
								n = t.attr('data-own-service-id'),
								o = t.attr('data-own-service-identifier'),
								r = t.closest('.services-column');
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'remove_own_service',
									serviceId: n,
									serviceIdentifier: o,
									userId: opehuone_js.user_id,
									nonce: opehuone_js.opehuone_nonce,
								},
								success: function (e) {
									alert(e),
										r.fadeOut('fast', function () {
											O();
										});
								},
							});
						}
					),
					jQuery(document).on(
						'click',
						'.services-item-dropdown__link--pin-own',
						(e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget),
								n = t.attr('data-own-service-id'),
								o = t.attr('data-own-service-set-visible'),
								r = t.attr('data-own-service-identifier'),
								i = t.closest('.services-column');
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'pin_own_service',
									serviceId: n,
									serviceIdentifier: r,
									setVisible: o,
									userId: opehuone_js.user_id,
									nonce: opehuone_js.opehuone_nonce,
								},
								success: function (e) {
									((e, t) => {
										1 === e ? Z.html(t) : V.html(t);
									})(parseInt(o), e),
										i.fadeOut('fast', function () {
											O();
										});
								},
							});
						}
					);
			};
			var ie = class {
					constructor(e) {
						(this.o = new Map()), (this.a = e);
					}
					on(e, t) {
						let n = this.o.get(e) || new Set();
						return (
							this.o.set(e, n),
							n.add(t),
							() => {
								this.off(e, t);
							}
						);
					}
					once(e, t) {
						let n = this.on(e, (e) => {
							n(), t(e, this.a);
						});
						return n;
					}
					off(e, t) {
						this.o.get(e)?.delete(t);
					}
					dispose() {
						this.o.clear();
					}
					emit(e, t) {
						let n = this.o.get(e);
						if (typeof window < 'u') {
							let n = new CustomEvent('findkituievent', {
								detail: {
									eventName: e,
									data: t,
									instance: this.a,
								},
							});
							window.dispatchEvent(n);
						}
						if (n) for (let e of n) e(t, this.a);
					}
				},
				ae = class e {
					constructor(t) {
						(this.r = new Set()),
							(this.u = !1),
							(this.create = (e) => {
								if (this.u) return () => {};
								let t = e();
								return (
									this.r.add(t),
									() => {
										this.r.has(t) &&
											(this.r.delete(t), t());
									}
								);
							}),
							(this.child = (t) => {
								let n = new e(() => {
									this.r.delete(n.dispose), t?.();
								});
								return (
									this.disposed
										? n.dispose()
										: this.create(() => n.dispose),
									n
								);
							}),
							(this.dispose = () => {
								this.u = !0;
								let e = Array.from(this.r);
								this.r.clear(),
									e.forEach((e) => e()),
									this.d?.();
							}),
							(this.d = t);
					}
					get disposed() {
						return this.u;
					}
					get size() {
						return this.r.size;
					}
				};
			function se(e, t, n, o) {
				return (
					e.addEventListener(t, n, o),
					() => {
						e.removeEventListener(t, n);
					}
				);
			}
			var le = globalThis.document,
				ce = (e) => {
					throw new Error(`[findkit] Not loaded. Cannot use ${e}`);
				},
				ue = (...e) => {
					console.error('[findkit]', ...e);
				};
			function de(e) {
				let t = 'https://cdn.findkit.com/ui/v1.6.1';
				return e.endsWith('.js') ? `${t}/esm/${e}` : `${t}/${e}`;
			}
			function he(e, ...t) {
				let n = '';
				return (
					e.forEach((e, o) => {
						n += e + (t[o] || '');
					}),
					n
				);
			}
			function pe(e, t, n) {
				let o = (e) => {
					let o = (
						Array.isArray(e) || e instanceof NodeList
							? Array.from(e)
							: [e]
					).filter((e) => e instanceof t);
					0 === o.length
						? ue('select(): No elements found with', e)
						: n(o[0], ...o.slice(1));
				};
				'string' == typeof e
					? (function (e) {
							'loading' !== le.readyState
								? e()
								: se(
										le,
										'DOMContentLoaded',
										() => {
											e();
										},
										{ once: !0 }
									);
						})(() => {
							o(le.querySelectorAll(e));
						})
					: o(e);
			}
			var fe = { css: he };
			function ge(e) {
				return (...t) => {
					let n = fe[e];
					return n || ce(e), n(...t);
				};
			}
			var me = {},
				ve = ge('html');
			function be(e) {
				let t = {};
				return new Proxy(e, {
					get: (e, n) => (
						t[n] ||
							(t[n] = (...t) => {
								let o = e?.[n];
								return o || ce(String(n)), o.apply(e, t);
							}),
						t[n]
					),
				});
			}
			ge('h'), ge('useCustomRouterData');
			var ye = be(me);
			async function we(e) {
				let t = 'string' == typeof e ? e : e.href;
				if (!t) return;
				let n = le.createElement('link');
				(n.rel = 'preload'), (n.as = 'style'), (n.href = t);
				let o = new Promise((e) => {
					setTimeout(e, 2e3),
						se(n, 'load', e, { once: !0 }),
						se(
							n,
							'error',
							() => {
								ue(`Failed to load stylesheet ${t}`), e({});
							},
							{ once: !0 }
						);
				});
				le.head.appendChild(n), await o, n.remove();
			}
			ge('useTerms'),
				ge('useTotal'),
				ge('useResults'),
				ge('useParams'),
				ge('useGroups'),
				ge('useTotalHitCount'),
				ge('useLoading'),
				ge('useInput'),
				ge('useLang'),
				ge('useTranslate'),
				new (class {
					constructor(e) {
						(this.c = !1),
							(this.i = new ae()),
							(this.t = (function () {
								let e,
									t = new ie('lazyValue');
								return Object.assign(
									(n) => {
										void 0 !== e
											? n(e)
											: t.once('value', (t) => {
													(e = t.value), n(e);
												});
									},
									{
										get: () => e,
										provide: (n) => {
											if (void 0 !== e)
												throw new Error(
													'Value already provided'
												);
											(e = n),
												t.emit('value', { value: n });
										},
									}
								);
							})()),
							(this.loaded = !1),
							(this.close = this.s('close')),
							(this.setLang = this.s('setLang')),
							(this.addTranslation = this.s('addTranslation')),
							(this.updateGroups = this.s('updateGroups')),
							(this.setCustomRouterData = this.s(
								'setCustomRouterData'
							)),
							(this.updateParams = this.s('updateParams')),
							(this.activateGroup = this.s('activateGroup')),
							(this.clearGroup = this.s('clearGroup')),
							(this.preload = async () => {
								await this.l(),
									await new Promise((e) => {
										this.t(e);
									});
							}),
							(this.f = (e) => {
								(e.target instanceof HTMLAnchorElement &&
									(e.ctrlKey ||
										e.shiftKey ||
										e.metaKey ||
										2 === e.which)) ||
									(e.preventDefault(), this.toggle());
							});
						let t = e.instanceId ?? 'fdk';
						(this.e = e), (this.n = new ie(this));
						let n = {
							instanceId: t,
							utils: be(fe),
							preact: ye,
							options: { ...e, instanceId: t },
						};
						this.n.emit('init', n),
							(this.e = n.options),
							this.emitLoadingEvents(),
							(this.m() ||
								!1 === e.modal ||
								('boolean' != typeof e.modal && e.container)) &&
								this.open();
					}
					emitLoadingEvents() {
						let e,
							t = this.n,
							n = 0,
							o = !1,
							r = () => {
								n++,
									!e &&
										(e = setTimeout(() => {
											(e = void 0),
												o ||
													((o = !0),
													t.emit('loading', {}),
													this.t((e) => {
														e.state.loading = o;
													}));
										}, this.e.loadingThrottle ?? 1e3));
							},
							i = () => {
								setTimeout(() => {
									n--,
										!(n > 0) &&
											(clearTimeout(e),
											(e = void 0),
											o &&
												((o = !1),
												t.emit('loading-done', {}),
												this.t((e) => {
													e.state.loading = o;
												})));
								}, 10);
							};
						t.on('fetch', r),
							t.on('fetch-done', i),
							t.once('request-open', (e) => {
								e.preloaded || (r(), t.once('loaded', i));
							});
					}
					get customRouterData() {
						let e = this.t.get();
						return (
							e ||
								ce(
									'.customRouterData — See https://findk.it/customRouterData'
								),
							e?.getCustomRouterData() ??
								this.e.defaultCustomRouterData
						);
					}
					get groups() {
						return this.t.get()?.getGroups() ?? this.e.groups ?? [];
					}
					get params() {
						return (
							this.t.get()?.getParams() ??
							this.e.params ?? { tagQuery: [] }
						);
					}
					on(e, t) {
						return this.n.on(e, t);
					}
					once(e, t) {
						return this.n.once(e, t);
					}
					get usedTerms() {
						return this.t.get()?.state.usedTerms ?? '';
					}
					get terms() {
						return this.usedTerms;
					}
					get nextTerms() {
						return this.t.get()?.getNextTerms() ?? '';
					}
					get status() {
						return this.t.get()?.state.status ?? 'waiting';
					}
					dispose() {
						this.close(), this.i.dispose();
					}
					s(e) {
						return (...t) => {
							this.t((n) => {
								n[e](...t);
							});
						};
					}
					get id() {
						return this.e.instanceId ?? 'fdk';
					}
					get separator() {
						return this.e.separator ?? '_';
					}
					get searchKey() {
						return (
							this.e.searchKey ?? this.id + this.separator + 'q'
						);
					}
					m() {
						if (typeof window > 'u') return !1;
						let e = location.search;
						return (
							'hash' === this.e.router &&
								(e = location.hash.slice(1)),
							new URLSearchParams(e).has(this.searchKey)
						);
					}
					p() {
						let e = [];
						return (
							!this.e.load &&
								!1 !== this.e.builtinStyles &&
								e.push({
									href: de('styles.css'),
									layer: 'findkit.core',
								}),
							this.e.styleSheet &&
								e.push({
									href: this.e.styleSheet,
									layer: 'findkit.user',
								}),
							e
						);
					}
					open(e, t) {
						this.n.emit('request-open', {
							preloaded: !!this.t.get(),
						}),
							this.l(),
							this.t((n) => {
								n.open(e, t);
							});
					}
					toggle() {
						this.open(void 0, { toggle: !0 });
					}
					search(e) {
						this.open(e);
					}
					async h() {
						let e,
							t = Promise.all(this.p().map(we));
						return (
							(e = this.e.load
								? this.e.load()
								: (async function (e, t) {
										let n = window,
											o = `${e}_promise`;
										if (n[o]) return n[o];
										let r = new Promise((n, o) => {
											let r = le.createElement('script');
											r.type = 'module';
											let i = setTimeout(() => {
												o(
													new Error(
														`[findkit] Timeout loading script ${t} with ${e}`
													)
												);
											}, 1e4);
											Object.assign(window, {
												[e](t) {
													delete window[e],
														clearTimeout(i),
														r.remove(),
														n(t);
												},
											}),
												(r.src = t),
												le.head.appendChild(r);
										});
										return (n[o] = r), r;
									})(
										'FINDKIT_LOADED_1.6.1',
										de('implementation.js')
									).then((e) => ({ js: e }))),
							await t,
							await e
						);
					}
					async l() {
						if (this.c || this.t.get()) return;
						let e =
							(function (e) {
								if (e.searchEndpoint) return e.searchEndpoint;
								if (e.publicToken)
									return (function (e) {
										let t = 'c',
											n = 'search',
											o = e.split(':', 2)[1];
										o &&
											'eu-north-1' !== o &&
											(n = `search-${o}`);
										try {
											let e = new URLSearchParams(
												location.hash.slice(1)
											);
											(t =
												e.get('__findkit_version') ||
												t),
												(n =
													e.get(
														'__findkit_subdomain'
													) || n);
										} catch {}
										return `https://${n}.findkit.com/${t}/${e}/search?p=${e}`;
									})(e.publicToken);
								throw new Error(
									'[findkit] publicToken or searchEndpoint is required'
								);
							})(this.e) + '&warmup';
						fetch(e, {
							method: 'POST',
							headers: { 'Content-Type': 'text/plain' },
							body: '{}',
						}).catch(() => {}),
							(this.c = !0);
						let t = await this.h();
						Object.assign(fe, t.js), Object.assign(me, t.js.preact);
						let { styleSheet: n, load: o, css: r, ...i } = this.e,
							a = this.p();
						t.css && a.push({ css: t.css, layer: 'findkit.core' }),
							r && a.push({ css: r, layer: 'findkit.user' });
						let s = (e) => {
							this.i.create(() => {
								let { engine: n, host: o } = t.js._init({
									...i,
									container: e,
									layeredCSS: a,
									instanceId: this.id,
									events: this.n,
									searchEndpoint: this.e.searchEndpoint,
								});
								return (
									(this.c = !0),
									(this.container = o),
									(this.loaded = !0),
									this.t.provide(n),
									this.n.emit('loaded', { container: o }),
									n.start(),
									n.dispose
								);
							});
						};
						this.e.container
							? pe(this.e.container, Element, s)
							: s();
					}
					openFrom(e) {
						let t = this.i.child();
						return (
							pe(e, HTMLElement, (...e) => {
								for (let n of e)
									t.create(() => se(n, 'click', this.f)),
										t.create(() =>
											se(n, 'keydown', (e) => {
												e.target instanceof
													HTMLElement &&
													'Enter' === e.key &&
													'button' ===
														e.target.role &&
													(e.preventDefault(),
													this.toggle());
											})
										),
										t.create(() =>
											se(n, 'mouseover', this.preload, {
												once: !0,
												passive: !0,
											})
										);
								e.some((e) => e.dataset.clicked) && this.open();
							}),
							t.dispose
						);
					}
					bindInput(e) {
						let t = this.i.child();
						return (
							pe(e, HTMLInputElement, (...e) => {
								for (let n of e)
									t.create(() =>
										se(n, 'focus', this.preload)
									),
										this.t((e) => {
											t.create(() => e.bindInput(n));
										});
							}),
							t.dispose
						);
					}
				})({
					publicToken: 'pLZGwMPvn:eu-north-1',
					container: '.findkit-overlay-container',
					infiniteScroll: !1,
					header: !1,
					groups: [
						{
							title: 'Sisältösivut',
							previewSize: 3,
							params: { tagQuery: [['wp_post_type/page']] },
						},
						{
							title: 'Uutiset',
							previewSize: 3,
							params: { tagQuery: [['wp_post_type/post']] },
						},
						{
							title: 'Koulutukset',
							previewSize: 3,
							params: { tagQuery: [['wp_post_type/training']] },
						},
					],
					slots: {
						Group: (e) => ve`
				<div>
					<h2 class="findkit--group-title">${e.title}</h2>
					<p class="findkit-total-results-count">
						${e.total} hakutulosta
					</p>
					<${e.parts.Hits} />
					${
						e.total > 0
							? Ln`
                        <${e.parts.ShowAllLink} ...${e}>
                            <div class="findkit--link-text">
                                Katso kaikki
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="18" viewBox="0 0 23 18" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M13.6666 0.332031L11.6666 2.33203L16.9999 7.66536H0.333252V10.332H16.9999L11.6666 15.6654L13.6666 17.6654L22.3333 8.9987L13.6666 0.332031Z" fill="black"/>
                            </svg>
                        </${e.parts.ShowAllLink}>
                    `
							: 'Ei hakutuloksia'
					}
				</div>
			`,
						Hit(e) {
							const t = e.hit.tags
								.filter((e) =>
									e.startsWith('opehuone-search-label/')
								)
								.map((e) =>
									e.replace('opehuone-search-label/', '')
								);
							return Ln`
				<div>
					${
						t.length > 0 &&
						t.map(
							(e) => Ln`<div className="findkit-result-tag">
								<span>${e}</span>
							</div>`
						)
					}
					<h2 class="findkit-result-header">
						<a class="findkit-result-link" href=${e.hit.url}
							>${e.hit.title}</a
						>
					</h2>
					<${e.parts.Highlight} />
				</div>
			`;
						},
						Results: (e) => Ln`
                <${e.parts.BackLink} ...${e}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="23" height="18" viewBox="0 0 23 18" fill="none">
                        <g transform="scale(-1, 1) translate(-23, 0)"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.6666 0.332031L11.6666 2.33203L16.9999 7.66536H0.333252V10.332H16.9999L11.6666 15.6654L13.6666 17.6654L22.3333 8.9987L13.6666 0.332031Z" fill="black"/></g>
                    </svg>

                    <div class="findkit--link-text">
                        Takaisin
                    </div>
                </${e.parts.BackLink}>
                <h2 class="findkit--group-title">${e.title}</h2>
                <p class="findkit-total-results-count">${e.total} hakutulosta</p>
                <${e.parts.Hits} />
                <${e.parts.Footer} />
            `,
					},
					css: kn`
		:host {
			--findkit--brand-color: #1a1a1a;
			--findkit--background-color: #0000ff;
		}

		.findkit--message {
			display: none;
		}

		.findkit--modal {
			background-color: var(--findkit--background-color);
		}

		.findkit--hit {
			background-color: #ffffff;
			margin-bottom: 1.25rem;
			padding: 1rem 1.25rem 1.25rem 1.25rem;
		}

		.findkit--highlight {
			padding: 0;
		}

		.findkit--em {
			background-color: #efeff0;
			color: #000000;
		}

		.findkit--hit h2 {
			margin-top: 0;
			margin-bottom: 0.65rem;
			color: #1a1a1a;
			font-size: 20px;
			font-style: normal;
			font-weight: 500;
			line-height: 150%;
		}

		.findkit--hit h2 > a {
			color: #1a1a1a;
			text-decoration: none;
		}

		.findkit--hit h2 > a:hover {
			text-decoration: underline;
		}

		.findkit--group-title {
			font-size: 2rem;
			font-weight: 400;
			margin-left: 0;
			margin-bottom: 0;
			border-bottom-style: none;
		}

		.findkit--single-group-link {
			border-bottom: none;
			padding-left: 0;
			margin-left: 0;
		}

		.findkit--link-text {
			margin-right: 1rem;
			font-weight: 500;
		}

		.findkit-total-results-count {
			margin-top: 0;
			font-weight: 400;
			font-size: 1.3rem;
			margin-bottom: 2.5rem;
		}

		.findkit--back-link {
			border-bottom: none;
			margin-left: 0;
			margin-bottom: 2rem;
			padding-top: 2rem;
			padding-left: 0;

			.findkit--link-text {
				font-weight: 500;
				margin-right: 0;
				margin-left: 1rem;
			}
		}

		.findkit--content {
			margin-bottom: 2rem;
			padding-top: 1rem;
		}

		.findkit--group-header-footer-spacing {
			//margin-top: 0;
			padding-top: 0;
		}

		.findkit--hover-bg {
			display: none;
		}

		.findkit--footer {
			padding-left: 0px;
		}

		.findkit--load-more-button {
			display: inline-flex;
			justify-content: center;
			align-items: center;
			gap: 10px;
			font-weight: 500;
			color: #fff;
			background-color: #000;
			text-align: center;
			text-decoration: none;
			white-space: normal;
			vertical-align: middle;
			user-select: none;
			border: 2px solid #000;
			padding: 10px 32px;
			font-size: 1rem;
			border-radius: 0;
			line-height: 1.5;
			min-height: 56px;
			cursor: pointer;
		}

		.findkit--load-more-button:hover {
			color: #000;
			background-color: transparent;
			text-decoration: none;
		}

		.findkit-result-tag {
			color: black;
			display: inline-block;
			background-color: #e6e6e6;
			font-size: 10px;
			line-height: 24px;
			border-radius: 24px;
			padding: 0px 12px;
			margin-bottom: 10px;
			font-weight: 500;
			margin-right: 12px;
		}
	`,
				}).bindInput('#header-search-input');
			const _e = document.getElementById('header-search-toggle'),
				ke = document.getElementById('mobile-panel-toggle'),
				xe = document.getElementById('header-search-input'),
				Ee = document.getElementById('clear-search'),
				Se = document.querySelector('.search-header__close-button');
			function Te() {
				document.body.style.position = 'initial';
				const e = 'true' === _e.getAttribute('aria-expanded'),
					t = document.getElementById('main'),
					n = document.getElementById('main-menu-nav'),
					o = document.querySelector('footer .hds-koros'),
					r = document.getElementById('header-search-input');
				e
					? (r?.focus(),
						(n.style.display = 'none'),
						(t.style.display = 'none'),
						(o.style.backgroundColor = '#EFEFF0'))
					: ((n.style.display = 'block'),
						(t.style.display = 'block'),
						(o.style.backgroundColor = '#FFFFFF'));
			}
			_e?.addEventListener('click', (e) => {
				Te();
			}),
				Se?.addEventListener('click', () => {
					_e.setAttribute('aria-expanded', 'false');
					const e = document.getElementById('header-search');
					e?.classList.remove('active'),
						e?.setAttribute('hidden', 'true'),
						Te();
				}),
				ke?.addEventListener('click', (e) => {
					document.getElementById('main').style.display = 'block';
				}),
				Ee?.addEventListener('click', () => {
					if (!xe) return;
					(xe.value = ''), xe.focus();
					const e = new Event('input', { bubbles: !0 });
					xe.dispatchEvent(e);
				});
			const je = (e) => {
					const t = new URLSearchParams(window.location.search).get(
						e
					);
					return t ? t.split(',') : [];
				},
				De = (e, t) => {
					const n = new URLSearchParams();
					return (
						n.append('action', e),
						t.forEach((e) => {
							je(e).forEach((t) => n.append(e, t));
						}),
						n
					);
				},
				Ce = r('opehuone-variables'),
				Le = document.querySelector('.posts-archive__load-more-btn'),
				Ae = r('opehuone-variables'),
				Oe = document.querySelector('#posts-archive-results'),
				Ie = document.querySelector('#training-archive-results'),
				Pe = document.querySelector('#archive-number-of-posts'),
				Me = ['cornerlabels[]', 'category[]', 'post_theme[]'],
				Ne = ['cornerlabels[]', 'training_theme[]'],
				Qe = (e, t) => {
					const n = new URLSearchParams(window.location.search);
					t.forEach((t) => {
						const o = ((e, t) => {
							const n = t.replace(/([\[\]])/g, '\\$1'),
								o = e.querySelectorAll(
									`input[type="checkbox"][name="${n}"]:checked`
								);
							return Array.from(o).map((e) => e.value);
						})(e, t);
						n.delete(t), o.length > 0 && n.set(t, o.join(','));
					}),
						window.history.replaceState(
							{},
							'',
							window.location.pathname + '?' + n.toString()
						);
				},
				qe = (e) => {
					const t = e.querySelector('.checkbox-filter__filter-btn'),
						n = e.querySelectorAll(
							'.checkbox-filter__checkbox-input:checked'
						),
						o = t.dataset.originalLabel || t.textContent;
					if (0 === n.length) return void (t.textContent = o);
					const r = Array.from(n).map(
						(e) => e.closest('label')?.textContent.trim() || e.value
					);
					1 === r.length
						? (t.textContent = r[0])
						: (t.textContent = `${r[0]} + ${r.length - 1}`);
				},
				Re = (e, t, n, o) => {
					((e, t) => {
						t.forEach((t) => {
							const n = je(t);
							n.length &&
								e
									.querySelectorAll(`input[name="${t}"]`)
									.forEach((e) => {
										n.includes(e.value) && (e.checked = !0);
									});
						});
					})(e, t),
						Qe(e, t),
						t.forEach((t) => {
							const n = e
								.querySelector(`input[name="${t}"]`)
								?.closest(
									'.posts-archive__select-filter-wrapper'
								);
							n && qe(n);
						}),
						e
							.querySelector('#archive-submit-button')
							?.addEventListener('click', async (e) => {
								e.preventDefault(),
									await (async (e, t, n, o = {}) => {
										const r = De(e, o);
										try {
											const e = await fetch(Ae.ajaxUrl, {
												method: 'POST',
												headers: {
													'Content-Type':
														'application/x-www-form-urlencoded',
												},
												body: r,
											});
											if (!e.ok)
												throw new Error(
													`HTTP error! Status: ${e.status}`
												);
											const o = await e.json();
											t && (t.innerHTML = o.data.output),
												n &&
													(n.innerHTML =
														o.data.totalPosts),
												(i = o.data.totalPosts),
												Le.classList.remove(
													'is-disabled'
												),
												Le.setAttribute(
													'data-total-posts',
													i
												),
												Le.setAttribute(
													'data-posts-offset',
													15
												),
												i <= 15 &&
													Le.classList.add(
														'is-disabled'
													);
										} catch (e) {
											console.error('AJAX Error:', e);
										}
										var i;
									})(n, o, Pe, t);
							}),
						e
							.querySelectorAll(
								'.checkbox-filter__checkbox-input'
							)
							.forEach((n) => {
								const o = n.closest(
									'.posts-archive__select-filter-wrapper'
								);
								n.addEventListener('change', () => {
									Qe(e, t), qe(o);
								});
							}),
						(() => {
							const e = document.querySelectorAll(
								'.checkbox-filter__filter-btn'
							);
							e.forEach((e) => {
								const t =
									e.getAttribute('aria-label') ||
									'Näytä valinnat';
								e.addEventListener('click', () => {
									const n =
										'true' ===
										e.getAttribute('aria-expanded');
									e.setAttribute(
										'aria-expanded',
										(!n).toString()
									),
										e.setAttribute(
											'aria-label',
											n ? t : 'Piilota valinnat'
										);
								}),
									e.addEventListener('keydown', (t) => {
										('Enter' !== t.key && ' ' !== t.key) ||
											(t.preventDefault(), e.click());
									});
							}),
								document
									.querySelectorAll(
										'.checkbox-filter__checkbox-input'
									)
									.forEach((e) => {
										e.addEventListener('keydown', (t) => {
											('Enter' !== t.key &&
												' ' !== t.key) ||
												(t.preventDefault(),
												(e.checked = !e.checked),
												e.dispatchEvent(
													new Event('change')
												));
										});
									}),
								document.addEventListener('click', (t) => {
									e.forEach((e) => {
										const n = e.closest(
												'.posts-archive__select-filter-wrapper'
											),
											o =
												e.getAttribute('aria-label') ||
												'Näytä valinnat';
										n.contains(t.target) ||
											(e.setAttribute(
												'aria-expanded',
												'false'
											),
											e.setAttribute('aria-label', o));
									});
								});
						})(),
						((e, t) => {
							document
								.querySelectorAll(
									'.checkbox-filter__checkboxes-reset-btn'
								)
								.forEach((n) => {
									n.addEventListener('click', () => {
										const o = n.closest(
											'.posts-archive__select-filter-wrapper'
										);
										o &&
											(o
												.querySelectorAll(
													'.checkbox-filter__checkbox-input:checked'
												)
												.forEach((e) => {
													e.checked = !1;
												}),
											Qe(e, t),
											qe(o));
									});
								});
						})(e, t),
						((e, t, n) => {
							Le.addEventListener('click', (o) => {
								o.preventDefault(),
									Le.classList.add('is-disabled');
								const r = parseInt(
										Le.getAttribute('data-posts-offset')
									),
									i = De(e, t);
								i.append('userId', Ce.userId),
									i.append('offset', r),
									fetch(Ce.ajaxUrl, {
										method: 'POST',
										headers: {
											'Content-Type':
												'application/x-www-form-urlencoded',
										},
										body: i,
									})
										.then((e) => {
											if (!e.ok)
												throw new Error(
													`HTTP error! Status: ${e.status}`
												);
											return e.json();
										})
										.then((e) => {
											n &&
												n.insertAdjacentHTML(
													'beforeend',
													e.data.output
												),
												((e) => {
													const t = parseInt(
															Le.getAttribute(
																'data-total-posts'
															)
														),
														n = 15 + e;
													Le.setAttribute(
														'data-posts-offset',
														n
													),
														n < t &&
															Le.classList.remove(
																'is-disabled'
															);
												})(r);
										})
										.catch((e) =>
											console.error('AJAX Error:', e)
										);
							});
						})(n, t, o);
				},
				He = jQuery('.wikipedia-opener'),
				Fe = () => {
					(() => {
						const e = jQuery(
							'.actions-wrapper__list-item--wikipedia'
						);
						e.on('click', (t) => {
							t.preventDefault(),
								e.toggleClass('open'),
								He.toggle();
						});
					})();
				},
				$e = () => {
					jQuery('.sidebar-box__accordion-button').on(
						'click',
						function (e) {
							e.preventDefault();
							const t = jQuery(this),
								n = jQuery('#' + t.attr('aria-controls')),
								o = 'true' !== t.attr('aria-expanded');
							var r, i;
							t.attr('aria-expanded', String(o)),
								t.toggleClass('open', o),
								n.toggle(o),
								(r = t.data('box-id')),
								(i = o),
								'undefined' != typeof opehuone_js &&
									opehuone_js.is_logged_in &&
									r &&
									jQuery.post(opehuone_js.ajax_url, {
										action: 'opehuone_sidebar_box_accordion_states',
										nonce: opehuone_js.opehuone_nonce,
										box: r,
										open: i ? '1' : '0',
									});
						}
					);
				};
			function Be(e, t) {
				const n = 'true' === e.attr(t);
				e.attr(t, n ? 'false' : 'true');
			}
			function Xe(e) {
				e.find('a, button, input, select, textarea').each(function () {
					const e = jQuery(this),
						t = e.attr('tabindex');
					void 0 === t || '0' === t
						? e.attr('tabindex', '-1')
						: e.attr('tabindex', '0');
				});
			}
			const ze = {
					init() {
						jQuery(function (e) {
							const t = e('.dock'),
								n = e('.whole-dock');
							(() => {
								const e = window.location.hash;
								if (e) {
									const t = document.querySelector(e);
									t && o(t);
								}
							})(),
								document
									.querySelectorAll(
										'.wp-block-post-content a'
									)
									.forEach((e) => {
										e.addEventListener('click', (t) => {
											const n = e.getAttribute('href');
											if (n && -1 !== n.indexOf('#')) {
												t.preventDefault();
												const e = '#' + n.split('#')[1],
													r =
														document.querySelector(
															e
														);
												r && o(r);
											}
										});
									}),
								b(),
								document.addEventListener('click', (e) => {
									const t = e.target.closest(
										'.service-failure__toggler'
									);
									if (!t) return;
									const n = t.closest('.service-failure');
									n &&
										n.classList.toggle(
											'service-failure--read-more-open'
										);
								}),
								document.addEventListener('click', (e) => {
									let t = !0,
										n = e.target.closest('.b-post__pinner');
									if (
										(n ||
											((n = e.target.closest('.pin-btn')),
											(t = !1)),
										!n)
									)
										return;
									const o = n.getAttribute('data-action'),
										r = n.getAttribute('data-post-id');
									o && r
										? fetch(y.ajaxUrl, {
												method: 'POST',
												headers: {
													'Content-Type':
														'application/x-www-form-urlencoded',
												},
												body: new URLSearchParams({
													action: o,
													userId: y.userId,
													postId: r,
													nonce: y.opehuoneNonce,
												}),
											})
												.then((e) => {
													if (!e.ok)
														throw new Error(
															`HTTP error! Status: ${e.status}`
														);
													return e.json();
												})
												.then(() => {
													const e = 'favs_add' === o;
													t
														? ((n.innerHTML = e
																? '<svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">\n  <circle cx="21" cy="21" r="21" fill="white" fill-opacity="0.85"></circle>\n  <path d="M28 31V11H14V31L21 26.5L28 31Z" fill="#008741" stroke="#008741" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>\n</svg>'
																: '<svg width="42" height="46" viewBox="0 0 42 46" fill="none" xmlns="http://www.w3.org/2000/svg">\n  <circle cx="21" cy="21.3828" r="21" fill="white" fill-opacity="0.8"></circle>\n  <path d="M28 31.3828V11.3828H14V31.3828L21 26.8828L28 31.3828Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>\n</svg>'),
															n.setAttribute(
																'data-action',
																e
																	? 'favs_remove'
																	: 'favs_add'
															),
															n.setAttribute(
																'aria-label',
																e
																	? 'Poista sivu kirjanmerkeistä'
																	: 'Lisää sivu kirjanmerkkeihin'
															))
														: (n.classList.toggle(
																'pinned',
																e
															),
															n.setAttribute(
																'aria-pressed',
																n.classList.contains(
																	'pinned'
																)
															),
															n.setAttribute(
																'data-action',
																e
																	? 'favs_remove'
																	: 'favs_add'
															));
												})
												.catch((e) =>
													console.error(
														'AJAX Error:',
														e
													)
												)
										: console.error(
												'Missing data attributes: action or postId.'
											);
								}),
								x(
									document.querySelector(
										'#front-page-filter-posts'
									),
									!1
								),
								x(
									document.querySelector(
										'#front-page-filter-training'
									),
									!1
								),
								x(
									document.querySelector(
										'#front-page-filter-pages'
									),
									!0
								),
								(() => {
									const e = document.querySelector(
										'.posts-archive-filtering'
									);
									if (e)
										return void Re(
											e,
											Me,
											'update_post_archive_results',
											Oe
										);
									const t = document.querySelector(
										'.training-archive-filtering'
									);
									t &&
										(Re(
											t,
											Ne,
											'update_training_archive_results',
											Ie
										),
										window.location.search.includes(
											'training_theme'
										) &&
											t.scrollIntoView({
												behavior: 'smooth',
												block: 'start',
											}));
								})(),
								S &&
									T &&
									S.addEventListener('click', () => {
										const e = S.closest(
											'.profile-opener-wrapper'
										);
										if (e) {
											const t = e.classList.toggle(
												'profile-opener-wrapper--dropdown-open'
											);
											S.setAttribute('aria-expanded', t),
												S.setAttribute(
													'aria-label',
													t
														? 'Sulje profiilivalinnat'
														: 'Avaa profiilivalinnat'
												);
										}
									}),
								j(),
								D(),
								C(),
								L(),
								A(),
								re(),
								G(),
								Fe(),
								document.addEventListener('click', (e) => {
									const t = e.target.closest(
										'.service-notice__toggler'
									);
									if (!t) return;
									const n = t.closest('.service-notice');
									if (n) {
										n.classList.toggle(
											'service-notice--read-more-open'
										);
										const e = t.querySelector(
											'.service-notice__toggler-text'
										);
										e &&
											(e.textContent =
												n.classList.contains(
													'service-notice--read-more-open'
												)
													? 'Sulje'
													: 'Lue lisää');
									}
								}),
								(() => {
									const e = (e) =>
										'opehuone_service_notice_' +
										e.dataset.noticeId;
									document
										.querySelectorAll('.service-notice')
										.forEach((t) => {
											'closed' ===
												localStorage.getItem(e(t)) &&
												t.remove();
										}),
										document.addEventListener(
											'click',
											(t) => {
												const n = t.target.closest(
													'.service-notice__close'
												);
												if (!n) return;
												const o =
													n.closest(
														'.service-notice'
													);
												localStorage.setItem(
													e(o),
													'closed'
												),
													o.remove();
											}
										);
								})(),
								$e(),
								e('.dock-toggler').on('click', (o) => {
									o.preventDefault(),
										e('body').toggleClass(
											'whole-dock-opened'
										),
										Be(t, 'aria-hidden'),
										Be(n, 'aria-hidden'),
										Xe(t),
										Xe(n);
								});
						});
					},
					finalize() {},
				},
				Ue = document.querySelector(
					'.user-settings-form__submit-button'
				),
				Ye = r('opehuone-variables'),
				We = {
					init() {
						const e = document.getElementById('user-settings');
						e &&
							e.addEventListener('submit', function (t) {
								t.preventDefault(),
									Ue.classList.add('is-disabled');
								const n = Ue.textContent;
								Ue.textContent = 'Asetuksia päivitetään';
								const o = new FormData(e),
									r = {};
								o.forEach((e, t) => {
									'cornerlabels[]' === t
										? ((r[t] = r[t] || []), r[t].push(e))
										: (r[t] = e);
								}),
									fetch(Ye.ajaxUrl, {
										method: 'POST',
										headers: {
											'Content-Type':
												'application/x-www-form-urlencoded',
										},
										body: new URLSearchParams({
											action: 'update_user_settings',
											userId: Ye.userId,
											cornerLabels: r['cornerlabels[]'],
											nonce: Ye.opehuoneNonce,
										}),
									})
										.then((e) => {
											if (!e.ok)
												throw new Error(
													`HTTP error! Status: ${e.status}`
												);
											return e.json();
										})
										.then(() => {
											(Ue.textContent =
												'Asetukset päivitetty'),
												setTimeout(() => {
													Ue.classList.remove(
														'is-disabled'
													),
														(Ue.textContent = n);
												}, 3e3);
										})
										.catch((e) =>
											console.error('AJAX Error:', e)
										);
							});
					},
					finalize() {},
				},
				Ge = {
					init() {
						_();
					},
					finalize() {},
				};
			function Ze(e, t) {
				var n = Object.keys(e);
				if (Object.getOwnPropertySymbols) {
					var o = Object.getOwnPropertySymbols(e);
					t &&
						(o = o.filter(function (t) {
							return Object.getOwnPropertyDescriptor(e, t)
								.enumerable;
						})),
						n.push.apply(n, o);
				}
				return n;
			}
			function Ve(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = null != arguments[t] ? arguments[t] : {};
					t % 2
						? Ze(Object(n), !0).forEach(function (t) {
								Ke(e, t, n[t]);
							})
						: Object.getOwnPropertyDescriptors
							? Object.defineProperties(
									e,
									Object.getOwnPropertyDescriptors(n)
								)
							: Ze(Object(n)).forEach(function (t) {
									Object.defineProperty(
										e,
										t,
										Object.getOwnPropertyDescriptor(n, t)
									);
								});
				}
				return e;
			}
			function Je(e) {
				return (
					(Je =
						'function' == typeof Symbol &&
						'symbol' == typeof Symbol.iterator
							? function (e) {
									return typeof e;
								}
							: function (e) {
									return e &&
										'function' == typeof Symbol &&
										e.constructor === Symbol &&
										e !== Symbol.prototype
										? 'symbol'
										: typeof e;
								}),
					Je(e)
				);
			}
			function Ke(e, t, n) {
				return (
					t in e
						? Object.defineProperty(e, t, {
								value: n,
								enumerable: !0,
								configurable: !0,
								writable: !0,
							})
						: (e[t] = n),
					e
				);
			}
			function et() {
				return (
					(et =
						Object.assign ||
						function (e) {
							for (var t = 1; t < arguments.length; t++) {
								var n = arguments[t];
								for (var o in n)
									Object.prototype.hasOwnProperty.call(
										n,
										o
									) && (e[o] = n[o]);
							}
							return e;
						}),
					et.apply(this, arguments)
				);
			}
			function tt(e) {
				if ('undefined' != typeof window && window.navigator)
					return !!navigator.userAgent.match(e);
			}
			var nt = tt(
					/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i
				),
				ot = tt(/Edge/i),
				rt = tt(/firefox/i),
				it = tt(/safari/i) && !tt(/chrome/i) && !tt(/android/i),
				at = tt(/iP(ad|od|hone)/i),
				st = tt(/chrome/i) && tt(/android/i),
				lt = { capture: !1, passive: !1 };
			function ct(e, t, n) {
				e.addEventListener(t, n, !nt && lt);
			}
			function ut(e, t, n) {
				e.removeEventListener(t, n, !nt && lt);
			}
			function dt(e, t) {
				if (t) {
					if (('>' === t[0] && (t = t.substring(1)), e))
						try {
							if (e.matches) return e.matches(t);
							if (e.msMatchesSelector)
								return e.msMatchesSelector(t);
							if (e.webkitMatchesSelector)
								return e.webkitMatchesSelector(t);
						} catch (e) {
							return !1;
						}
					return !1;
				}
			}
			function ht(e) {
				return e.host && e !== document && e.host.nodeType
					? e.host
					: e.parentNode;
			}
			function pt(e, t, n, o) {
				if (e) {
					n = n || document;
					do {
						if (
							(null != t &&
								('>' === t[0]
									? e.parentNode === n && dt(e, t)
									: dt(e, t))) ||
							(o && e === n)
						)
							return e;
						if (e === n) break;
					} while ((e = ht(e)));
				}
				return null;
			}
			var ft,
				gt = /\s+/g;
			function mt(e, t, n) {
				if (e && t)
					if (e.classList) e.classList[n ? 'add' : 'remove'](t);
					else {
						var o = (' ' + e.className + ' ')
							.replace(gt, ' ')
							.replace(' ' + t + ' ', ' ');
						e.className = (o + (n ? ' ' + t : '')).replace(gt, ' ');
					}
			}
			function vt(e, t, n) {
				var o = e && e.style;
				if (o) {
					if (void 0 === n)
						return (
							document.defaultView &&
							document.defaultView.getComputedStyle
								? (n = document.defaultView.getComputedStyle(
										e,
										''
									))
								: e.currentStyle && (n = e.currentStyle),
							void 0 === t ? n : n[t]
						);
					t in o ||
						-1 !== t.indexOf('webkit') ||
						(t = '-webkit-' + t),
						(o[t] = n + ('string' == typeof n ? '' : 'px'));
				}
			}
			function bt(e, t) {
				var n = '';
				if ('string' == typeof e) n = e;
				else
					do {
						var o = vt(e, 'transform');
						o && 'none' !== o && (n = o + ' ' + n);
					} while (!t && (e = e.parentNode));
				var r =
					window.DOMMatrix ||
					window.WebKitCSSMatrix ||
					window.CSSMatrix ||
					window.MSCSSMatrix;
				return r && new r(n);
			}
			function yt(e, t, n) {
				if (e) {
					var o = e.getElementsByTagName(t),
						r = 0,
						i = o.length;
					if (n) for (; r < i; r++) n(o[r], r);
					return o;
				}
				return [];
			}
			function wt() {
				return document.scrollingElement || document.documentElement;
			}
			function _t(e, t, n, o, r) {
				if (e.getBoundingClientRect || e === window) {
					var i, a, s, l, c, u, d;
					if (
						(e !== window && e.parentNode && e !== wt()
							? ((a = (i = e.getBoundingClientRect()).top),
								(s = i.left),
								(l = i.bottom),
								(c = i.right),
								(u = i.height),
								(d = i.width))
							: ((a = 0),
								(s = 0),
								(l = window.innerHeight),
								(c = window.innerWidth),
								(u = window.innerHeight),
								(d = window.innerWidth)),
						(t || n) &&
							e !== window &&
							((r = r || e.parentNode), !nt))
					)
						do {
							if (
								r &&
								r.getBoundingClientRect &&
								('none' !== vt(r, 'transform') ||
									(n && 'static' !== vt(r, 'position')))
							) {
								var h = r.getBoundingClientRect();
								(a -=
									h.top +
									parseInt(vt(r, 'border-top-width'))),
									(s -=
										h.left +
										parseInt(vt(r, 'border-left-width'))),
									(l = a + i.height),
									(c = s + i.width);
								break;
							}
						} while ((r = r.parentNode));
					if (o && e !== window) {
						var p = bt(r || e),
							f = p && p.a,
							g = p && p.d;
						p &&
							((l = (a /= g) + (u /= g)),
							(c = (s /= f) + (d /= f)));
					}
					return {
						top: a,
						left: s,
						bottom: l,
						right: c,
						width: d,
						height: u,
					};
				}
			}
			function kt(e, t, n) {
				for (var o = jt(e, !0), r = _t(e)[t]; o; ) {
					var i = _t(o)[n];
					if (!('top' === n || 'left' === n ? r >= i : r <= i))
						return o;
					if (o === wt()) break;
					o = jt(o, !1);
				}
				return !1;
			}
			function xt(e, t, n, o) {
				for (var r = 0, i = 0, a = e.children; i < a.length; ) {
					if (
						'none' !== a[i].style.display &&
						a[i] !== On.ghost &&
						(o || a[i] !== On.dragged) &&
						pt(a[i], n.draggable, e, !1)
					) {
						if (r === t) return a[i];
						r++;
					}
					i++;
				}
				return null;
			}
			function Et(e, t) {
				for (
					var n = e.lastElementChild;
					n &&
					(n === On.ghost ||
						'none' === vt(n, 'display') ||
						(t && !dt(n, t)));

				)
					n = n.previousElementSibling;
				return n || null;
			}
			function St(e, t) {
				var n = 0;
				if (!e || !e.parentNode) return -1;
				for (; (e = e.previousElementSibling); )
					'TEMPLATE' === e.nodeName.toUpperCase() ||
						e === On.clone ||
						(t && !dt(e, t)) ||
						n++;
				return n;
			}
			function Tt(e) {
				var t = 0,
					n = 0,
					o = wt();
				if (e)
					do {
						var r = bt(e),
							i = r.a,
							a = r.d;
						(t += e.scrollLeft * i), (n += e.scrollTop * a);
					} while (e !== o && (e = e.parentNode));
				return [t, n];
			}
			function jt(e, t) {
				if (!e || !e.getBoundingClientRect) return wt();
				var n = e,
					o = !1;
				do {
					if (
						n.clientWidth < n.scrollWidth ||
						n.clientHeight < n.scrollHeight
					) {
						var r = vt(n);
						if (
							(n.clientWidth < n.scrollWidth &&
								('auto' == r.overflowX ||
									'scroll' == r.overflowX)) ||
							(n.clientHeight < n.scrollHeight &&
								('auto' == r.overflowY ||
									'scroll' == r.overflowY))
						) {
							if (!n.getBoundingClientRect || n === document.body)
								return wt();
							if (o || t) return n;
							o = !0;
						}
					}
				} while ((n = n.parentNode));
				return wt();
			}
			function Dt(e, t) {
				return (
					Math.round(e.top) === Math.round(t.top) &&
					Math.round(e.left) === Math.round(t.left) &&
					Math.round(e.height) === Math.round(t.height) &&
					Math.round(e.width) === Math.round(t.width)
				);
			}
			function Ct(e, t) {
				return function () {
					if (!ft) {
						var n = arguments;
						1 === n.length ? e.call(this, n[0]) : e.apply(this, n),
							(ft = setTimeout(function () {
								ft = void 0;
							}, t));
					}
				};
			}
			function Lt(e, t, n) {
				(e.scrollLeft += t), (e.scrollTop += n);
			}
			function At(e) {
				var t = window.Polymer,
					n = window.jQuery || window.Zepto;
				return t && t.dom
					? t.dom(e).cloneNode(!0)
					: n
						? n(e).clone(!0)[0]
						: e.cloneNode(!0);
			}
			function Ot(e, t, n) {
				var o = {};
				return (
					Array.from(e.children).forEach(function (r) {
						var i, a, s, l;
						if (
							pt(r, t.draggable, e, !1) &&
							!r.animated &&
							r !== n
						) {
							var c = _t(r);
							(o.left = Math.min(
								null !== (i = o.left) && void 0 !== i
									? i
									: 1 / 0,
								c.left
							)),
								(o.top = Math.min(
									null !== (a = o.top) && void 0 !== a
										? a
										: 1 / 0,
									c.top
								)),
								(o.right = Math.max(
									null !== (s = o.right) && void 0 !== s
										? s
										: -1 / 0,
									c.right
								)),
								(o.bottom = Math.max(
									null !== (l = o.bottom) && void 0 !== l
										? l
										: -1 / 0,
									c.bottom
								));
						}
					}),
					(o.width = o.right - o.left),
					(o.height = o.bottom - o.top),
					(o.x = o.left),
					(o.y = o.top),
					o
				);
			}
			var It = 'Sortable' + new Date().getTime();
			var Pt = [],
				Mt = { initializeByDefault: !0 },
				Nt = {
					mount: function (e) {
						for (var t in Mt)
							Mt.hasOwnProperty(t) && !(t in e) && (e[t] = Mt[t]);
						Pt.forEach(function (t) {
							if (t.pluginName === e.pluginName)
								throw 'Sortable: Cannot mount plugin '.concat(
									e.pluginName,
									' more than once'
								);
						}),
							Pt.push(e);
					},
					pluginEvent: function (e, t, n) {
						var o = this;
						(this.eventCanceled = !1),
							(n.cancel = function () {
								o.eventCanceled = !0;
							});
						var r = e + 'Global';
						Pt.forEach(function (o) {
							t[o.pluginName] &&
								(t[o.pluginName][r] &&
									t[o.pluginName][r](Ve({ sortable: t }, n)),
								t.options[o.pluginName] &&
									t[o.pluginName][e] &&
									t[o.pluginName][e](Ve({ sortable: t }, n)));
						});
					},
					initializePlugins: function (e, t, n, o) {
						for (var r in (Pt.forEach(function (o) {
							var r = o.pluginName;
							if (e.options[r] || o.initializeByDefault) {
								var i = new o(e, t, e.options);
								(i.sortable = e),
									(i.options = e.options),
									(e[r] = i),
									et(n, i.defaults);
							}
						}),
						e.options))
							if (e.options.hasOwnProperty(r)) {
								var i = this.modifyOption(e, r, e.options[r]);
								void 0 !== i && (e.options[r] = i);
							}
					},
					getEventProperties: function (e, t) {
						var n = {};
						return (
							Pt.forEach(function (o) {
								'function' == typeof o.eventProperties &&
									et(
										n,
										o.eventProperties.call(
											t[o.pluginName],
											e
										)
									);
							}),
							n
						);
					},
					modifyOption: function (e, t, n) {
						var o;
						return (
							Pt.forEach(function (r) {
								e[r.pluginName] &&
									r.optionListeners &&
									'function' == typeof r.optionListeners[t] &&
									(o = r.optionListeners[t].call(
										e[r.pluginName],
										n
									));
							}),
							o
						);
					},
				};
			var Qt = ['evt'],
				qt = function (e, t) {
					var n =
							arguments.length > 2 && void 0 !== arguments[2]
								? arguments[2]
								: {},
						o = n.evt,
						r = (function (e, t) {
							if (null == e) return {};
							var n,
								o,
								r = (function (e, t) {
									if (null == e) return {};
									var n,
										o,
										r = {},
										i = Object.keys(e);
									for (o = 0; o < i.length; o++)
										(n = i[o]),
											t.indexOf(n) >= 0 || (r[n] = e[n]);
									return r;
								})(e, t);
							if (Object.getOwnPropertySymbols) {
								var i = Object.getOwnPropertySymbols(e);
								for (o = 0; o < i.length; o++)
									(n = i[o]),
										t.indexOf(n) >= 0 ||
											(Object.prototype.propertyIsEnumerable.call(
												e,
												n
											) &&
												(r[n] = e[n]));
							}
							return r;
						})(n, Qt);
					Nt.pluginEvent.bind(On)(
						e,
						t,
						Ve(
							{
								dragEl: Ht,
								parentEl: Ft,
								ghostEl: $t,
								rootEl: Bt,
								nextEl: Xt,
								lastDownEl: zt,
								cloneEl: Ut,
								cloneHidden: Yt,
								dragStarted: sn,
								putSortable: Kt,
								activeSortable: On.active,
								originalEvent: o,
								oldIndex: Wt,
								oldDraggableIndex: Zt,
								newIndex: Gt,
								newDraggableIndex: Vt,
								hideGhostForTarget: Dn,
								unhideGhostForTarget: Cn,
								cloneNowHidden: function () {
									Yt = !0;
								},
								cloneNowShown: function () {
									Yt = !1;
								},
								dispatchSortableEvent: function (e) {
									Rt({
										sortable: t,
										name: e,
										originalEvent: o,
									});
								},
							},
							r
						)
					);
				};
			function Rt(e) {
				!(function (e) {
					var t = e.sortable,
						n = e.rootEl,
						o = e.name,
						r = e.targetEl,
						i = e.cloneEl,
						a = e.toEl,
						s = e.fromEl,
						l = e.oldIndex,
						c = e.newIndex,
						u = e.oldDraggableIndex,
						d = e.newDraggableIndex,
						h = e.originalEvent,
						p = e.putSortable,
						f = e.extraEventProperties;
					if ((t = t || (n && n[It]))) {
						var g,
							m = t.options,
							v = 'on' + o.charAt(0).toUpperCase() + o.substr(1);
						!window.CustomEvent || nt || ot
							? (g = document.createEvent('Event')).initEvent(
									o,
									!0,
									!0
								)
							: (g = new CustomEvent(o, {
									bubbles: !0,
									cancelable: !0,
								})),
							(g.to = a || n),
							(g.from = s || n),
							(g.item = r || n),
							(g.clone = i),
							(g.oldIndex = l),
							(g.newIndex = c),
							(g.oldDraggableIndex = u),
							(g.newDraggableIndex = d),
							(g.originalEvent = h),
							(g.pullMode = p ? p.lastPutMode : void 0);
						var b = Ve(Ve({}, f), Nt.getEventProperties(o, t));
						for (var y in b) g[y] = b[y];
						n && n.dispatchEvent(g), m[v] && m[v].call(t, g);
					}
				})(
					Ve(
						{
							putSortable: Kt,
							cloneEl: Ut,
							targetEl: Ht,
							rootEl: Bt,
							oldIndex: Wt,
							oldDraggableIndex: Zt,
							newIndex: Gt,
							newDraggableIndex: Vt,
						},
						e
					)
				);
			}
			var Ht,
				Ft,
				$t,
				Bt,
				Xt,
				zt,
				Ut,
				Yt,
				Wt,
				Gt,
				Zt,
				Vt,
				Jt,
				Kt,
				en,
				tn,
				nn,
				on,
				rn,
				an,
				sn,
				ln,
				cn,
				un,
				dn,
				hn = !1,
				pn = !1,
				fn = [],
				gn = !1,
				mn = !1,
				vn = [],
				bn = !1,
				yn = [],
				wn = 'undefined' != typeof document,
				kn = at,
				xn = ot || nt ? 'cssFloat' : 'float',
				En =
					wn &&
					!st &&
					!at &&
					'draggable' in document.createElement('div'),
				Sn = (function () {
					if (wn) {
						if (nt) return !1;
						var e = document.createElement('x');
						return (
							(e.style.cssText = 'pointer-events:auto'),
							'auto' === e.style.pointerEvents
						);
					}
				})(),
				Tn = function (e, t) {
					var n = vt(e),
						o =
							parseInt(n.width) -
							parseInt(n.paddingLeft) -
							parseInt(n.paddingRight) -
							parseInt(n.borderLeftWidth) -
							parseInt(n.borderRightWidth),
						r = xt(e, 0, t),
						i = xt(e, 1, t),
						a = r && vt(r),
						s = i && vt(i),
						l =
							a &&
							parseInt(a.marginLeft) +
								parseInt(a.marginRight) +
								_t(r).width,
						c =
							s &&
							parseInt(s.marginLeft) +
								parseInt(s.marginRight) +
								_t(i).width;
					if ('flex' === n.display)
						return 'column' === n.flexDirection ||
							'column-reverse' === n.flexDirection
							? 'vertical'
							: 'horizontal';
					if ('grid' === n.display)
						return n.gridTemplateColumns.split(' ').length <= 1
							? 'vertical'
							: 'horizontal';
					if (r && a.float && 'none' !== a.float) {
						var u = 'left' === a.float ? 'left' : 'right';
						return !i || ('both' !== s.clear && s.clear !== u)
							? 'horizontal'
							: 'vertical';
					}
					return r &&
						('block' === a.display ||
							'flex' === a.display ||
							'table' === a.display ||
							'grid' === a.display ||
							(l >= o && 'none' === n[xn]) ||
							(i && 'none' === n[xn] && l + c > o))
						? 'vertical'
						: 'horizontal';
				},
				jn = function (e) {
					function t(e, n) {
						return function (o, r, i, a) {
							var s =
								o.options.group.name &&
								r.options.group.name &&
								o.options.group.name === r.options.group.name;
							if (null == e && (n || s)) return !0;
							if (null == e || !1 === e) return !1;
							if (n && 'clone' === e) return e;
							if ('function' == typeof e)
								return t(e(o, r, i, a), n)(o, r, i, a);
							var l = (n ? o : r).options.group.name;
							return (
								!0 === e ||
								('string' == typeof e && e === l) ||
								(e.join && e.indexOf(l) > -1)
							);
						};
					}
					var n = {},
						o = e.group;
					(o && 'object' == Je(o)) || (o = { name: o }),
						(n.name = o.name),
						(n.checkPull = t(o.pull, !0)),
						(n.checkPut = t(o.put)),
						(n.revertClone = o.revertClone),
						(e.group = n);
				},
				Dn = function () {
					!Sn && $t && vt($t, 'display', 'none');
				},
				Cn = function () {
					!Sn && $t && vt($t, 'display', '');
				};
			wn &&
				!st &&
				document.addEventListener(
					'click',
					function (e) {
						if (pn)
							return (
								e.preventDefault(),
								e.stopPropagation && e.stopPropagation(),
								e.stopImmediatePropagation &&
									e.stopImmediatePropagation(),
								(pn = !1),
								!1
							);
					},
					!0
				);
			var Ln = function (e) {
					if (Ht) {
						var t = (function (e, t) {
							var n;
							return (
								fn.some(function (o) {
									var r = o[It].options.emptyInsertThreshold;
									if (r && !Et(o)) {
										var i = _t(o),
											a =
												e >= i.left - r &&
												e <= i.right + r,
											s =
												t >= i.top - r &&
												t <= i.bottom + r;
										return a && s ? (n = o) : void 0;
									}
								}),
								n
							);
						})(
							(e = e.touches ? e.touches[0] : e).clientX,
							e.clientY
						);
						if (t) {
							var n = {};
							for (var o in e)
								e.hasOwnProperty(o) && (n[o] = e[o]);
							(n.target = n.rootEl = t),
								(n.preventDefault = void 0),
								(n.stopPropagation = void 0),
								t[It]._onDragOver(n);
						}
					}
				},
				An = function (e) {
					Ht && Ht.parentNode[It]._isOutsideThisEl(e.target);
				};
			function On(e, t) {
				if (!e || !e.nodeType || 1 !== e.nodeType)
					throw 'Sortable: `el` must be an HTMLElement, not '.concat(
						{}.toString.call(e)
					);
				(this.el = e), (this.options = t = et({}, t)), (e[It] = this);
				var n,
					o,
					r = {
						group: null,
						sort: !0,
						disabled: !1,
						store: null,
						handle: null,
						draggable: /^[uo]l$/i.test(e.nodeName) ? '>li' : '>*',
						swapThreshold: 1,
						invertSwap: !1,
						invertedSwapThreshold: null,
						removeCloneOnHide: !0,
						direction: function () {
							return Tn(e, this.options);
						},
						ghostClass: 'sortable-ghost',
						chosenClass: 'sortable-chosen',
						dragClass: 'sortable-drag',
						ignore: 'a, img',
						filter: null,
						preventOnFilter: !0,
						animation: 0,
						easing: null,
						setData: function (e, t) {
							e.setData('Text', t.textContent);
						},
						dropBubble: !1,
						dragoverBubble: !1,
						dataIdAttr: 'data-id',
						delay: 0,
						delayOnTouchOnly: !1,
						touchStartThreshold:
							(Number.parseInt ? Number : window).parseInt(
								window.devicePixelRatio,
								10
							) || 1,
						forceFallback: !1,
						fallbackClass: 'sortable-fallback',
						fallbackOnBody: !1,
						fallbackTolerance: 0,
						fallbackOffset: { x: 0, y: 0 },
						supportPointer:
							!1 !== On.supportPointer &&
							'PointerEvent' in window &&
							(!it || at),
						emptyInsertThreshold: 5,
					};
				for (var i in (Nt.initializePlugins(this, e, r), r))
					!(i in t) && (t[i] = r[i]);
				for (var a in (jn(t), this))
					'_' === a.charAt(0) &&
						'function' == typeof this[a] &&
						(this[a] = this[a].bind(this));
				(this.nativeDraggable = !t.forceFallback && En),
					this.nativeDraggable &&
						(this.options.touchStartThreshold = 1),
					t.supportPointer
						? ct(e, 'pointerdown', this._onTapStart)
						: (ct(e, 'mousedown', this._onTapStart),
							ct(e, 'touchstart', this._onTapStart)),
					this.nativeDraggable &&
						(ct(e, 'dragover', this), ct(e, 'dragenter', this)),
					fn.push(this.el),
					t.store &&
						t.store.get &&
						this.sort(t.store.get(this) || []),
					et(
						this,
						((o = []),
						{
							captureAnimationState: function () {
								(o = []),
									this.options.animation &&
										[].slice
											.call(this.el.children)
											.forEach(function (e) {
												if (
													'none' !==
														vt(e, 'display') &&
													e !== On.ghost
												) {
													o.push({
														target: e,
														rect: _t(e),
													});
													var t = Ve(
														{},
														o[o.length - 1].rect
													);
													if (
														e.thisAnimationDuration
													) {
														var n = bt(e, !0);
														n &&
															((t.top -= n.f),
															(t.left -= n.e));
													}
													e.fromRect = t;
												}
											});
							},
							addAnimationState: function (e) {
								o.push(e);
							},
							removeAnimationState: function (e) {
								o.splice(
									(function (e, t) {
										for (var n in e)
											if (e.hasOwnProperty(n))
												for (var o in t)
													if (
														t.hasOwnProperty(o) &&
														t[o] === e[n][o]
													)
														return Number(n);
										return -1;
									})(o, { target: e }),
									1
								);
							},
							animateAll: function (e) {
								var t = this;
								if (!this.options.animation)
									return (
										clearTimeout(n),
										void ('function' == typeof e && e())
									);
								var r = !1,
									i = 0;
								o.forEach(function (e) {
									var n = 0,
										o = e.target,
										a = o.fromRect,
										s = _t(o),
										l = o.prevFromRect,
										c = o.prevToRect,
										u = e.rect,
										d = bt(o, !0);
									d && ((s.top -= d.f), (s.left -= d.e)),
										(o.toRect = s),
										o.thisAnimationDuration &&
											Dt(l, s) &&
											!Dt(a, s) &&
											(u.top - s.top) /
												(u.left - s.left) ==
												(a.top - s.top) /
													(a.left - s.left) &&
											(n = (function (e, t, n, o) {
												return (
													(Math.sqrt(
														Math.pow(
															t.top - e.top,
															2
														) +
															Math.pow(
																t.left - e.left,
																2
															)
													) /
														Math.sqrt(
															Math.pow(
																t.top - n.top,
																2
															) +
																Math.pow(
																	t.left -
																		n.left,
																	2
																)
														)) *
													o.animation
												);
											})(u, l, c, t.options)),
										Dt(s, a) ||
											((o.prevFromRect = a),
											(o.prevToRect = s),
											n || (n = t.options.animation),
											t.animate(o, u, s, n)),
										n &&
											((r = !0),
											(i = Math.max(i, n)),
											clearTimeout(o.animationResetTimer),
											(o.animationResetTimer = setTimeout(
												function () {
													(o.animationTime = 0),
														(o.prevFromRect = null),
														(o.fromRect = null),
														(o.prevToRect = null),
														(o.thisAnimationDuration =
															null);
												},
												n
											)),
											(o.thisAnimationDuration = n));
								}),
									clearTimeout(n),
									r
										? (n = setTimeout(function () {
												'function' == typeof e && e();
											}, i))
										: 'function' == typeof e && e(),
									(o = []);
							},
							animate: function (e, t, n, o) {
								if (o) {
									vt(e, 'transition', ''),
										vt(e, 'transform', '');
									var r = bt(this.el),
										i = r && r.a,
										a = r && r.d,
										s = (t.left - n.left) / (i || 1),
										l = (t.top - n.top) / (a || 1);
									(e.animatingX = !!s),
										(e.animatingY = !!l),
										vt(
											e,
											'transform',
											'translate3d(' +
												s +
												'px,' +
												l +
												'px,0)'
										),
										(this.forRepaintDummy = (function (e) {
											return e.offsetWidth;
										})(e)),
										vt(
											e,
											'transition',
											'transform ' +
												o +
												'ms' +
												(this.options.easing
													? ' ' + this.options.easing
													: '')
										),
										vt(
											e,
											'transform',
											'translate3d(0,0,0)'
										),
										'number' == typeof e.animated &&
											clearTimeout(e.animated),
										(e.animated = setTimeout(function () {
											vt(e, 'transition', ''),
												vt(e, 'transform', ''),
												(e.animated = !1),
												(e.animatingX = !1),
												(e.animatingY = !1);
										}, o));
								}
							},
						})
					);
			}
			function In(e, t, n, o, r, i, a, s) {
				var l,
					c,
					u = e[It],
					d = u.options.onMove;
				return (
					!window.CustomEvent || nt || ot
						? (l = document.createEvent('Event')).initEvent(
								'move',
								!0,
								!0
							)
						: (l = new CustomEvent('move', {
								bubbles: !0,
								cancelable: !0,
							})),
					(l.to = t),
					(l.from = e),
					(l.dragged = n),
					(l.draggedRect = o),
					(l.related = r || t),
					(l.relatedRect = i || _t(t)),
					(l.willInsertAfter = s),
					(l.originalEvent = a),
					e.dispatchEvent(l),
					d && (c = d.call(u, l, a)),
					c
				);
			}
			function Pn(e) {
				e.draggable = !1;
			}
			function Mn() {
				bn = !1;
			}
			function Nn(e) {
				for (
					var t =
							e.tagName +
							e.className +
							e.src +
							e.href +
							e.textContent,
						n = t.length,
						o = 0;
					n--;

				)
					o += t.charCodeAt(n);
				return o.toString(36);
			}
			function Qn(e) {
				return setTimeout(e, 0);
			}
			function qn(e) {
				return clearTimeout(e);
			}
			(On.prototype = {
				constructor: On,
				_isOutsideThisEl: function (e) {
					this.el.contains(e) || e === this.el || (ln = null);
				},
				_getDirection: function (e, t) {
					return 'function' == typeof this.options.direction
						? this.options.direction.call(this, e, t, Ht)
						: this.options.direction;
				},
				_onTapStart: function (e) {
					if (e.cancelable) {
						var t = this,
							n = this.el,
							o = this.options,
							r = o.preventOnFilter,
							i = e.type,
							a =
								(e.touches && e.touches[0]) ||
								(e.pointerType &&
									'touch' === e.pointerType &&
									e),
							s = (a || e).target,
							l =
								(e.target.shadowRoot &&
									((e.path && e.path[0]) ||
										(e.composedPath &&
											e.composedPath()[0]))) ||
								s,
							c = o.filter;
						if (
							((function (e) {
								yn.length = 0;
								for (
									var t = e.getElementsByTagName('input'),
										n = t.length;
									n--;

								) {
									var o = t[n];
									o.checked && yn.push(o);
								}
							})(n),
							!Ht &&
								!(
									(/mousedown|pointerdown/.test(i) &&
										0 !== e.button) ||
									o.disabled
								) &&
								!l.isContentEditable &&
								(this.nativeDraggable ||
									!it ||
									!s ||
									'SELECT' !== s.tagName.toUpperCase()) &&
								!(
									((s = pt(s, o.draggable, n, !1)) &&
										s.animated) ||
									zt === s
								))
						) {
							if (
								((Wt = St(s)),
								(Zt = St(s, o.draggable)),
								'function' == typeof c)
							) {
								if (c.call(this, e, s, this))
									return (
										Rt({
											sortable: t,
											rootEl: l,
											name: 'filter',
											targetEl: s,
											toEl: n,
											fromEl: n,
										}),
										qt('filter', t, { evt: e }),
										void (r && e.preventDefault())
									);
							} else if (
								c &&
								(c = c.split(',').some(function (o) {
									if ((o = pt(l, o.trim(), n, !1)))
										return (
											Rt({
												sortable: t,
												rootEl: o,
												name: 'filter',
												targetEl: s,
												fromEl: n,
												toEl: n,
											}),
											qt('filter', t, { evt: e }),
											!0
										);
								}))
							)
								return void (r && e.preventDefault());
							(o.handle && !pt(l, o.handle, n, !1)) ||
								this._prepareDragStart(e, a, s);
						}
					}
				},
				_prepareDragStart: function (e, t, n) {
					var o,
						r = this,
						i = r.el,
						a = r.options,
						s = i.ownerDocument;
					if (n && !Ht && n.parentNode === i) {
						var l = _t(n);
						if (
							((Bt = i),
							(Ft = (Ht = n).parentNode),
							(Xt = Ht.nextSibling),
							(zt = n),
							(Jt = a.group),
							(On.dragged = Ht),
							(en = {
								target: Ht,
								clientX: (t || e).clientX,
								clientY: (t || e).clientY,
							}),
							(rn = en.clientX - l.left),
							(an = en.clientY - l.top),
							(this._lastX = (t || e).clientX),
							(this._lastY = (t || e).clientY),
							(Ht.style['will-change'] = 'all'),
							(o = function () {
								qt('delayEnded', r, { evt: e }),
									On.eventCanceled
										? r._onDrop()
										: (r._disableDelayedDragEvents(),
											!rt &&
												r.nativeDraggable &&
												(Ht.draggable = !0),
											r._triggerDragStart(e, t),
											Rt({
												sortable: r,
												name: 'choose',
												originalEvent: e,
											}),
											mt(Ht, a.chosenClass, !0));
							}),
							a.ignore.split(',').forEach(function (e) {
								yt(Ht, e.trim(), Pn);
							}),
							ct(s, 'dragover', Ln),
							ct(s, 'mousemove', Ln),
							ct(s, 'touchmove', Ln),
							a.supportPointer
								? (ct(s, 'pointerup', r._onDrop),
									!this.nativeDraggable &&
										ct(s, 'pointercancel', r._onDrop))
								: (ct(s, 'mouseup', r._onDrop),
									ct(s, 'touchend', r._onDrop),
									ct(s, 'touchcancel', r._onDrop)),
							rt &&
								this.nativeDraggable &&
								((this.options.touchStartThreshold = 4),
								(Ht.draggable = !0)),
							qt('delayStart', this, { evt: e }),
							!a.delay ||
								(a.delayOnTouchOnly && !t) ||
								(this.nativeDraggable && (ot || nt)))
						)
							o();
						else {
							if (On.eventCanceled) return void this._onDrop();
							a.supportPointer
								? (ct(s, 'pointerup', r._disableDelayedDrag),
									ct(
										s,
										'pointercancel',
										r._disableDelayedDrag
									))
								: (ct(s, 'mouseup', r._disableDelayedDrag),
									ct(s, 'touchend', r._disableDelayedDrag),
									ct(
										s,
										'touchcancel',
										r._disableDelayedDrag
									)),
								ct(
									s,
									'mousemove',
									r._delayedDragTouchMoveHandler
								),
								ct(
									s,
									'touchmove',
									r._delayedDragTouchMoveHandler
								),
								a.supportPointer &&
									ct(
										s,
										'pointermove',
										r._delayedDragTouchMoveHandler
									),
								(r._dragStartTimer = setTimeout(o, a.delay));
						}
					}
				},
				_delayedDragTouchMoveHandler: function (e) {
					var t = e.touches ? e.touches[0] : e;
					Math.max(
						Math.abs(t.clientX - this._lastX),
						Math.abs(t.clientY - this._lastY)
					) >=
						Math.floor(
							this.options.touchStartThreshold /
								((this.nativeDraggable &&
									window.devicePixelRatio) ||
									1)
						) && this._disableDelayedDrag();
				},
				_disableDelayedDrag: function () {
					Ht && Pn(Ht),
						clearTimeout(this._dragStartTimer),
						this._disableDelayedDragEvents();
				},
				_disableDelayedDragEvents: function () {
					var e = this.el.ownerDocument;
					ut(e, 'mouseup', this._disableDelayedDrag),
						ut(e, 'touchend', this._disableDelayedDrag),
						ut(e, 'touchcancel', this._disableDelayedDrag),
						ut(e, 'pointerup', this._disableDelayedDrag),
						ut(e, 'pointercancel', this._disableDelayedDrag),
						ut(e, 'mousemove', this._delayedDragTouchMoveHandler),
						ut(e, 'touchmove', this._delayedDragTouchMoveHandler),
						ut(e, 'pointermove', this._delayedDragTouchMoveHandler);
				},
				_triggerDragStart: function (e, t) {
					(t = t || ('touch' == e.pointerType && e)),
						!this.nativeDraggable || t
							? this.options.supportPointer
								? ct(document, 'pointermove', this._onTouchMove)
								: ct(
										document,
										t ? 'touchmove' : 'mousemove',
										this._onTouchMove
									)
							: (ct(Ht, 'dragend', this),
								ct(Bt, 'dragstart', this._onDragStart));
					try {
						document.selection
							? Qn(function () {
									document.selection.empty();
								})
							: window.getSelection().removeAllRanges();
					} catch (e) {}
				},
				_dragStarted: function (e, t) {
					if (((hn = !1), Bt && Ht)) {
						qt('dragStarted', this, { evt: t }),
							this.nativeDraggable &&
								ct(document, 'dragover', An);
						var n = this.options;
						!e && mt(Ht, n.dragClass, !1),
							mt(Ht, n.ghostClass, !0),
							(On.active = this),
							e && this._appendGhost(),
							Rt({
								sortable: this,
								name: 'start',
								originalEvent: t,
							});
					} else this._nulling();
				},
				_emulateDragOver: function () {
					if (tn) {
						(this._lastX = tn.clientX),
							(this._lastY = tn.clientY),
							Dn();
						for (
							var e = document.elementFromPoint(
									tn.clientX,
									tn.clientY
								),
								t = e;
							e &&
							e.shadowRoot &&
							(e = e.shadowRoot.elementFromPoint(
								tn.clientX,
								tn.clientY
							)) !== t;

						)
							t = e;
						if ((Ht.parentNode[It]._isOutsideThisEl(e), t))
							do {
								if (
									t[It] &&
									t[It]._onDragOver({
										clientX: tn.clientX,
										clientY: tn.clientY,
										target: e,
										rootEl: t,
									}) &&
									!this.options.dragoverBubble
								)
									break;
								e = t;
							} while ((t = ht(t)));
						Cn();
					}
				},
				_onTouchMove: function (e) {
					if (en) {
						var t = this.options,
							n = t.fallbackTolerance,
							o = t.fallbackOffset,
							r = e.touches ? e.touches[0] : e,
							i = $t && bt($t, !0),
							a = $t && i && i.a,
							s = $t && i && i.d,
							l = kn && dn && Tt(dn),
							c =
								(r.clientX - en.clientX + o.x) / (a || 1) +
								(l ? l[0] - vn[0] : 0) / (a || 1),
							u =
								(r.clientY - en.clientY + o.y) / (s || 1) +
								(l ? l[1] - vn[1] : 0) / (s || 1);
						if (!On.active && !hn) {
							if (
								n &&
								Math.max(
									Math.abs(r.clientX - this._lastX),
									Math.abs(r.clientY - this._lastY)
								) < n
							)
								return;
							this._onDragStart(e, !0);
						}
						if ($t) {
							i
								? ((i.e += c - (nn || 0)),
									(i.f += u - (on || 0)))
								: (i = { a: 1, b: 0, c: 0, d: 1, e: c, f: u });
							var d = 'matrix('
								.concat(i.a, ',')
								.concat(i.b, ',')
								.concat(i.c, ',')
								.concat(i.d, ',')
								.concat(i.e, ',')
								.concat(i.f, ')');
							vt($t, 'webkitTransform', d),
								vt($t, 'mozTransform', d),
								vt($t, 'msTransform', d),
								vt($t, 'transform', d),
								(nn = c),
								(on = u),
								(tn = r);
						}
						e.cancelable && e.preventDefault();
					}
				},
				_appendGhost: function () {
					if (!$t) {
						var e = this.options.fallbackOnBody
								? document.body
								: Bt,
							t = _t(Ht, !0, kn, !0, e),
							n = this.options;
						if (kn) {
							for (
								dn = e;
								'static' === vt(dn, 'position') &&
								'none' === vt(dn, 'transform') &&
								dn !== document;

							)
								dn = dn.parentNode;
							dn !== document.body &&
							dn !== document.documentElement
								? (dn === document && (dn = wt()),
									(t.top += dn.scrollTop),
									(t.left += dn.scrollLeft))
								: (dn = wt()),
								(vn = Tt(dn));
						}
						mt(($t = Ht.cloneNode(!0)), n.ghostClass, !1),
							mt($t, n.fallbackClass, !0),
							mt($t, n.dragClass, !0),
							vt($t, 'transition', ''),
							vt($t, 'transform', ''),
							vt($t, 'box-sizing', 'border-box'),
							vt($t, 'margin', 0),
							vt($t, 'top', t.top),
							vt($t, 'left', t.left),
							vt($t, 'width', t.width),
							vt($t, 'height', t.height),
							vt($t, 'opacity', '0.8'),
							vt($t, 'position', kn ? 'absolute' : 'fixed'),
							vt($t, 'zIndex', '100000'),
							vt($t, 'pointerEvents', 'none'),
							(On.ghost = $t),
							e.appendChild($t),
							vt(
								$t,
								'transform-origin',
								(rn / parseInt($t.style.width)) * 100 +
									'% ' +
									(an / parseInt($t.style.height)) * 100 +
									'%'
							);
					}
				},
				_onDragStart: function (e, t) {
					var n = this,
						o = e.dataTransfer,
						r = n.options;
					qt('dragStart', this, { evt: e }),
						On.eventCanceled
							? this._onDrop()
							: (qt('setupClone', this),
								On.eventCanceled ||
									((Ut = At(Ht)).removeAttribute('id'),
									(Ut.draggable = !1),
									(Ut.style['will-change'] = ''),
									this._hideClone(),
									mt(Ut, this.options.chosenClass, !1),
									(On.clone = Ut)),
								(n.cloneId = Qn(function () {
									qt('clone', n),
										On.eventCanceled ||
											(n.options.removeCloneOnHide ||
												Bt.insertBefore(Ut, Ht),
											n._hideClone(),
											Rt({ sortable: n, name: 'clone' }));
								})),
								!t && mt(Ht, r.dragClass, !0),
								t
									? ((pn = !0),
										(n._loopId = setInterval(
											n._emulateDragOver,
											50
										)))
									: (ut(document, 'mouseup', n._onDrop),
										ut(document, 'touchend', n._onDrop),
										ut(document, 'touchcancel', n._onDrop),
										o &&
											((o.effectAllowed = 'move'),
											r.setData &&
												r.setData.call(n, o, Ht)),
										ct(document, 'drop', n),
										vt(Ht, 'transform', 'translateZ(0)')),
								(hn = !0),
								(n._dragStartId = Qn(
									n._dragStarted.bind(n, t, e)
								)),
								ct(document, 'selectstart', n),
								(sn = !0),
								window.getSelection().removeAllRanges(),
								it && vt(document.body, 'user-select', 'none'));
				},
				_onDragOver: function (e) {
					var t,
						n,
						o,
						r,
						i = this.el,
						a = e.target,
						s = this.options,
						l = s.group,
						c = On.active,
						u = Jt === l,
						d = s.sort,
						h = Kt || c,
						p = this,
						f = !1;
					if (!bn) {
						if (
							(void 0 !== e.preventDefault &&
								e.cancelable &&
								e.preventDefault(),
							(a = pt(a, s.draggable, i, !0)),
							C('dragOver'),
							On.eventCanceled)
						)
							return f;
						if (
							Ht.contains(e.target) ||
							(a.animated && a.animatingX && a.animatingY) ||
							p._ignoreWhileAnimating === a
						)
							return A(!1);
						if (
							((pn = !1),
							c &&
								!s.disabled &&
								(u
									? d || (o = Ft !== Bt)
									: Kt === this ||
										((this.lastPutMode = Jt.checkPull(
											this,
											c,
											Ht,
											e
										)) &&
											l.checkPut(this, c, Ht, e))))
						) {
							if (
								((r = 'vertical' === this._getDirection(e, a)),
								(t = _t(Ht)),
								C('dragOverValid'),
								On.eventCanceled)
							)
								return f;
							if (o)
								return (
									(Ft = Bt),
									L(),
									this._hideClone(),
									C('revert'),
									On.eventCanceled ||
										(Xt
											? Bt.insertBefore(Ht, Xt)
											: Bt.appendChild(Ht)),
									A(!0)
								);
							var g = Et(i, s.draggable);
							if (
								!g ||
								((function (e, t, n) {
									var o = _t(Et(n.el, n.options.draggable)),
										r = Ot(n.el, n.options, $t);
									return t
										? e.clientX > r.right + 10 ||
												(e.clientY > o.bottom &&
													e.clientX > o.left)
										: e.clientY > r.bottom + 10 ||
												(e.clientX > o.right &&
													e.clientY > o.top);
								})(e, r, this) &&
									!g.animated)
							) {
								if (g === Ht) return A(!1);
								if (
									(g && i === e.target && (a = g),
									a && (n = _t(a)),
									!1 !== In(Bt, i, Ht, t, a, n, e, !!a))
								)
									return (
										L(),
										g && g.nextSibling
											? i.insertBefore(Ht, g.nextSibling)
											: i.appendChild(Ht),
										(Ft = i),
										O(),
										A(!0)
									);
							} else if (
								g &&
								(function (e, t, n) {
									var o = _t(xt(n.el, 0, n.options, !0)),
										r = Ot(n.el, n.options, $t);
									return t
										? e.clientX < r.left - 10 ||
												(e.clientY < o.top &&
													e.clientX < o.right)
										: e.clientY < r.top - 10 ||
												(e.clientY < o.bottom &&
													e.clientX < o.left);
								})(e, r, this)
							) {
								var m = xt(i, 0, s, !0);
								if (m === Ht) return A(!1);
								if (
									((n = _t((a = m))),
									!1 !== In(Bt, i, Ht, t, a, n, e, !1))
								)
									return (
										L(),
										i.insertBefore(Ht, m),
										(Ft = i),
										O(),
										A(!0)
									);
							} else if (a.parentNode === i) {
								n = _t(a);
								var v,
									b,
									y,
									w = Ht.parentNode !== i,
									_ = !(function (e, t, n) {
										var o = n ? e.left : e.top,
											r = n ? e.right : e.bottom,
											i = n ? e.width : e.height,
											a = n ? t.left : t.top,
											s = n ? t.right : t.bottom,
											l = n ? t.width : t.height;
										return (
											o === a ||
											r === s ||
											o + i / 2 === a + l / 2
										);
									})(
										(Ht.animated && Ht.toRect) || t,
										(a.animated && a.toRect) || n,
										r
									),
									k = r ? 'top' : 'left',
									x =
										kt(a, 'top', 'top') ||
										kt(Ht, 'top', 'top'),
									E = x ? x.scrollTop : void 0;
								if (
									(ln !== a &&
										((b = n[k]),
										(gn = !1),
										(mn = (!_ && s.invertSwap) || w)),
									(v = (function (e, t, n, o, r, i, a, s) {
										var l = o ? e.clientY : e.clientX,
											c = o ? n.height : n.width,
											u = o ? n.top : n.left,
											d = o ? n.bottom : n.right,
											h = !1;
										if (!a)
											if (s && un < c * r) {
												if (
													(!gn &&
														(1 === cn
															? l >
																u + (c * i) / 2
															: l <
																d -
																	(c * i) /
																		2) &&
														(gn = !0),
													gn)
												)
													h = !0;
												else if (
													1 === cn
														? l < u + un
														: l > d - un
												)
													return -cn;
											} else if (
												l > u + (c * (1 - r)) / 2 &&
												l < d - (c * (1 - r)) / 2
											)
												return (function (e) {
													return St(Ht) < St(e)
														? 1
														: -1;
												})(t);
										return (h = h || a) &&
											(l < u + (c * i) / 2 ||
												l > d - (c * i) / 2)
											? l > u + c / 2
												? 1
												: -1
											: 0;
									})(
										e,
										a,
										n,
										r,
										_ ? 1 : s.swapThreshold,
										null == s.invertedSwapThreshold
											? s.swapThreshold
											: s.invertedSwapThreshold,
										mn,
										ln === a
									)),
									0 !== v)
								) {
									var S = St(Ht);
									do {
										(S -= v), (y = Ft.children[S]);
									} while (
										y &&
										('none' === vt(y, 'display') ||
											y === $t)
									);
								}
								if (0 === v || y === a) return A(!1);
								(ln = a), (cn = v);
								var T = a.nextElementSibling,
									j = !1,
									D = In(
										Bt,
										i,
										Ht,
										t,
										a,
										n,
										e,
										(j = 1 === v)
									);
								if (!1 !== D)
									return (
										(1 !== D && -1 !== D) || (j = 1 === D),
										(bn = !0),
										setTimeout(Mn, 30),
										L(),
										j && !T
											? i.appendChild(Ht)
											: a.parentNode.insertBefore(
													Ht,
													j ? T : a
												),
										x && Lt(x, 0, E - x.scrollTop),
										(Ft = Ht.parentNode),
										void 0 === b ||
											mn ||
											(un = Math.abs(b - _t(a)[k])),
										O(),
										A(!0)
									);
							}
							if (i.contains(Ht)) return A(!1);
						}
						return !1;
					}
					function C(s, l) {
						qt(
							s,
							p,
							Ve(
								{
									evt: e,
									isOwner: u,
									axis: r ? 'vertical' : 'horizontal',
									revert: o,
									dragRect: t,
									targetRect: n,
									canSort: d,
									fromSortable: h,
									target: a,
									completed: A,
									onMove: function (n, o) {
										return In(Bt, i, Ht, t, n, _t(n), e, o);
									},
									changed: O,
								},
								l
							)
						);
					}
					function L() {
						C('dragOverAnimationCapture'),
							p.captureAnimationState(),
							p !== h && h.captureAnimationState();
					}
					function A(t) {
						return (
							C('dragOverCompleted', { insertion: t }),
							t &&
								(u ? c._hideClone() : c._showClone(p),
								p !== h &&
									(mt(
										Ht,
										Kt
											? Kt.options.ghostClass
											: c.options.ghostClass,
										!1
									),
									mt(Ht, s.ghostClass, !0)),
								Kt !== p && p !== On.active
									? (Kt = p)
									: p === On.active && Kt && (Kt = null),
								h === p && (p._ignoreWhileAnimating = a),
								p.animateAll(function () {
									C('dragOverAnimationComplete'),
										(p._ignoreWhileAnimating = null);
								}),
								p !== h &&
									(h.animateAll(),
									(h._ignoreWhileAnimating = null))),
							((a === Ht && !Ht.animated) ||
								(a === i && !a.animated)) &&
								(ln = null),
							s.dragoverBubble ||
								e.rootEl ||
								a === document ||
								(Ht.parentNode[It]._isOutsideThisEl(e.target),
								!t && Ln(e)),
							!s.dragoverBubble &&
								e.stopPropagation &&
								e.stopPropagation(),
							(f = !0)
						);
					}
					function O() {
						(Gt = St(Ht)),
							(Vt = St(Ht, s.draggable)),
							Rt({
								sortable: p,
								name: 'change',
								toEl: i,
								newIndex: Gt,
								newDraggableIndex: Vt,
								originalEvent: e,
							});
					}
				},
				_ignoreWhileAnimating: null,
				_offMoveEvents: function () {
					ut(document, 'mousemove', this._onTouchMove),
						ut(document, 'touchmove', this._onTouchMove),
						ut(document, 'pointermove', this._onTouchMove),
						ut(document, 'dragover', Ln),
						ut(document, 'mousemove', Ln),
						ut(document, 'touchmove', Ln);
				},
				_offUpEvents: function () {
					var e = this.el.ownerDocument;
					ut(e, 'mouseup', this._onDrop),
						ut(e, 'touchend', this._onDrop),
						ut(e, 'pointerup', this._onDrop),
						ut(e, 'pointercancel', this._onDrop),
						ut(e, 'touchcancel', this._onDrop),
						ut(document, 'selectstart', this);
				},
				_onDrop: function (e) {
					var t = this.el,
						n = this.options;
					(Gt = St(Ht)),
						(Vt = St(Ht, n.draggable)),
						qt('drop', this, { evt: e }),
						(Ft = Ht && Ht.parentNode),
						(Gt = St(Ht)),
						(Vt = St(Ht, n.draggable)),
						On.eventCanceled ||
							((hn = !1),
							(mn = !1),
							(gn = !1),
							clearInterval(this._loopId),
							clearTimeout(this._dragStartTimer),
							qn(this.cloneId),
							qn(this._dragStartId),
							this.nativeDraggable &&
								(ut(document, 'drop', this),
								ut(t, 'dragstart', this._onDragStart)),
							this._offMoveEvents(),
							this._offUpEvents(),
							it && vt(document.body, 'user-select', ''),
							vt(Ht, 'transform', ''),
							e &&
								(sn &&
									(e.cancelable && e.preventDefault(),
									!n.dropBubble && e.stopPropagation()),
								$t &&
									$t.parentNode &&
									$t.parentNode.removeChild($t),
								(Bt === Ft ||
									(Kt && 'clone' !== Kt.lastPutMode)) &&
									Ut &&
									Ut.parentNode &&
									Ut.parentNode.removeChild(Ut),
								Ht &&
									(this.nativeDraggable &&
										ut(Ht, 'dragend', this),
									Pn(Ht),
									(Ht.style['will-change'] = ''),
									sn &&
										!hn &&
										mt(
											Ht,
											Kt
												? Kt.options.ghostClass
												: this.options.ghostClass,
											!1
										),
									mt(Ht, this.options.chosenClass, !1),
									Rt({
										sortable: this,
										name: 'unchoose',
										toEl: Ft,
										newIndex: null,
										newDraggableIndex: null,
										originalEvent: e,
									}),
									Bt !== Ft
										? (Gt >= 0 &&
												(Rt({
													rootEl: Ft,
													name: 'add',
													toEl: Ft,
													fromEl: Bt,
													originalEvent: e,
												}),
												Rt({
													sortable: this,
													name: 'remove',
													toEl: Ft,
													originalEvent: e,
												}),
												Rt({
													rootEl: Ft,
													name: 'sort',
													toEl: Ft,
													fromEl: Bt,
													originalEvent: e,
												}),
												Rt({
													sortable: this,
													name: 'sort',
													toEl: Ft,
													originalEvent: e,
												})),
											Kt && Kt.save())
										: Gt !== Wt &&
											Gt >= 0 &&
											(Rt({
												sortable: this,
												name: 'update',
												toEl: Ft,
												originalEvent: e,
											}),
											Rt({
												sortable: this,
												name: 'sort',
												toEl: Ft,
												originalEvent: e,
											})),
									On.active &&
										((null != Gt && -1 !== Gt) ||
											((Gt = Wt), (Vt = Zt)),
										Rt({
											sortable: this,
											name: 'end',
											toEl: Ft,
											originalEvent: e,
										}),
										this.save())))),
						this._nulling();
				},
				_nulling: function () {
					qt('nulling', this),
						(Bt =
							Ht =
							Ft =
							$t =
							Xt =
							Ut =
							zt =
							Yt =
							en =
							tn =
							sn =
							Gt =
							Vt =
							Wt =
							Zt =
							ln =
							cn =
							Kt =
							Jt =
							On.dragged =
							On.ghost =
							On.clone =
							On.active =
								null),
						yn.forEach(function (e) {
							e.checked = !0;
						}),
						(yn.length = nn = on = 0);
				},
				handleEvent: function (e) {
					switch (e.type) {
						case 'drop':
						case 'dragend':
							this._onDrop(e);
							break;
						case 'dragenter':
						case 'dragover':
							Ht &&
								(this._onDragOver(e),
								(function (e) {
									e.dataTransfer &&
										(e.dataTransfer.dropEffect = 'move'),
										e.cancelable && e.preventDefault();
								})(e));
							break;
						case 'selectstart':
							e.preventDefault();
					}
				},
				toArray: function () {
					for (
						var e,
							t = [],
							n = this.el.children,
							o = 0,
							r = n.length,
							i = this.options;
						o < r;
						o++
					)
						pt((e = n[o]), i.draggable, this.el, !1) &&
							t.push(e.getAttribute(i.dataIdAttr) || Nn(e));
					return t;
				},
				sort: function (e, t) {
					var n = {},
						o = this.el;
					this.toArray().forEach(function (e, t) {
						var r = o.children[t];
						pt(r, this.options.draggable, o, !1) && (n[e] = r);
					}, this),
						t && this.captureAnimationState(),
						e.forEach(function (e) {
							n[e] && (o.removeChild(n[e]), o.appendChild(n[e]));
						}),
						t && this.animateAll();
				},
				save: function () {
					var e = this.options.store;
					e && e.set && e.set(this);
				},
				closest: function (e, t) {
					return pt(e, t || this.options.draggable, this.el, !1);
				},
				option: function (e, t) {
					var n = this.options;
					if (void 0 === t) return n[e];
					var o = Nt.modifyOption(this, e, t);
					(n[e] = void 0 !== o ? o : t), 'group' === e && jn(n);
				},
				destroy: function () {
					qt('destroy', this);
					var e = this.el;
					(e[It] = null),
						ut(e, 'mousedown', this._onTapStart),
						ut(e, 'touchstart', this._onTapStart),
						ut(e, 'pointerdown', this._onTapStart),
						this.nativeDraggable &&
							(ut(e, 'dragover', this), ut(e, 'dragenter', this)),
						Array.prototype.forEach.call(
							e.querySelectorAll('[draggable]'),
							function (e) {
								e.removeAttribute('draggable');
							}
						),
						this._onDrop(),
						this._disableDelayedDragEvents(),
						fn.splice(fn.indexOf(this.el), 1),
						(this.el = e = null);
				},
				_hideClone: function () {
					if (!Yt) {
						if ((qt('hideClone', this), On.eventCanceled)) return;
						vt(Ut, 'display', 'none'),
							this.options.removeCloneOnHide &&
								Ut.parentNode &&
								Ut.parentNode.removeChild(Ut),
							(Yt = !0);
					}
				},
				_showClone: function (e) {
					if ('clone' === e.lastPutMode) {
						if (Yt) {
							if ((qt('showClone', this), On.eventCanceled))
								return;
							Ht.parentNode != Bt ||
							this.options.group.revertClone
								? Xt
									? Bt.insertBefore(Ut, Xt)
									: Bt.appendChild(Ut)
								: Bt.insertBefore(Ut, Ht),
								this.options.group.revertClone &&
									this.animate(Ht, Ut),
								vt(Ut, 'display', ''),
								(Yt = !1);
						}
					} else this._hideClone();
				},
			}),
				wn &&
					ct(document, 'touchmove', function (e) {
						(On.active || hn) && e.cancelable && e.preventDefault();
					}),
				(On.utils = {
					on: ct,
					off: ut,
					css: vt,
					find: yt,
					is: function (e, t) {
						return !!pt(e, t, e, !1);
					},
					extend: function (e, t) {
						if (e && t)
							for (var n in t)
								t.hasOwnProperty(n) && (e[n] = t[n]);
						return e;
					},
					throttle: Ct,
					closest: pt,
					toggleClass: mt,
					clone: At,
					index: St,
					nextTick: Qn,
					cancelNextTick: qn,
					detectDirection: Tn,
					getChild: xt,
					expando: It,
				}),
				(On.get = function (e) {
					return e[It];
				}),
				(On.mount = function () {
					for (
						var e = arguments.length, t = new Array(e), n = 0;
						n < e;
						n++
					)
						t[n] = arguments[n];
					t[0].constructor === Array && (t = t[0]),
						t.forEach(function (e) {
							if (!e.prototype || !e.prototype.constructor)
								throw 'Sortable: Mounted plugin must be a constructor function, not '.concat(
									{}.toString.call(e)
								);
							e.utils &&
								(On.utils = Ve(Ve({}, On.utils), e.utils)),
								Nt.mount(e);
						});
				}),
				(On.create = function (e, t) {
					return new On(e, t);
				}),
				(On.version = '1.15.6');
			var Rn,
				Hn,
				Fn,
				$n,
				Bn,
				Xn,
				zn = [],
				Un = !1;
			function Yn() {
				zn.forEach(function (e) {
					clearInterval(e.pid);
				}),
					(zn = []);
			}
			function Wn() {
				clearInterval(Xn);
			}
			var Gn = Ct(function (e, t, n, o) {
					if (t.scroll) {
						var r,
							i = (e.touches ? e.touches[0] : e).clientX,
							a = (e.touches ? e.touches[0] : e).clientY,
							s = t.scrollSensitivity,
							l = t.scrollSpeed,
							c = wt(),
							u = !1;
						Hn !== n &&
							((Hn = n),
							Yn(),
							(Rn = t.scroll),
							(r = t.scrollFn),
							!0 === Rn && (Rn = jt(n, !0)));
						var d = 0,
							h = Rn;
						do {
							var p = h,
								f = _t(p),
								g = f.top,
								m = f.bottom,
								v = f.left,
								b = f.right,
								y = f.width,
								w = f.height,
								_ = void 0,
								k = void 0,
								x = p.scrollWidth,
								E = p.scrollHeight,
								S = vt(p),
								T = p.scrollLeft,
								j = p.scrollTop;
							p === c
								? ((_ =
										y < x &&
										('auto' === S.overflowX ||
											'scroll' === S.overflowX ||
											'visible' === S.overflowX)),
									(k =
										w < E &&
										('auto' === S.overflowY ||
											'scroll' === S.overflowY ||
											'visible' === S.overflowY)))
								: ((_ =
										y < x &&
										('auto' === S.overflowX ||
											'scroll' === S.overflowX)),
									(k =
										w < E &&
										('auto' === S.overflowY ||
											'scroll' === S.overflowY)));
							var D =
									_ &&
									(Math.abs(b - i) <= s && T + y < x) -
										(Math.abs(v - i) <= s && !!T),
								C =
									k &&
									(Math.abs(m - a) <= s && j + w < E) -
										(Math.abs(g - a) <= s && !!j);
							if (!zn[d])
								for (var L = 0; L <= d; L++)
									zn[L] || (zn[L] = {});
							(zn[d].vx == D &&
								zn[d].vy == C &&
								zn[d].el === p) ||
								((zn[d].el = p),
								(zn[d].vx = D),
								(zn[d].vy = C),
								clearInterval(zn[d].pid),
								(0 == D && 0 == C) ||
									((u = !0),
									(zn[d].pid = setInterval(
										function () {
											o &&
												0 === this.layer &&
												On.active._onTouchMove(Bn);
											var t = zn[this.layer].vy
													? zn[this.layer].vy * l
													: 0,
												n = zn[this.layer].vx
													? zn[this.layer].vx * l
													: 0;
											('function' == typeof r &&
												'continue' !==
													r.call(
														On.dragged.parentNode[
															It
														],
														n,
														t,
														e,
														Bn,
														zn[this.layer].el
													)) ||
												Lt(zn[this.layer].el, n, t);
										}.bind({ layer: d }),
										24
									)))),
								d++;
						} while (t.bubbleScroll && h !== c && (h = jt(h, !1)));
						Un = u;
					}
				}, 30),
				Zn = function (e) {
					var t = e.originalEvent,
						n = e.putSortable,
						o = e.dragEl,
						r = e.activeSortable,
						i = e.dispatchSortableEvent,
						a = e.hideGhostForTarget,
						s = e.unhideGhostForTarget;
					if (t) {
						var l = n || r;
						a();
						var c =
								t.changedTouches && t.changedTouches.length
									? t.changedTouches[0]
									: t,
							u = document.elementFromPoint(c.clientX, c.clientY);
						s(),
							l &&
								!l.el.contains(u) &&
								(i('spill'),
								this.onSpill({ dragEl: o, putSortable: n }));
					}
				};
			function Vn() {}
			function Jn() {}
			(Vn.prototype = {
				startIndex: null,
				dragStart: function (e) {
					var t = e.oldDraggableIndex;
					this.startIndex = t;
				},
				onSpill: function (e) {
					var t = e.dragEl,
						n = e.putSortable;
					this.sortable.captureAnimationState(),
						n && n.captureAnimationState();
					var o = xt(this.sortable.el, this.startIndex, this.options);
					o
						? this.sortable.el.insertBefore(t, o)
						: this.sortable.el.appendChild(t),
						this.sortable.animateAll(),
						n && n.animateAll();
				},
				drop: Zn,
			}),
				et(Vn, { pluginName: 'revertOnSpill' }),
				(Jn.prototype = {
					onSpill: function (e) {
						var t = e.dragEl,
							n = e.putSortable || this.sortable;
						n.captureAnimationState(),
							t.parentNode && t.parentNode.removeChild(t),
							n.animateAll();
					},
					drop: Zn,
				}),
				et(Jn, { pluginName: 'removeOnSpill' }),
				On.mount(
					new (function () {
						function e() {
							for (var e in ((this.defaults = {
								scroll: !0,
								forceAutoScrollFallback: !1,
								scrollSensitivity: 30,
								scrollSpeed: 10,
								bubbleScroll: !0,
							}),
							this))
								'_' === e.charAt(0) &&
									'function' == typeof this[e] &&
									(this[e] = this[e].bind(this));
						}
						return (
							(e.prototype = {
								dragStarted: function (e) {
									var t = e.originalEvent;
									this.sortable.nativeDraggable
										? ct(
												document,
												'dragover',
												this._handleAutoScroll
											)
										: this.options.supportPointer
											? ct(
													document,
													'pointermove',
													this
														._handleFallbackAutoScroll
												)
											: t.touches
												? ct(
														document,
														'touchmove',
														this
															._handleFallbackAutoScroll
													)
												: ct(
														document,
														'mousemove',
														this
															._handleFallbackAutoScroll
													);
								},
								dragOverCompleted: function (e) {
									var t = e.originalEvent;
									this.options.dragOverBubble ||
										t.rootEl ||
										this._handleAutoScroll(t);
								},
								drop: function () {
									this.sortable.nativeDraggable
										? ut(
												document,
												'dragover',
												this._handleAutoScroll
											)
										: (ut(
												document,
												'pointermove',
												this._handleFallbackAutoScroll
											),
											ut(
												document,
												'touchmove',
												this._handleFallbackAutoScroll
											),
											ut(
												document,
												'mousemove',
												this._handleFallbackAutoScroll
											)),
										Wn(),
										Yn(),
										clearTimeout(ft),
										(ft = void 0);
								},
								nulling: function () {
									(Bn = Hn = Rn = Un = Xn = Fn = $n = null),
										(zn.length = 0);
								},
								_handleFallbackAutoScroll: function (e) {
									this._handleAutoScroll(e, !0);
								},
								_handleAutoScroll: function (e, t) {
									var n = this,
										o = (e.touches ? e.touches[0] : e)
											.clientX,
										r = (e.touches ? e.touches[0] : e)
											.clientY,
										i = document.elementFromPoint(o, r);
									if (
										((Bn = e),
										t ||
											this.options
												.forceAutoScrollFallback ||
											ot ||
											nt ||
											it)
									) {
										Gn(e, this.options, i, t);
										var a = jt(i, !0);
										!Un ||
											(Xn && o === Fn && r === $n) ||
											(Xn && Wn(),
											(Xn = setInterval(function () {
												var i = jt(
													document.elementFromPoint(
														o,
														r
													),
													!0
												);
												i !== a && ((a = i), Yn()),
													Gn(e, n.options, i, t);
											}, 10)),
											(Fn = o),
											($n = r));
									} else {
										if (
											!this.options.bubbleScroll ||
											jt(i, !0) === wt()
										)
											return void Yn();
										Gn(e, this.options, jt(i, !1), !1);
									}
								},
							}),
							et(e, {
								pluginName: 'scroll',
								initializeByDefault: !0,
							})
						);
					})()
				),
				On.mount(Jn, Vn);
			const Kn = On,
				eo = {
					init() {
						re();
						const e = document.getElementById('dock-settings-list'),
							t = jQuery('.dock-settings-list__move-up'),
							n = jQuery('.dock-settings-list__move-down'),
							o = jQuery('#new-dock-list'),
							r = Kn.create(e, {
								handle: '.dock-settings-list__drag',
								dragClass:
									'dock-settings-list__item--drag-item',
								animation: 150,
								dataIdAttr: 'data-id',
								onSort: () => {
									const e = r.toArray();
									o.val(e.join());
								},
							}),
							i = (e, t) => {
								if (!1 === ['up', 'down'].includes(t))
									return !1;
								if (void 0 === e.attr('data-id')) return !1;
								let n = e.attr('data-id'),
									i = r.toArray(),
									a = i.indexOf(n);
								i.splice(a, 1),
									'down' === t
										? i.splice(a + 1, 0, n)
										: 'up' === t && i.splice(a - 1, 0, n),
									r.sort(i, !0);
								const s = r.toArray();
								o.val(s.join());
							},
							a = jQuery('#dock-settings'),
							s = jQuery('#settings-submit');
						a.submit(function (e) {
							s.addClass('is-disabled'), e.preventDefault();
							const t = jQuery('#user-settings-notifications');
							t.html('Asetuksia päivitetään...'),
								t.fadeIn('100'),
								jQuery.ajax({
									url: opehuone_js.ajax_url,
									type: 'POST',
									data: {
										action: 'update_user_dock',
										newDock: o.val(),
										userId: opehuone_js.user_id,
									},
									success: function () {
										s.removeClass('is-disabled'),
											setTimeout(() => {
												t.html('Asetukset päivitetty.'),
													setTimeout(() => {
														t.fadeOut();
													}, 500);
											}, 100);
									},
								});
						}),
							t.on('click', (e) => {
								e.preventDefault();
								const t = jQuery(e.currentTarget);
								i(t.closest('.dock-settings-list__item'), 'up');
							}),
							n.on('click', (e) => {
								e.preventDefault();
								const t = jQuery(e.currentTarget);
								i(
									t.closest('.dock-settings-list__item'),
									'down'
								);
							});
					},
					finalize() {},
				},
				to = new (class {
					constructor(e) {
						this.routes = e;
					}
					fire(e, t = 'init', n) {
						'' !== e &&
							this.routes[e] &&
							'function' == typeof this.routes[e][t] &&
							this.routes[e][t](n);
					}
					loadEvents() {
						this.fire('common'),
							document.body.className
								.toLowerCase()
								.replace(/-/g, '_')
								.split(/\s+/)
								.map(t())
								.forEach((e) => {
									this.fire(e), this.fire(e, 'finalize');
								}),
							this.fire('common', 'finalize');
					}
				})({
					common: ze,
					pageTemplateUserSettings: We,
					pageTemplateWithSidemenu: Ge,
					pageTemplateDockSettings: eo,
				});
			document.addEventListener('DOMContentLoaded', () =>
				to.loadEvents()
			);
		})();
})();
