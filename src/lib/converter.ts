export interface ConvertOptions {
  rootName?: string;
  exportType?: 'interface' | 'type';
  optionalProperties?: boolean;
  useSemicolons?: boolean;
}

export function jsonToTs(json: string, options: ConvertOptions = {}): string {
  const rootName = options.rootName || 'RootObject';

  try {
    const parsed = JSON.parse(json);
    const interfaces: string[] = [];
    generateInterfaces(parsed, rootName, interfaces, options);
    return interfaces.join('\n\n');
  } catch (e) {
    return `// Error: ${e instanceof Error ? e.message : 'Invalid JSON'}`;
  }
}

function generateInterfaces(
  obj: any,
  name: string,
  interfaces: string[],
  options: ConvertOptions
): string {
  const { exportType = 'interface', optionalProperties = false, useSemicolons = true } = options;
  const sep = useSemicolons ? ';' : ',';

  if (obj === null || obj === undefined) {
    return 'any';
  }

  if (Array.isArray(obj)) {
    if (obj.length === 0) return 'any[]';
    const itemType = generateInterfaces(obj[0], `${name}Item`, interfaces, options);
    return `${itemType}[]`;
  }

  if (typeof obj === 'object') {
    const properties: string[] = [];

    for (const [key, value] of Object.entries(obj)) {
      const safeName = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : `'${key}'`;
      const optional = optionalProperties ? '?' : '';

      if (value === null || value === undefined) {
        properties.push(`  ${safeName}${optional}: any${sep}`);
      } else if (Array.isArray(value)) {
        if (value.length > 0 && typeof value[0] === 'object' && value[0] !== null) {
          const itemName = capitalize(key) + 'Item';
          const itemType = generateInterfaces(value[0], itemName, interfaces, options);
          properties.push(`  ${safeName}${optional}: ${itemType}[]${sep}`);
        } else if (value.length > 0) {
          const itemType = getType(value[0]);
          properties.push(`  ${safeName}${optional}: ${itemType}[]${sep}`);
        } else {
          properties.push(`  ${safeName}${optional}: any[]${sep}`);
        }
      } else if (typeof value === 'object') {
        const nestedName = capitalize(key);
        const nestedType = generateInterfaces(value, nestedName, interfaces, options);
        properties.push(`  ${safeName}${optional}: ${nestedType}${sep}`);
      } else {
        properties.push(`  ${safeName}${optional}: ${getType(value)}${sep}`);
      }
    }

    const interfaceStr = `${exportType === 'interface' ? 'interface' : 'type'} ${name} {
${properties.join('\n')}
}`;

    interfaces.push(interfaceStr);
    return name;
  }

  return getType(obj);
}

function getType(value: any): string {
  if (value === null || value === undefined) return 'any';
  if (typeof value === 'string') return 'string';
  if (typeof value === 'number') return Number.isInteger(value) ? 'number' : 'number';
  if (typeof value === 'boolean') return 'boolean';
  return 'any';
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}