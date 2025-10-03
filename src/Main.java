import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class Main {
    public static void main(String[] args) throws Exception {
        int port = 0; // use ephemeral available port
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);

        server.createContext("/", new StaticFileHandler("public"));
        server.setExecutor(null);
        int boundPort = server.getAddress().getPort();
        System.out.println("Server running on http://localhost:" + boundPort + "/");
        server.start();
    }

    static class StaticFileHandler implements HttpHandler {
        private final Path baseDir;
        StaticFileHandler(String baseDir) {
            this.baseDir = Paths.get(baseDir).toAbsolutePath();
        }
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String uriPath = exchange.getRequestURI().getPath();
            if (uriPath.equals("/")) {
                uriPath = "/index.html";
            }
            Path requested = baseDir.resolve(uriPath.substring(1)).normalize();
            if (!requested.startsWith(baseDir)) {
                send(exchange, 403, "Forbidden");
                return;
            }
            if (Files.exists(requested) && !Files.isDirectory(requested)) {
                String contentType = contentTypeFor(requested.toString());
                byte[] bytes = Files.readAllBytes(requested);
                exchange.getResponseHeaders().add("Content-Type", contentType);
                exchange.sendResponseHeaders(200, bytes.length);
                try (OutputStream os = exchange.getResponseBody()) { os.write(bytes); }
            } else {
                send(exchange, 404, "Not Found");
            }
        }
        private void send(HttpExchange ex, int status, String body) throws IOException {
            byte[] b = body.getBytes();
            ex.sendResponseHeaders(status, b.length);
            try (OutputStream os = ex.getResponseBody()) { os.write(b); }
        }
        private String contentTypeFor(String filename) {
            if (filename.endsWith(".html")) return "text/html; charset=utf-8";
            if (filename.endsWith(".css")) return "text/css; charset=utf-8";
            if (filename.endsWith(".js")) return "application/javascript; charset=utf-8";
            if (filename.endsWith(".png")) return "image/png";
            if (filename.endsWith(".jpg") || filename.endsWith(".jpeg")) return "image/jpeg";
            return "text/plain; charset=utf-8";
        }
    }
}