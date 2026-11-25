# Vivo X Fold 3 Pro (V2337A, ROM China): centro de notificaciones por zonas en OriginOS 7

**Fecha del informe:** 25 de noviembre de 2026
**Firmware analizado:** `PD2337C_A_17.3.9.2.W10.V000L1` (compilado el 18/11/2026, parche del 01/11/2026)

> **Cómo se hizo esta investigación.** Las páginas de vivo.com.cn, bbs.vivo.com.cn, Digital Trends y TechPP **no se pudieron abrir directamente**: la red de este entorno no tiene acceso a esos dominios. Su contenido se obtuvo de los extractos e índices de un buscador web, y se indica en cada caso. Coolapk, Xiaohongshu, Douyin, Weibo y Bilibili no tienen contenido indexable útil (requieren app o login), así que **no pudieron revisarse**. Todas las afirmaciones llevan su nivel de evidencia: **VERIFICADO / PROBABLE / NO VERIFICADO / DESCARTADO**.

---

## A. Resumen ejecutivo

| Pregunta | Respuesta | Nivel |
|---|---|---|
| ¿Es un cambio deliberado de OriginOS 7? | **Sí.** En OriginOS 7 Fold, el panel de notificaciones/ajustes rápidos baja desde la izquierda, el centro o la derecha de la pantalla interna según dónde empieza el gesto. GSMArena, Digital Trends y GSMHQ lo describen en el X Fold6 con OriginOS 7 Fold (Android 17) como una función pensada para plegables. GSMArena aclara que la versión china con OriginOS 6 Fold no se comportaba así. | **VERIFICADO** (en X Fold6); **PROBABLE** para el X Fold3 Pro (mismo sistema, mismo comportamiento que describís) |
| ¿Otros usuarios reportan exactamente lo mismo? | No encontré quejas indexadas de usuarios con el X Fold3 Pro sobre el ancho del panel. Las reseñas en inglés describen la función en tono positivo. | NO VERIFICADO |
| ¿Se puede recuperar el ancho completo? | No encontré ningún método documentado sin root. | NO VERIFICADO |
| ¿Existe un ajuste oculto? | No hay evidencia pública de un interruptor nativo. Hay que revisar en el teléfono las rutas que figuran en la sección E. | NO VERIFICADO |
| ¿Existe una solución por ADB? | No hay ningún parámetro documentado. La única palanca reversible sin root es la densidad (`wm density`), y su efecto sobre este panel **es una hipótesis sin probar**. | NO VERIFICADO |
| ¿Se puede volver oficialmente a OriginOS 6? | **Sí, en general.** El tutorial oficial de downgrade de vivo menciona la ruta «OriginOS 7 → OriginOS 6» con una herramienta para Windows. **Borra todos los datos.** No pude confirmar que el X Fold3 Pro esté en la lista de modelos admitidos. | **PROBABLE** |
| ¿Qué conviene probar primero? | (1) Confirmar si tu versión es beta (尝鲜) o estable. (2) Revisar los ajustes nativos. (3) Hacer la prueba reversible de densidad por ADB. (4) Mandar feedback a vivo. El downgrade queda como último recurso. | — |

**Dato importante sobre tu versión.** Según IT之家 y el anuncio oficial de vivo, el X Fold3 / X Fold3 Pro entró en la **segunda tanda de la beta pública (尝鲜) de OriginOS 7, abierta el 29/10/2026**. Los calendarios de terceros ubican la versión **estable** del X Fold3 Pro a **mediados de diciembre de 2026**. Por eso **es muy posible que tu actualización del 24/11 sea la beta pública**. Eso cambia dos cosas:
1. El comportamiento todavía podría ajustarse antes de la estable.
2. Según el anuncio oficial, **no se puede salir de la beta directamente**: primero hay que volver a OriginOS 6 con la herramienta oficial y después salir del programa beta. **(PROBABLE: viene de extractos del anuncio 39891060, no lo leí directamente).**

---

## B. OriginOS 6 frente a OriginOS 7 (plegables)

| Aspecto | OriginOS 6 (Fold) | OriginOS 7 (Fold) | Nivel |
|---|---|---|---|
| Base de Android | Android 16 | Android 17 | VERIFICADO (GSMArena; anuncio de OriginOS 7 en septiembre de 2026) |
| Panel en la pantalla interna | Ocupa todo el ancho (según tu experiencia; GSMArena dice que OS6 Fold no tenía el despliegue por zonas) | Baja desde la izquierda, el centro o la derecha según el punto de inicio del gesto | VERIFICADO (reseñas del X Fold6) |
| Notificaciones y controles separados o juntos | Configurable en *Ajustes > Sistema > Centro de control* | Se mantiene. **No cambia el ancho** (lo comprobaste vos) | DESCARTADO como solución |
| «Atomic Workbench» (原子工作台) | Exclusivo de plegables | Llega también a los teléfonos de pantalla plana | VERIFICADO (Sohu, Tencent News) |
| Prefijo del firmware | 16.x (por ejemplo, la base mínima del X200 era 16.1.12.40) | 17.x, compatible con tu 17.3.9.2 | PROBABLE |

**Diferencia clave:** el cambio afecta al **ancho y la posición del panel**, no al tamaño de sus elementos internos. Por eso el ajuste Separate/Merged no lo resuelve.

---

## C. Reportes de usuarios y fuentes sobre el comportamiento

| Fecha | Modelo | Sistema | Descripción (original → español) | Coincidencia | Solución | Enlace |
|---|---|---|---|---|---|---|
| 06/10/2026 | X Fold6 (global) | OriginOS 7 Fold / Android 17 | «the notification shade and quick toggles menu drops down from the left, right or middle of the main display, depending on where you pull it down from» → el panel y los ajustes rápidos bajan desde la izquierda, la derecha o el centro según dónde se tire | **Alta** (es exactamente tu comportamiento de tres zonas) | Ninguna; lo presenta como una ventaja | [GSMArena, Software](https://www.gsmarena.com/vivo_x_fold6-review-3006p4.php) |
| oct. 2026 | X Fold6 | OriginOS 7 Fold | «I can summon the notification panel from different positions along the unfolded display. It's a small convenience…» → puedo abrir el panel desde distintas posiciones de la pantalla desplegada | Alta | Ninguna | [Digital Trends](https://www.digitaltrends.com/phones/vivo-x-fold6-review/) (extracto del buscador) |
| oct. 2026 | X Fold6 | OriginOS 7 Fold | «intelligently deploy from the left, right, or center … depending on where the user initiates the swipe» | Alta | Ninguna | [GSMHQ](https://gsmhq.com/reviews/vivo-x-fold6-in-depth-review) |
| — | X Fold3 Pro | OriginOS 7 | **No encontré quejas indexadas** sobre el ancho del panel (busqué en chino y en inglés: 通知栏不全屏, 通知中心左中右, 内屏下拉通知栏不全屏, etc.) | — | — | — |

**Qué se buscó sin resultados útiles:** todas las consultas en chino y en inglés del brief, incluidas `PD2337C_A_17.3.9.2` (sin ningún resultado), 折叠屏通知栏三段式, OriginOS 7 恢复旧版通知栏, OriginOS 7 通知中心全屏设置, «OriginOS 7 restore full width notification panel». Ninguna devolvió un hilo con quejas o con una solución.

---

## D. Ranking de soluciones

| # | Solución | Evidencia | Compatible con tu modelo | Probabilidad de éxito | Dificultad | Riesgo | Tiempo | Pérdida de datos | Reversible | Fuente |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Revisar los ajustes nativos (centro de control, pantalla interna, accesibilidad, Labs) | Ninguna sobre un interruptor de ancho | Sí | Baja a media (los plegables suelen tener ajustes propios de pantalla interna) | Muy baja | Nulo | 15 min | No | Sí | Inferencia |
| 2 | Esperar la estable o una OTA correctiva y mandar feedback | Si estás en beta, la estable sale a mediados de diciembre | Sí | Incierta (la función es deliberada) | Muy baja | Nulo | Semanas | No | — | IT之家, TechPP |
| 3 | ADB: subir la densidad (`wm density`) para que el sistema deje de usar el diseño de pantalla grande | Hipótesis basada en los breakpoints de ancho de Android; no hay pruebas en vivo | Técnicamente sí | Baja a media; además **achica toda la interfaz de la pantalla interna** | Media | Bajo (`wm density reset`) | 20 min | No | Sí | Documentación de Android |
| 4 | Root + módulo LSPosed | El único módulo conocido (FucSuperX) **no tiene opción de ancho** | Exige desbloquear el bootloader | Muy baja | Muy alta | **Alto** (borra datos, puede afectar apps bancarias y la garantía) | Horas | **Sí** | Parcial | [GitHub FucSuperX](https://github.com/LuZe0y/FucSuperX) |
| 5 | Panel de notificaciones de terceros (por ejemplo, Power Shade) | Existe en Play Store; **no comprobé** que esté mantenido ni que funcione bien en OriginOS 7 | Dudoso: OriginOS restringe la accesibilidad en segundo plano | Baja a media | Media | Medio (permisos de accesibilidad y lectura de notificaciones) | 30 min | No | Sí | NO VERIFICADO |
| 6 | Downgrade oficial a OriginOS 6 | Tutorial oficial con la ruta 7 → 6 | Probable, pero **no confirmé el modelo en la lista** | Alta para recuperar el panel completo | Media | Medio (borra todo) | 1–3 h + restauración | **Sí, total** | Sí (se puede volver a actualizar por OTA) | [vivo 32215628](https://bbs.vivo.com.cn/newbbs/thread/32215628) |

---

## E. Procedimiento recomendado

**Paso 0. Identificar la versión (sin riesgo).**
- *Ajustes > Sistema > Actualización del sistema* (设置 > 系统升级). Mirá si figura «尝鲜版 / 公测版» o si arriba a la derecha hay un menú «尝鲜计划».
- *Ajustes > Acerca del teléfono* (关于手机): anotá la versión de OriginOS, la de Android y la del software.
- **Criterio:** si es beta, el paso 2 (esperar la estable) pesa más y el downgrade es la vía oficial para salir de la beta.

**Paso 1. Ajustes nativos (15 min).** Abrí el teléfono desplegado y revisá:
- 设置 > 系统 > 控制中心 / Ajustes > Sistema > Centro de control. Buscá cualquier opción distinta de 分开/合并 (separado/combinado): «跟随下拉位置», «大屏布局», «全屏», «位置».
- 设置 > 桌面与壁纸 > 桌面下滑 / Ajustes > Inicio > Deslizar hacia abajo.
- 设置 > 显示与亮度 / Pantalla. Mirá las opciones de pantalla interna o de modo de aplicaciones en pantalla interna (内屏应用显示).
- 设置 > 快捷与辅助 / Atajos y accesibilidad > 单手模式 (modo de una mano). Verificá que esté **desactivado**.
- 设置 > 折叠屏专属 / Funciones del plegable (si existe).
- Usá el buscador de Ajustes con: `通知中心`, `控制中心`, `下拉`, `位置`, `宽度`, `全屏`.
- **Criterio de avance:** si nada cambia el ancho, seguí al paso 2 y en paralelo al 3.

**Paso 2. Feedback a vivo** (mensaje listo en la sección K). Si estás en beta, la estable puede cambiar la función o agregar un interruptor.

**Paso 3. Prueba reversible por ADB** (sección F). **Criterio de corte:** si con una densidad alta el panel sigue por zonas, revertí y descartá esta vía.

**Paso 4. Alternativa de terceros.** Probala solo si aceptás dar permisos de accesibilidad y de lectura de notificaciones.

**Paso 5. Downgrade.** Solo si el panel completo te importa más que conservar OriginOS 7, y solo después de un backup completo (sección H).

---

## F. Guía ADB

Preparación: activá *Opciones de desarrollador* (tocá 7 veces la versión del software) y *Depuración USB*. En Windows, usá las [Platform Tools oficiales de Google](https://developer.android.com/tools/releases/platform-tools).

### F.1 Diagnóstico (solo lectura, sin riesgo)

Todos son comandos **genéricos de Android**; no están verificados en este dispositivo.

```bat
adb devices
adb shell getprop ro.build.display.id
adb shell getprop ro.vivo.os.version
adb shell getprop ro.vivo.product.version
adb shell getprop ro.build.version.release
adb shell wm size
adb shell wm density
adb shell dumpsys display | findstr /i "mBaseDisplayInfo"
adb shell dumpsys device_state
adb shell pm list packages | findstr /i "systemui vivo.upgrade"
adb shell dumpsys package com.android.systemui | findstr /i "versionName"
adb shell dumpsys package com.vivo.systemuiplugin | findstr /i "versionName"
adb shell settings list global  > global.txt
adb shell settings list secure  > secure.txt
adb shell settings list system  > system.txt
adb shell device_config list systemui > deviceconfig_systemui.txt
adb shell cmd overlay list > overlays.txt
```
- `ro.vivo.*`: son las propiedades habituales de vivo. Si un comando devuelve vacío, esa propiedad no existe en tu firmware.
- `com.vivo.systemuiplugin`: el nombre del paquete está **verificado** porque lo cita el README de FucSuperX como alcance para OriginOS 7.
- `device_config list` puede necesitar permisos que el shell no tiene.
- **Lo más útil:** buscá en `system.txt`, `secure.txt` y `global.txt` claves que contengan `notif`, `shade`, `control`, `fold`, `inner`, `panel` o `position`. Hacelo **una vez con el teléfono plegado y otra desplegado**, y comparalos. Pasame esos archivos si querés que los analice. **No modifiques claves desconocidas sin saber qué hacen.**

### F.2 Modificación reversible: densidad (hipótesis NO VERIFICADA)

Fundamento: Android elige el diseño de pantalla grande según el ancho lógico en dp (umbral habitual de 600 dp). Si se sube la densidad, el ancho en dp baja, y tal vez SystemUI vuelva al panel de teléfono. **No hay evidencia de que vivo use ese umbral para este panel.**

1. **Consulta inicial:** `adb shell wm density` y anotá el valor *Physical* y, si aparece, el *Override*.
2. **Modificación** (con el teléfono **desplegado**): `adb shell wm density <valor>`. Subí de a poco, por ejemplo +15 % y después +30 % sobre el valor físico.
3. **Efecto esperado:** toda la interfaz se ve más grande. Revisá si el panel vuelve a ocupar todo el ancho.
4. **Reversión:** `adb shell wm density reset`, o desde *Ajustes > Pantalla > Tamaño de visualización*.
5. **Riesgo:** bajo. Puede desordenar íconos del escritorio y el teclado, afectar la multitarea y quizás la pantalla externa (en Android 17, el override puede valer para todas las pantallas: comprobalo).
6. **Evidencia de funcionamiento:** ninguna. Es un experimento.

**No recomiendo** cambiar `wm size`, porque es más disruptivo, ni usar `pm disable` sobre paquetes de SystemUI.

---

## G. Guía de downgrade (último recurso)

Lo que se sabe del tutorial oficial **«OriginOS系统降级教程（手机/平板）»** ([bbs.vivo.com.cn/newbbs/thread/32215628](https://bbs.vivo.com.cn/newbbs/thread/32215628)). Lo leí **por extractos del buscador**, no abrí la página.

| Punto | Dato | Nivel |
|---|---|---|
| Herramienta | Herramienta oficial de downgrade de vivo para Windows (降级工具), descarga en el dominio `assp.vivo.com` («downgrader_tool») | PROBABLE |
| Ruta | La página menciona «从OriginOS 6升级到OriginOS 7后，支持降级到OriginOS 6» (después de actualizar de OriginOS 6 a OriginOS 7, se puede volver a OriginOS 6) | PROBABLE |
| Requisitos | Windows 7 o posterior (no hay versión para Mac ni Linux); depuración USB activada; cable de datos | PROBABLE |
| Bootloader / root | No hacen falta: es un procedimiento oficial | PROBABLE |
| Datos | **Borra todos los datos.** La herramienta sugiere hacer backup con vivo 互传 (EasyShare) | PROBABLE |
| Modelos | Hay modelos excluidos (la lista cambia según la versión de la página). **No confirmé el X Fold3 Pro** | NO VERIFICADO |
| Beta | Según el anuncio 39891060, quien está en la beta 尝鲜 debe volver a OriginOS 6 para poder salir del programa | PROBABLE |
| Cuenta o teléfono chinos | No encontré que haga falta | NO VERIFICADO |
| Anti-rollback / IMEI | Al ser una herramienta oficial con paquetes firmados por vivo, el riesgo es bajo; no encontré reportes de pérdida de IMEI | NO VERIFICADO |
| Garantía | Un procedimiento oficial no debería afectarla | PROBABLE |
| Volver a OriginOS 7 | Por OTA normal (lo ofrecerá automáticamente) | PROBABLE |
| Si no figura tu modelo | vivo deriva a sus centros de servicio en China, algo que **no es viable desde Argentina** | PROBABLE |

**Antes de cualquier operación destructiva:** abrí la página oficial desde tu PC y verificá que «X Fold3 Pro» aparezca en la tabla, para tu versión exacta. Usá solo la herramienta enlazada desde bbs.vivo.com.cn o vivo.com.cn. **Descartá** espejos como soft.china.com o romleyuan.com. Normalmente la herramienta detecta el modelo y la disponibilidad del paquete **antes** de borrar nada: si no reconoce el teléfono, detenete.

### Bloqueo de actualizaciones después del downgrade
- *Ajustes > Actualización del sistema > ⚙ (arriba a la derecha)*: desactivá la descarga automática por Wi-Fi y la instalación nocturna (闲时自动安装 / 自动下载).
- Si estabas en beta, salí del programa 尝鲜 una vez que estés en OriginOS 6.
- No hay ningún método oficial para quedarse en OriginOS 6 recibiendo solo parches de seguridad. **No** deshabilites `com.bbk.updater` ni otros paquetes críticos por ADB: no hay evidencia de que sea seguro.

---

## H. Backup y restauración (si hacés el downgrade)

| Dato | Cómo conservarlo | ¿Se conserva? |
|---|---|---|
| Fotos, videos, documentos | Copia por USB a la PC (carpetas DCIM, Pictures, Download, Documents) y Google Fotos | Sí |
| Contactos, SMS, llamadas | vivo 互传 / vivo Cloud y cuenta de Google | Sí |
| WhatsApp | Backup en Google Drive desde la app y copia de `Android/media/com.whatsapp` | Sí |
| Lista de apps | Google Play las reinstala | Sí |
| Datos internos de las apps | Solo si la app hace su propio backup en la nube; vivo 互传 puede copiar algunos datos de apps | **Parcial** |
| Sesiones iniciadas, apps bancarias | Se pierden; hay que volver a vincularlas (tené a mano los métodos de verificación) | **No** |
| Autenticadores 2FA | Exportalos antes: Google Authenticator tiene «Transferir cuentas», o usá una app con backup en la nube | **No, salvo exportación manual** |
| Passkeys / contraseñas | Las del Gestor de Contraseñas de Google se sincronizan | Sí (las de Google) |
| Redes Wi-Fi | Backup de Google o vivo Cloud (puede fallar) | Parcial |
| Bluetooth | Hay que volver a emparejar | No |
| Ajustes de OriginOS, permisos, batería por app | **No restaures un backup de sistema hecho en OriginOS 7 sobre OriginOS 6** (de una versión más nueva a una más vieja suele fallar o generar problemas). Reconfiguralos a mano | No |

**Orden sugerido:** exportar 2FA → backup de WhatsApp → copiar archivos a la PC → vivo 互传 (contactos, SMS, llamadas, fotos) → sincronizar Google → anotar las apps bancarias → downgrade → restaurar **solo los datos personales**, no los ajustes de sistema.

---

## I. Fuentes

| Título | Fecha | Idioma | URL | Relevancia |
|---|---|---|---|---|
| vivo X Fold6 review: Software and performance (GSMArena) | 06/10/2026 | EN | https://www.gsmarena.com/vivo_x_fold6-review-3006p4.php | **Clave:** describe el panel izquierda/centro/derecha en OriginOS 7 Fold |
| Vivo X Fold6 Review (Digital Trends) | oct. 2026 | EN | https://www.digitaltrends.com/phones/vivo-x-fold6-review/ | Confirma el panel por posiciones |
| vivo X Fold6 In-Depth Review (GSMHQ) | 2026 | EN | https://gsmhq.com/reviews/vivo-x-fold6-in-depth-review | Lo mismo |
| OriginOS系统降级教程（手机/平板） | se actualiza periódicamente | ZH | https://bbs.vivo.com.cn/newbbs/thread/32215628 | Downgrade oficial 7 → 6 (**existe**; leído por extractos) |
| X200、iQOO 13等16款机型OriginOS 7升级公告 | 10/2026 | ZH | https://bbs.vivo.com.cn/newbbs/thread/39891060 | **Existe**; segunda tanda de la beta; salir de la beta exige downgrade |
| 系统降级 (FAQ de servicio de vivo) | — | ZH | https://www.vivo.com.cn/service/questions/all?categoryId=156&questionId=1332 | FAQ oficial (no se pudo abrir) |
| vivo OriginOS | — | ZH | https://www.vivo.com.cn/originos | Portal oficial (no se pudo abrir desde este entorno) |
| IT之家: plan de actualización de OriginOS 7 | 09/2026 | ZH | https://www.ithome.com/1/002/976.htm | X Fold3 Pro en la tanda del 29/10 |
| IT之家: segunda convocatoria a la beta | 10/2026 | ZH | https://www.ithome.com/1/019/321.htm | Fechas de la beta (29/10 al 12/11) |
| TechPP OriginOS 7 tracker | 2026 | EN | https://techpp.com/roundup/originos-7-update-tracker/ | Estable del X Fold3 Pro a mediados de diciembre (fuente secundaria) |
| FucSuperX (módulo LSPosed) | 2026 | ZH | https://github.com/LuZe0y/FucSuperX | Exige root; **no ajusta el ancho del panel**; confirma el paquete `com.vivo.systemuiplugin` |
| Sohu: OriginOS 7 lleva el Atomic Workbench a teléfonos planos | 09/2026 | ZH | https://m.sohu.com/a/1070555780_121784105 | Contexto de los cambios de OS7 |

**Verificación de los enlaces mencionados en conversaciones anteriores:**
- `bbs.vivo.com.cn/newbbs/thread/32215628`: **existe**. Es el tutorial oficial de downgrade y, según los extractos, incluye la ruta 7 → 6. No pude confirmar que figure el X Fold3 Pro.
- `bbs.vivo.com.cn/newbbs/thread/39891060`: **existe**. Es el anuncio de la segunda tanda de la beta de OriginOS 7 (16 modelos), no un tutorial de downgrade. Menciona el downgrade como paso previo para salir de la beta.
- `www.vivo.com.cn/originos` y `bbs.vivo.com.cn`: son dominios oficiales. No se pudieron abrir desde este entorno.

---

## J. Incertidumbres pendientes

1. **Si tu build es beta o estable.** Lo resolvés con el paso 0.
2. **Si el X Fold3 Pro está en la tabla del downgrade.** Hay que abrir la página 32215628 desde tu PC.
3. **Si existe una clave de settings o DeviceConfig del panel.** Lo resuelven los volcados de la sección F.1, comparando plegado y desplegado.
4. **Si la densidad afecta al panel.** Lo resuelve la prueba F.2.
5. **Reportes en Coolapk, Xiaohongshu, Bilibili y Weibo.** No son accesibles desde aquí. Buscá en la app de Coolapk «X Fold3 通知中心 左中右» o «OriginOS 7 折叠 下拉位置».
6. **Qué cambió exactamente la «actualización de parámetros» del 24/11.** No encontré documentación de vivo sobre qué modifica.

---

## K. Feedback y contacto con vivo

**Desde el teléfono:** la app **服务 / vivo 服务** (o *Ajustes > 用户反馈* según la versión) > 问题反馈 > 系统 > 通知中心. Activá la opción de adjuntar registros (上传日志) si aparece. Si estás en la beta, la app 尝鲜 / vivo 社区 tiene su propio canal de feedback, que es el que leen los ingenieros.
**Comunidad:** bbs.vivo.com.cn, sección OriginOS 7 / X Fold3 (requiere cuenta vivo; con una cuenta internacional normalmente se puede publicar, pero **no está verificado**).

**Mensaje (chino simplificado):**

> 您好，我使用的是 vivo X Fold3 Pro（型号 V2337A，国行），系统版本 PD2337C_A_17.3.9.2.W10.V000L1（编译日期 2026年11月18日，安全补丁 2026年11月1日）。2026年11月24日升级后，内屏展开状态下从顶部下拉，通知中心不再占满整个内屏宽度，而是只显示在左、中、右某一区域，位置随下拉起点变化。升级前（OriginOS 6）通知中心是全宽显示的，我更喜欢以前的方式。我已尝试“控制中心—分开/合并”设置，该设置只影响通知与控制中心是否合并，无法恢复全宽。请问：1）这是 OriginOS 7 折叠屏的有意设计还是问题？2）是否有官方或隐藏选项可以恢复全屏/全宽通知中心？3）后续版本是否会提供开关？4）如无法恢复，本机型能否通过官方降级工具从当前版本降级到 OriginOS 6？我目前在阿根廷使用。谢谢！

**Traducción al español:**

> Hola, uso un vivo X Fold3 Pro (modelo V2337A, versión china), firmware PD2337C_A_17.3.9.2.W10.V000L1 (compilado el 18/11/2026, parche del 01/11/2026). Desde que actualicé el 24/11/2026, al deslizar desde arriba con el teléfono desplegado, el centro de notificaciones ya no ocupa todo el ancho de la pantalla interna: aparece solo en la zona izquierda, central o derecha, según dónde empiece el gesto. Antes (OriginOS 6) ocupaba todo el ancho, y prefiero ese comportamiento. Ya probé el ajuste «Centro de control: separado/combinado», pero solo cambia si las notificaciones y los controles aparecen juntos; no devuelve el ancho completo. Pregunto: 1) ¿Es un diseño intencional de OriginOS 7 para plegables o un error? 2) ¿Hay una opción oficial u oculta para recuperar el centro de notificaciones a pantalla completa? 3) ¿Las próximas versiones van a incluir un interruptor? 4) Si no se puede, ¿este modelo puede volver a OriginOS 6 con la herramienta oficial de downgrade? Uso el teléfono en Argentina. ¡Gracias!

*(No envié ningún mensaje ni formulario.)*
