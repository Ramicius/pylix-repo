export const codes : any = {
    "createTransaction": {
        "title": "Create a Transaction",
        "codes": {
            "javascript": {
                "language": "javascript",
                "code": `await fetch("https://your-api.example.com/v1/transaction", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "YOUR_TEST_API_KEY"
      },
      body: JSON.stringify({
        CoinId: "eth",
        userWallet: "0xA1b2C3D4e5F678901234567890abcdefABCDEF12",
        amount: 0.42
      })
    }).then(r => r.json()).then(console.log);`
            },
            "cUrl": {
                "language": "cUrl",
                "code": `curl -X POST "https://your-api.example.com/v1/transaction" \
  
    -H "Content-Type: application/json" \
  
    -H "x-api-key: YOUR_TEST_API_KEY" \
  
    -d '{
    "CoinId": "eth",
    "userWallet": "0xA1b2C3D4e5F678901234567890abcdefABCDEF12",
    "amount": 0.42
    }'
`
            },
            "python": {
                "language": "python",
                "code": `import requests

url = "https://your-api.example.com/v1/transaction"
headers = {
    "Content-Type": "application/json",
    "x-api-key": "YOUR_TEST_API_KEY"
}
payload = {
    "CoinId": "eth",
    "userWallet": "0xA1b2C3D4e5F678901234567890abcdefABCDEF12",
    "amount": 0.42
}

resp = requests.post(url, json=payload, headers=headers, timeout=30)
resp.raise_for_status()
print(resp.json())
`
            },
            "ruby": {
                "language": "ruby",
                "code": `require "net/http"
require "json"
require "uri"

uri = URI("https://your-api.example.com/v1/transaction")
req = Net::HTTP::Post.new(uri)
req["Content-Type"] = "application/json"
req["x-api-key"] = "YOUR_TEST_API_KEY"
req.body = {
  CoinId: "eth",
  userWallet: "0xA1b2C3D4e5F678901234567890abcdefABCDEF12",
  amount: 0.42
}.to_json

http = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https")
res = http.request(req)
puts JSON.parse(res.body)
`
            },
            "nodejs": {
                "language": "nodejs",
                "code": `const axios = require("axios");

(async () => {
  const url = "https://your-api.example.com/v1/transaction";
  const headers = {
    "Content-Type": "application/json",
    "x-api-key": "YOUR_TEST_API_KEY"
  };
  const data = {
    CoinId: "eth",
    userWallet: "0xA1b2C3D4e5F678901234567890abcdefABCDEF12",
    amount: 0.42
  };

  const res = await axios.post(url, data, { headers });
  console.log(res.data);
})();`
            },
            "golang": {
                "language": "golang",
                "code": `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
)

func main() {
	url := "https://your-api.example.com/v1/transaction"
	payload := map[string]interface{}{
		"CoinId":     "eth",
		"userWallet": "0xA1b2C3D4e5F678901234567890abcdefABCDEF12",
		"amount":     0.42,
	}
	b, _ := json.Marshal(payload)

	req, _ := http.NewRequest("POST", url, bytes.NewBuffer(b))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("x-api-key", "YOUR_TEST_API_KEY")

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	var out map[string]any
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
`
            },
            "java": {
                "language": "java",
                "code": `import java.net.http.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;

public class CreateTransaction {
  public static void main(String[] args) throws Exception {
    String url = "https://your-api.example.com/v1/transaction";
    String json = """
      {"CoinId":"eth","userWallet":"0xA1b2C3D4e5F678901234567890abcdefABCDEF12","amount":0.42}
    """;

    HttpClient client = HttpClient.newHttpClient();
    HttpRequest req = HttpRequest.newBuilder()
      .uri(URI.create(url))
      .header("Content-Type", "application/json")
      .header("x-api-key", "YOUR_TEST_API_KEY")
      .POST(HttpRequest.BodyPublishers.ofString(json, StandardCharsets.UTF_8))
      .build();

    HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
    System.out.println(res.body());
  }
}
`
            }
        }
    },

    "queryAllTransactions": {
        "title": "Query all Transactions",
        "codes": {
            "cUrl": {
                "language": "cUrl",
                "code": `curl -X GET "https://your-api.example.com/v1/transaction" \
  
        -H "x-api-key: YOUR_TEST_API_KEY"`,
            },
            "javascript": {
                "language": "javascript",
                "code": `await fetch("https://your-api.example.com/v1/transactions", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "YOUR_TEST_API_KEY"
          }
        }).then(r => r.json()).then(console.log);`,
            },
            "python": {
                "language": "python",
                "code": `import requests

url = "https://your-api.example.com/v1/transaction"
headers = {"x-api-key": "YOUR_TEST_API_KEY"}

resp = requests.get(url, headers=headers, timeout=30)
resp.raise_for_status()
transactions = resp.json()
print(transactions)
`
            },
            "ruby": {
                "language": "ruby",
                "code": `require "net/http"
require "json"
require "uri"

uri = URI("https://your-api.example.com/v1/transaction")
req = Net::HTTP::Get.new(uri)
req["x-api-key"] = "YOUR_TEST_API_KEY"

http = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https")
res  = http.request(req)

if res.is_a?(Net::HTTPSuccess)
  puts JSON.parse(res.body)
else
  warn "HTTP #{res.code}: #{res.body}"
end
`
            },
            "nodejs": {
                "language": "nodejs",
                "code": `const axios = require("axios");

(async () => {
  const res = await axios.get("https://your-api.example.com/v1/transaction", {
    headers: { "x-api-key": "YOUR_TEST_API_KEY" }
  });
  console.log(res.data);
})();
`
            },
            "golang": {
                "language": "golang",
                "code": `package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

func main() {
	req, _ := http.NewRequest("GET", "https://your-api.example.com/v1/transaction", nil)
	req.Header.Set("x-api-key", "YOUR_TEST_API_KEY")

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil { panic(err) }
	defer resp.Body.Close()

	var txs any
	if err := json.NewDecoder(resp.Body).Decode(&txs); err != nil { panic(err) }
	fmt.Println(txs)
}
`
            },
            "java": {
                "language": "java",
                "code": `import java.net.http.*;
import java.net.URI;

public class ListTransactions {
  public static void main(String[] args) throws Exception {
    HttpClient client = HttpClient.newHttpClient();
    HttpRequest req = HttpRequest.newBuilder()
      .uri(URI.create("https://your-api.example.com/v1/transaction"))
      .header("x-api-key", "YOUR_TEST_API_KEY")
      .GET()
      .build();

    HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
    System.out.println(res.body());
  }
}
`
            }
        }
    },
    "getTransactionDetails": {
        "title": "Get Transaction Details",
        "codes": {
            "cUrl": {
                "language": "cUrl",
                "code": `curl -X GET "https://your-api.example.com/v1/transaction/<TRANSACTION_ID>" \
  
        -H "x-api-key: YOUR_TEST_API_KEY"
`,
            },
            "javascript": {
                "language": "javascript",
                "code": `await fetch("https://your-api.example.com/v1/transactions", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "YOUR_TEST_API_KEY"
          }
        }).then(r => r.json()).then(console.log);`,
            },
            "python": {
                "language": "python",
                "code": `import requests

tx_id = "64f1c0a9e9f1b2c3d4e5f678"
url = f"https://your-api.example.com/v1/transaction/{tx_id}"

res = requests.get(url, headers={"x-api-key": "YOUR_TEST_API_KEY"}, timeout=30)
if res.status_code == 404:
    print("Transaction not found")
else:
    res.raise_for_status()
    print(res.json())
`
            },
            "ruby": {
                "language": "ruby",
                "code": `require "net/http"
require "json"
require "uri"

tx_id = "64f1c0a9e9f1b2c3d4e5f678"
uri = URI("https://your-api.example.com/v1/transaction/#{tx_id}")

req = Net::HTTP::Get.new(uri)
req["x-api-key"] = "YOUR_TEST_API_KEY"

res = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https") { |h| h.request(req) }

case res
when Net::HTTPNotFound
  puts "Transaction not found"
when Net::HTTPSuccess
  puts JSON.parse(res.body)
else
  warn "HTTP #{res.code}: #{res.body}"
end

`
            },
            "nodejs": {
                "language": "nodejs",
                "code": `const axios = require("axios");

(async () => {
  const txId = "64f1c0a9e9f1b2c3d4e5f678";
  try {
    const res = await axios.get("https://your-api.example.com/v1/transaction/$ {txId}", {
      headers: { "x-api-key": "YOUR_TEST_API_KEY" }
    });
    console.log(res.data);
  } catch (err) {
    if (err.response?.status === 404) console.error("Transaction not found");
    else throw err;
  }
})();

`
            },
            "golang": {
                "language": "golang",
                "code": `package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

func main() {
	txID := "64f1c0a9e9f1b2c3d4e5f678"
	req, _ := http.NewRequest("GET", "https://your-api.example.com/v1/transaction/"+txID, nil)
	req.Header.Set("x-api-key", "YOUR_TEST_API_KEY")

	resp, err := http.DefaultClient.Do(req)
	if err != nil { panic(err) }
	defer resp.Body.Close()

	if resp.StatusCode == http.StatusNotFound {
		fmt.Println("Transaction not found")
		return
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		panic(resp.Status)
	}

	var tx any
	json.NewDecoder(resp.Body).Decode(&tx)
	fmt.Println(tx)
}
`
            },
            "java": {
                "language": "java",
                "code": `import java.net.http.*;
import java.net.URI;

public class GetTransaction {
  public static void main(String[] args) throws Exception {
    String txId = "64f1c0a9e9f1b2c3d4e5f678";
    HttpClient client = HttpClient.newHttpClient();
    HttpRequest req = HttpRequest.newBuilder()
      .uri(URI.create("https://your-api.example.com/v1/transaction/" + txId))
      .header("x-api-key", "YOUR_TEST_API_KEY")
      .GET()
      .build();

    HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
    if (res.statusCode() == 404) {
      System.out.println("Transaction not found");
    } else if (res.statusCode() / 100 == 2) {
      System.out.println(res.body());
    } else {
      System.out.printf("HTTP %d: %s%n", res.statusCode(), res.body());
    }
  }
}
`
            }
        }
    }
}