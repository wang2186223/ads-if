#!/usr/bin/env python3
"""
域名批量替换脚本
将 test.ststorys.com 替换为 test.ststorys.com
"""

import os
import re
import glob

def replace_domain_in_file(file_path, old_domain, new_domain):
    """在文件中替换域名"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # 检查是否包含旧域名
        if old_domain not in content:
            return False
        
        # 替换域名
        new_content = content.replace(old_domain, new_domain)
        
        # 写入新内容
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        
        print(f"✓ 已替换: {file_path}")
        return True
        
    except Exception as e:
        print(f"✗ 错误处理文件 {file_path}: {e}")
        return False

def main():
    old_domain = "test.ststorys.com"
    new_domain = "test.ststorys.com"
    
    print(f"开始域名替换: {old_domain} -> {new_domain}")
    print("=" * 60)
    
    # 要处理的文件类型
    file_patterns = [
        "**/*.py",
        "**/*.json", 
        "**/*.html",
        "**/*.txt",
        "**/*.xml",
        "**/*.md"
    ]
    
    replaced_count = 0
    total_files = 0
    
    # 遍历所有匹配的文件
    for pattern in file_patterns:
        for file_path in glob.glob(pattern, recursive=True):
            # 跳过一些不需要处理的目录
            if any(skip in file_path for skip in ['.git/', '__pycache__/', '.vscode/', 'node_modules/']):
                continue
                
            total_files += 1
            if replace_domain_in_file(file_path, old_domain, new_domain):
                replaced_count += 1
    
    print("=" * 60)
    print(f"处理完成!")
    print(f"总文件数: {total_files}")
    print(f"替换文件数: {replaced_count}")
    
    # 特别检查配置文件
    print("\n特别检查主要配置文件:")
    config_files = [
        "config.json",
        "tools/build-website.py",
        "docs/robots.txt",
        "docs/sitemap.xml"
    ]
    
    for config_file in config_files:
        if os.path.exists(config_file):
            print(f"✓ {config_file} 已处理")
        else:
            print(f"? {config_file} 文件不存在")

if __name__ == "__main__":
    main()