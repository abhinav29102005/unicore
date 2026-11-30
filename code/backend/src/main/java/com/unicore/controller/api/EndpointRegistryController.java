package com.unicore.controller.api;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerMapping;

import java.util.*;

@RestController
public class EndpointRegistryController {

    private final RequestMappingHandlerMapping handlerMapping;

    public EndpointRegistryController(@Qualifier("requestMappingHandlerMapping") RequestMappingHandlerMapping handlerMapping) {
        this.handlerMapping = handlerMapping;
    }

    @GetMapping("/api/endpoints")
    public Map<String, Object> listEndpoints(
            @RequestParam(required = false) String method,
            @RequestParam(required = false) String q
    ) {
        List<Map<String, String>> endpoints = new ArrayList<>();
        Map<String, Integer> byMethod = new LinkedHashMap<>();
        byMethod.put("GET", 0);
        byMethod.put("POST", 0);
        byMethod.put("PUT", 0);
        byMethod.put("PATCH", 0);
        byMethod.put("DELETE", 0);

        handlerMapping.getHandlerMethods().forEach((info, handler) -> {
            Set<String> patterns = info.getPatternValues();
            var methods = info.getMethodsCondition().getMethods();
            if (methods.isEmpty()) return;
            for (String path : patterns) {
                if (!path.startsWith("/api")) continue;
                for (var m : methods) {
                    String mName = m.name();
                    byMethod.merge(mName, 1, Integer::sum);
                    if (method != null && !method.isBlank() && !mName.equalsIgnoreCase(method)) continue;
                    if (q != null && !q.isBlank() && !path.toLowerCase().contains(q.toLowerCase())) continue;
                    endpoints.add(Map.of(
                            "method", mName,
                            "path", path,
                            "controller", handler.getBeanType().getSimpleName()
                    ));
                }
            }
        });

        endpoints.sort(Comparator.comparing((Map<String, String> e) -> e.get("path")).thenComparing(e -> e.get("method")));

        return Map.of(
                "total", byMethod.values().stream().mapToInt(Integer::intValue).sum(),
                "filtered", endpoints.size(),
                "byMethod", byMethod,
                "endpoints", endpoints
        );
    }
}
